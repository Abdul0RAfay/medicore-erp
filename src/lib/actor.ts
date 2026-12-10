import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";

import type { Permission, Role } from "@/config/rbac";
import { can, canAny } from "@/config/rbac";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { Organization } from "@/modules/organizations/models/organization.model";
import { User } from "@/modules/organizations/models/user.model";

export type Actor = {
  userId: string;
  organizationId: string;
  organizationName: string;
  role: Role;
  name: string;
  email: string;
};

export const getActor = cache(async (): Promise<Actor> => {
  await connection();
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  await connectDB();
  const user = await User.findById(session.user.id).lean();
  if (!user || user.status !== "active") redirect("/login?error=inactive");

  const organization = await Organization.findById(user.organizationId).lean();
  if (!organization || organization.status !== "active") redirect("/login?error=suspended");

  return {
    userId: String(user._id),
    organizationId: String(organization._id),
    organizationName: organization.name,
    role: user.role,
    name: user.name,
    email: user.email,
  };
});

export async function requirePermission(permission: Permission) {
  const actor = await getActor();
  if (!can(actor.role, permission)) redirect("/forbidden");
  return actor;
}

export function assertCan(actor: Actor, permission: Permission) {
  if (!can(actor.role, permission)) {
    throw new AppError("You do not have access to this action.", "FORBIDDEN");
  }
}

export function assertAny(actor: Actor, permissions: readonly Permission[]) {
  if (!canAny(actor.role, permissions)) {
    throw new AppError("You do not have access to this action.", "FORBIDDEN");
  }
}
