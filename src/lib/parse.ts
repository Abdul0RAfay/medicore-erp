import type { ZodType } from "zod";

import { AppError, zodMessage } from "@/lib/errors";

export function parseInput<T>(schema: ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new AppError(zodMessage(result.error), "VALIDATION");
  }
  return result.data;
}
