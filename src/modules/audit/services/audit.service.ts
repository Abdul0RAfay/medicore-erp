import "server-only";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { orgId, toObjectId } from "@/lib/ids";
import { escapeRegex } from "@/lib/text";
import { AuditLog } from "@/modules/audit/models/audit-log.model";
import { User } from "@/modules/organizations/models/user.model";

export async function recordAudit(input: {
  organizationId: string;
  userId: string;
  action: string;
  entity: string;
  entityId?: string;
  summary: string;
}) {
  await connectDB();
  await AuditLog.create({
    organizationId: orgId(input.organizationId),
    userId: toObjectId(input.userId, "User"),
    action: input.action,
    entity: input.entity,
    entityId: input.entityId ?? "",
    summary: input.summary,
  });
}

export async function listAuditLogs(actor: Actor, query: { entity?: string; q?: string }) {
  assertCan(actor, "audit:read");
  await connectDB();
  const filter: Record<string, unknown> = { organizationId: orgId(actor.organizationId) };
  if (query.entity) filter.entity = query.entity;
  if (query.q) filter.summary = { $regex: escapeRegex(query.q), $options: "i" };

  const logs = await AuditLog.find(filter).sort({ createdAt: -1 }).limit(200).lean();
  const userIds = [...new Set(logs.map((log) => String(log.userId)))];
  const users = await User.find({
    organizationId: orgId(actor.organizationId),
    _id: { $in: userIds },
  })
    .select("name")
    .lean();
  const names = new Map(users.map((user) => [String(user._id), user.name]));

  return logs.map((log) => ({
    id: String(log._id),
    action: log.action,
    entity: log.entity,
    entityId: log.entityId,
    summary: log.summary,
    actor: names.get(String(log.userId)) ?? "Unknown",
    when: formatDateTime(log.createdAt),
  }));
}
