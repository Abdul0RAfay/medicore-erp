"use server";

import { revalidatePath } from "next/cache";

import { getActor } from "@/lib/actor";
import { runAction } from "@/lib/errors";
import { parseInput } from "@/lib/parse";
import { claimSchema, invoiceSchema, paymentSchema } from "@/modules/billing/schemas/billing.schema";
import { createInvoice, recordPayment, saveClaim, voidInvoice } from "@/modules/billing/services/billing.service";

export async function createInvoiceAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(invoiceSchema, input);
    const invoice = await createInvoice(actor, data);
    revalidatePath("/billing");
    revalidatePath("/dashboard");
    return invoice;
  });
}

export async function recordPaymentAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(paymentSchema, input);
    await recordPayment(actor, data);
    revalidatePath(`/billing/${data.invoiceId}`);
    revalidatePath("/billing");
    revalidatePath("/dashboard");
    return null;
  });
}

export async function saveClaimAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(claimSchema, input);
    await saveClaim(actor, data);
    revalidatePath(`/billing/${data.invoiceId}`);
    return null;
  });
}

export async function voidInvoiceAction(id: string) {
  return runAction(async () => {
    const actor = await getActor();
    await voidInvoice(actor, id);
    revalidatePath(`/billing/${id}`);
    revalidatePath("/billing");
    return null;
  });
}
