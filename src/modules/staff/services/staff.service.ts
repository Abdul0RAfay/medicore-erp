import "server-only";

import { addDays, format, parseISO, startOfWeek } from "date-fns";

import { ROLE_LABELS } from "@/config/rbac";
import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { orgId, toObjectId } from "@/lib/ids";
import { recordAudit } from "@/modules/audit/services/audit.service";
import { User } from "@/modules/organizations/models/user.model";
import { Department, Shift } from "@/modules/staff/models/staff.model";
import type { DepartmentInput, ShiftInput } from "@/modules/staff/schemas/staff.schema";

export async function listStaff(actor: Actor) {
  assertCan(actor, "staff:read");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const [users, departments, shifts] = await Promise.all([
    User.find({ organizationId }).sort({ name: 1 }).lean(),
    Department.find({ organizationId }).sort({ name: 1 }).lean(),
    Shift.find({ organizationId }).lean(),
  ]);
  const departmentNames = new Map(departments.map((item) => [String(item._id), item.name]));
  return {
    departments: departments.map((item) => ({
      id: String(item._id),
      name: item.name,
      code: item.code,
      description: item.description ?? "",
      headcount: users.filter((user) => String(user.departmentId ?? "") === String(item._id)).length,
    })),
    staff: users.map((user) => ({
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: ROLE_LABELS[user.role],
      roleKey: user.role,
      title: user.title ?? "",
      phone: user.phone ?? "",
      status: user.status,
      department: user.departmentId ? (departmentNames.get(String(user.departmentId)) ?? "—") : "—",
    })),
    shiftCount: shifts.length,
  };
}

export async function createDepartment(actor: Actor, input: DepartmentInput) {
  assertCan(actor, "staff:write");
  await connectDB();
  const code = input.code.toUpperCase();
  const existing = await Department.findOne({
    organizationId: orgId(actor.organizationId),
    code,
  }).lean();
  if (existing) throw new AppError("That department code is already used.", "CONFLICT");
  const department = await Department.create({
    organizationId: orgId(actor.organizationId),
    name: input.name,
    code,
    description: input.description,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "staff.department_created",
    entity: "Department",
    entityId: String(department._id),
    summary: `Opened department ${department.name}`,
  });
}

export async function listRoster(actor: Actor, week?: string) {
  assertCan(actor, "staff:read");
  await connectDB();
  const base = week && /^\d{4}-\d{2}-\d{2}$/.test(week) ? parseISO(week) : new Date();
  const start = startOfWeek(base, { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);
    return { key: format(date, "yyyy-MM-dd"), label: format(date, "EEE d") };
  });
  const keys = days.map((day) => day.key);
  const shifts = await Shift.find({
    organizationId: orgId(actor.organizationId),
    date: { $in: keys },
  })
    .sort({ startTime: 1 })
    .lean();
  const [users, departments] = await Promise.all([
    User.find({
      organizationId: orgId(actor.organizationId),
      _id: { $in: shifts.map((shift) => String(shift.userId)) },
    })
      .select("name")
      .lean(),
    Department.find({
      organizationId: orgId(actor.organizationId),
      _id: { $in: shifts.map((shift) => String(shift.departmentId)) },
    })
      .select("name")
      .lean(),
  ]);
  const userNames = new Map(users.map((user) => [String(user._id), user.name]));
  const departmentNames = new Map(departments.map((item) => [String(item._id), item.name]));

  return {
    days,
    shifts: shifts.map((shift) => ({
      id: String(shift._id),
      date: shift.date,
      staff: userNames.get(String(shift.userId)) ?? "Staff",
      department: departmentNames.get(String(shift.departmentId)) ?? "Department",
      window: `${shift.startTime}–${shift.endTime}`,
      shiftType: shift.shiftType ?? "day",
    })),
  };
}

export async function createShift(actor: Actor, input: ShiftInput) {
  assertCan(actor, "staff:write");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const [user, department] = await Promise.all([
    User.findOne({ _id: toObjectId(input.userId, "Staff"), organizationId, status: "active" }).lean(),
    Department.findOne({
      _id: toObjectId(input.departmentId, "Department"),
      organizationId,
    }).lean(),
  ]);
  if (!user) throw new AppError("Staff member was not found.", "NOT_FOUND");
  if (!department) throw new AppError("Department was not found.", "NOT_FOUND");

  const overlap = await Shift.findOne({
    organizationId,
    userId: user._id,
    date: input.date,
    startTime: { $lt: input.endTime },
    endTime: { $gt: input.startTime },
  }).lean();
  if (overlap) throw new AppError("That person already has a shift in this window.", "CONFLICT");

  const shift = await Shift.create({
    organizationId,
    userId: user._id,
    departmentId: department._id,
    date: input.date,
    startTime: input.startTime,
    endTime: input.endTime,
    shiftType: input.shiftType,
    notes: input.notes,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "staff.shift_assigned",
    entity: "Shift",
    entityId: String(shift._id),
    summary: `Scheduled ${user.name} on ${input.date}`,
  });
}
