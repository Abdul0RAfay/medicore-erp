"use server";

import { revalidatePath } from "next/cache";

import { getActor } from "@/lib/actor";
import { runAction } from "@/lib/errors";
import { parseInput } from "@/lib/parse";
import { labOrderSchema, labResultSchema, labTestSchema } from "@/modules/laboratory/schemas/laboratory.schema";
import { createLabOrder, createLabTest, saveLabResults } from "@/modules/laboratory/services/laboratory.service";

export async function createLabTestAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(labTestSchema, input);
    await createLabTest(actor, data);
    revalidatePath("/laboratory");
    return null;
  });
}

export async function createLabOrderAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(labOrderSchema, input);
    const order = await createLabOrder(actor, data);
    revalidatePath("/laboratory");
    revalidatePath("/dashboard");
    return order;
  });
}

export async function saveLabResultsAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(labResultSchema, input);
    await saveLabResults(actor, data);
    revalidatePath(`/laboratory/${data.orderId}`);
    revalidatePath("/laboratory");
    revalidatePath("/dashboard");
    return null;
  });
}
