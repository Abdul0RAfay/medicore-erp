import { unstable_rethrow } from "next/navigation";
import type { ZodError } from "zod";

export type ErrorCode =
  | "VALIDATION"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INTERNAL";

const STATUS: Record<ErrorCode, number> = {
  VALIDATION: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL: 500,
};

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly status: number;

  constructor(message: string, code: ErrorCode = "INTERNAL", status?: number) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = status ?? STATUS[code];
  }
}

export type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string; code: ErrorCode };

export function zodMessage(error: ZodError): string {
  return error.issues[0]?.message ?? "Check the form and try again.";
}

export function toActionError(error: unknown): ActionResult<never> {
  if (error instanceof AppError) {
    return { ok: false, error: error.message, code: error.code };
  }
  console.error(error);
  return {
    ok: false,
    error: "Something went wrong. Please try again.",
    code: "INTERNAL",
  };
}

export async function runAction<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    const data = await fn();
    return { ok: true, data };
  } catch (error) {
    unstable_rethrow(error);
    return toActionError(error);
  }
}
