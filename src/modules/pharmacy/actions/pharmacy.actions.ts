"use server";

import { revalidatePath } from "next/cache";

import { getActor } from "@/lib/actor";
import { runAction } from "@/lib/errors";
import { parseInput } from "@/lib/parse";
import { medicineSchema, stockSchema, supplierSchema } from "@/modules/pharmacy/schemas/pharmacy.schema";
import {
  adjustStock,
  createMedicine,
  createSupplier,
  dispensePrescription,
} from "@/modules/pharmacy/services/pharmacy.service";

export async function createSupplierAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(supplierSchema, input);
    await createSupplier(actor, data);
    revalidatePath("/pharmacy");
    return null;
  });
}

export async function createMedicineAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(medicineSchema, input);
    await createMedicine(actor, data);
    revalidatePath("/pharmacy");
    return null;
  });
}

export async function adjustStockAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(stockSchema, input);
    await adjustStock(actor, data);
    revalidatePath("/pharmacy");
    revalidatePath("/dashboard");
    return null;
  });
}

export async function dispenseAction(prescriptionId: string) {
  return runAction(async () => {
    const actor = await getActor();
    await dispensePrescription(actor, prescriptionId);
    revalidatePath("/pharmacy");
    revalidatePath("/dashboard");
    return null;
  });
}
