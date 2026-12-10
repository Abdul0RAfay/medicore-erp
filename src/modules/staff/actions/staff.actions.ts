"use server";

import { revalidatePath } from "next/cache";

import { getActor } from "@/lib/actor";
import { runAction } from "@/lib/errors";
import { parseInput } from "@/lib/parse";
import { departmentSchema, shiftSchema } from "@/modules/staff/schemas/staff.schema";
import { createDepartment, createShift } from "@/modules/staff/services/staff.service";

export async function createDepartmentAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(departmentSchema, input);
    await createDepartment(actor, data);
    revalidatePath("/staff");
    return null;
  });
}

export async function createShiftAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(shiftSchema, input);
    await createShift(actor, data);
    revalidatePath("/staff");
    return null;
  });
}
