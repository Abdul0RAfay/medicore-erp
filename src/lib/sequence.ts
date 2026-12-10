import "server-only";

import { orgId } from "@/lib/ids";
import { AppError } from "@/lib/errors";
import { Organization } from "@/modules/organizations/models/organization.model";

type CounterKey = "patient" | "invoice" | "labOrder";

export async function nextSequence(organizationId: string, key: CounterKey, prefix: string) {
  const organization = await Organization.findOneAndUpdate(
    { _id: orgId(organizationId) },
    { $inc: { [`counters.${key}`]: 1 } },
    { new: true },
  );
  if (!organization) throw new AppError("Organization was not found.", "NOT_FOUND");
  const value = organization.counters?.[key] ?? 1;
  return `${prefix}-${String(value).padStart(5, "0")}`;
}
