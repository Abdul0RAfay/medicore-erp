import "server-only";

import mongoose from "mongoose";

import { AppError } from "@/lib/errors";

export function toObjectId(id: string, label = "Record") {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`${label} was not found.`, "NOT_FOUND");
  }
  return new mongoose.Types.ObjectId(id);
}

export function orgId(organizationId: string) {
  return toObjectId(organizationId, "Organization");
}
