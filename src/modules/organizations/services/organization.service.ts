import "server-only";

import { hash } from "bcryptjs";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { orgId } from "@/lib/ids";
import { slugify } from "@/lib/text";
import { recordAudit } from "@/modules/audit/services/audit.service";
import { Organization } from "@/modules/organizations/models/organization.model";
import { User } from "@/modules/organizations/models/user.model";
import type {
  OrganizationUpdateInput,
  RegisterInput,
} from "@/modules/organizations/schemas/organization.schema";
import { assignableRoles } from "@/config/rbac";
import type { CreateUserInput } from "@/modules/organizations/schemas/organization.schema";
import { Department } from "@/modules/staff/models/staff.model";

function organizationDto(doc: {
  _id: { toString(): string };
  name: string;
  slug: string;
  type: "clinic" | "hospital";
  email: string;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  plan: "starter" | "hospital" | "enterprise";
  status: "active" | "suspended";
}) {
  return {
    id: String(doc._id),
    name: doc.name,
    slug: doc.slug,
    type: doc.type,
    email: doc.email,
    phone: doc.phone ?? "",
    address: doc.address ?? "",
    city: doc.city ?? "",
    plan: doc.plan,
    status: doc.status,
  };
}

export async function registerOrganization(input: RegisterInput) {
  await connectDB();
  const email = input.email.toLowerCase();
  const existing = await User.findOne({ email }).lean();
  if (existing) {
    throw new AppError("An account with this email already exists.", "CONFLICT");
  }

  const base = slugify(input.organizationName) || "organization";
  let slug = base;
  let suffix = 1;
  while (await Organization.exists({ slug })) {
    suffix += 1;
    slug = `${base}-${suffix}`;
  }

  const organization = await Organization.create({
    name: input.organizationName,
    slug,
    type: input.organizationType,
    email,
    plan: "starter",
    status: "active",
  });
  const passwordHash = await hash(input.password, 12);
  const user = await User.create({
    organizationId: organization._id,
    name: input.name,
    email,
    passwordHash,
    role: "ORG_ADMIN",
    title: "Organization admin",
    status: "active",
  });

  await recordAudit({
    organizationId: String(organization._id),
    userId: String(user._id),
    action: "organization.created",
    entity: "Organization",
    entityId: String(organization._id),
    summary: `Opened ${organization.name}`,
  });

  return { email };
}

export async function getOrganization(actor: Actor) {
  assertCan(actor, "org:manage");
  await connectDB();
  const organization = await Organization.findById(actor.organizationId).lean();
  if (!organization) throw new AppError("Organization was not found.", "NOT_FOUND");
  return organizationDto(organization);
}

export async function updateOrganization(actor: Actor, input: OrganizationUpdateInput) {
  assertCan(actor, "org:manage");
  await connectDB();
  const organization = await Organization.findByIdAndUpdate(
    actor.organizationId,
    {
      name: input.name,
      type: input.type,
      email: input.email.toLowerCase(),
      phone: input.phone,
      address: input.address,
      city: input.city,
    },
    { new: true },
  ).lean();
  if (!organization) throw new AppError("Organization was not found.", "NOT_FOUND");

  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "organization.updated",
    entity: "Organization",
    entityId: actor.organizationId,
    summary: `Updated organization profile for ${organization.name}`,
  });

  return organizationDto(organization);
}

export async function listOrganizations(actor: Actor) {
  assertCan(actor, "platform:orgs");
  await connectDB();
  const organizations = await Organization.find().sort({ name: 1 }).lean();
  const counts = await User.aggregate<{ _id: unknown; count: number }>([
    { $group: { _id: "$organizationId", count: { $sum: 1 } } },
  ]);
  const countMap = new Map(counts.map((row) => [String(row._id), row.count]));
  return organizations.map((organization) => ({
    ...organizationDto(organization),
    users: countMap.get(String(organization._id)) ?? 0,
  }));
}

export async function listUsers(actor: Actor) {
  assertCan(actor, "users:manage");
  await connectDB();
  const [users, departments] = await Promise.all([
    User.find({ organizationId: orgId(actor.organizationId) }).sort({ name: 1 }).lean(),
    Department.find({ organizationId: orgId(actor.organizationId) }).lean(),
  ]);
  const departmentNames = new Map(departments.map((item) => [String(item._id), item.name]));
  return users.map((user) => ({
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    title: user.title ?? "",
    phone: user.phone ?? "",
    status: user.status,
    department: user.departmentId ? (departmentNames.get(String(user.departmentId)) ?? "—") : "—",
  }));
}

export async function createUser(actor: Actor, input: CreateUserInput) {
  assertCan(actor, "users:manage");
  if (!assignableRoles(actor.role).includes(input.role)) {
    throw new AppError("You cannot assign that role.", "FORBIDDEN");
  }
  await connectDB();
  const email = input.email.toLowerCase();
  const existing = await User.findOne({ email }).lean();
  if (existing) throw new AppError("An account with this email already exists.", "CONFLICT");

  let departmentId: ReturnType<typeof orgId> | undefined;
  if (input.departmentId) {
    const department = await Department.findOne({
      _id: input.departmentId,
      organizationId: orgId(actor.organizationId),
    }).lean();
    if (!department) throw new AppError("Department was not found.", "NOT_FOUND");
    departmentId = department._id;
  }

  const passwordHash = await hash(input.password, 12);
  const user = await User.create({
    organizationId: orgId(actor.organizationId),
    departmentId,
    name: input.name,
    email,
    passwordHash,
    role: input.role,
    title: input.title,
    phone: input.phone,
    status: "active",
  });

  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "user.created",
    entity: "User",
    entityId: String(user._id),
    summary: `Added ${user.name} as ${user.role}`,
  });

  return { id: String(user._id) };
}

export async function setUserStatus(actor: Actor, userId: string, status: "active" | "inactive") {
  assertCan(actor, "users:manage");
  if (userId === actor.userId) {
    throw new AppError("You cannot change your own access.", "CONFLICT");
  }
  await connectDB();
  const user = await User.findOneAndUpdate(
    { _id: userId, organizationId: orgId(actor.organizationId) },
    { status },
    { new: true },
  );
  if (!user) throw new AppError("User was not found.", "NOT_FOUND");
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "user.status",
    entity: "User",
    entityId: String(user._id),
    summary: `${status === "active" ? "Reactivated" : "Deactivated"} ${user.name}`,
  });
}

export async function listDoctors(actor: Actor) {
  await connectDB();
  const doctors = await User.find({
    organizationId: orgId(actor.organizationId),
    role: "DOCTOR",
    status: "active",
  })
    .sort({ name: 1 })
    .select("name title")
    .lean();
  return doctors.map((doctor) => ({
    id: String(doctor._id),
    name: doctor.name,
    title: doctor.title ?? "",
  }));
}
