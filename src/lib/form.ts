import { zodResolver } from "@hookform/resolvers/zod";
import type { FieldValues, Resolver } from "react-hook-form";
import type { ZodType } from "zod";

/** Bridge Zod's input/output types to the form's output type. */
export function formResolver<T extends FieldValues>(schema: ZodType<T>): Resolver<T> {
  return zodResolver(schema as never) as unknown as Resolver<T>;
}
