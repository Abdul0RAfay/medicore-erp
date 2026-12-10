import "server-only";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { dollarsToCents, formatDate, formatMoney } from "@/lib/format";
import { orgId, toObjectId } from "@/lib/ids";
import { nextSequence } from "@/lib/sequence";
import { recordAudit } from "@/modules/audit/services/audit.service";
import { InsuranceClaim, Invoice, Payment } from "@/modules/billing/models/billing.model";
import type { ClaimInput, InvoiceInput, PaymentInput } from "@/modules/billing/schemas/billing.schema";
import { Patient } from "@/modules/patients/models/patient.model";

async function patientNames(organizationId: string, ids: string[]) {
  const patients = await Patient.find({
    organizationId: orgId(organizationId),
    _id: { $in: ids },
  })
    .select("firstName lastName mrn")
    .lean();
  return new Map(
    patients.map((patient) => [
      String(patient._id),
      { name: `${patient.firstName} ${patient.lastName}`, mrn: patient.mrn },
    ]),
  );
}

export async function listInvoices(actor: Actor) {
  assertCan(actor, "billing:read");
  await connectDB();
  const invoices = await Invoice.find({ organizationId: orgId(actor.organizationId) })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();
  const names = await patientNames(
    actor.organizationId,
    invoices.map((invoice) => String(invoice.patientId)),
  );
  return invoices.map((invoice) => {
    const patient = names.get(String(invoice.patientId));
    return {
      id: String(invoice._id),
      number: invoice.invoiceNumber,
      patient: patient?.name ?? "Unknown",
      mrn: patient?.mrn ?? "",
      total: formatMoney(invoice.totalCents),
      paid: formatMoney(invoice.paidCents ?? 0),
      balance: formatMoney(invoice.totalCents - (invoice.paidCents ?? 0)),
      status: invoice.status ?? "issued",
      due: invoice.dueDate,
    };
  });
}

export async function getInvoice(actor: Actor, id: string) {
  assertCan(actor, "billing:read");
  await connectDB();
  const invoice = await Invoice.findOne({
    _id: toObjectId(id, "Invoice"),
    organizationId: orgId(actor.organizationId),
  }).lean();
  if (!invoice) throw new AppError("Invoice was not found.", "NOT_FOUND");
  const [patient, payments, claim] = await Promise.all([
    Patient.findOne({ _id: invoice.patientId, organizationId: orgId(actor.organizationId) }).lean(),
    Payment.find({ organizationId: orgId(actor.organizationId), invoiceId: invoice._id })
      .sort({ createdAt: -1 })
      .lean(),
    InsuranceClaim.findOne({
      organizationId: orgId(actor.organizationId),
      invoiceId: invoice._id,
    }).lean(),
  ]);

  return {
    id: String(invoice._id),
    number: invoice.invoiceNumber,
    patient: patient ? `${patient.firstName} ${patient.lastName}` : "Unknown",
    patientId: String(invoice.patientId),
    mrn: patient?.mrn ?? "",
    status: invoice.status ?? "issued",
    due: invoice.dueDate,
    dueLabel: formatDate(invoice.dueDate),
    notes: invoice.notes ?? "",
    items: (invoice.items ?? []).map((item) => ({
      description: item.description,
      quantity: item.quantity,
      unitPrice: formatMoney(item.unitPriceCents),
      amount: formatMoney(item.quantity * item.unitPriceCents),
    })),
    subtotal: formatMoney(invoice.subtotalCents),
    tax: formatMoney(invoice.taxCents ?? 0),
    total: formatMoney(invoice.totalCents),
    paid: formatMoney(invoice.paidCents ?? 0),
    balanceCents: invoice.totalCents - (invoice.paidCents ?? 0),
    balance: formatMoney(invoice.totalCents - (invoice.paidCents ?? 0)),
    payments: payments.map((payment) => ({
      id: String(payment._id),
      amount: formatMoney(payment.amountCents),
      method: payment.method,
      reference: payment.reference ?? "",
      when: formatDate(payment.createdAt),
    })),
    claim: claim
      ? {
          payer: claim.payer,
          policyNumber: claim.policyNumber,
          amount: (claim.amountCents / 100).toFixed(2),
          status: claim.status ?? "draft",
          notes: claim.notes ?? "",
        }
      : null,
    suggestedPayer: patient?.insuranceProvider ?? "",
    suggestedPolicy: patient?.insurancePolicyNumber ?? "",
  };
}

export async function createInvoice(actor: Actor, input: InvoiceInput) {
  assertCan(actor, "billing:write");
  await connectDB();
  const patient = await Patient.findOne({
    _id: input.patientId,
    organizationId: orgId(actor.organizationId),
  }).lean();
  if (!patient) throw new AppError("Patient was not found.", "NOT_FOUND");

  const items = input.items.map((item) => ({
    description: item.description,
    quantity: item.quantity,
    unitPriceCents: dollarsToCents(item.unitPrice),
  }));
  const subtotalCents = items.reduce((sum, item) => sum + item.quantity * item.unitPriceCents, 0);
  const number = await nextSequence(actor.organizationId, "invoice", "INV");
  const invoice = await Invoice.create({
    organizationId: orgId(actor.organizationId),
    patientId: patient._id,
    invoiceNumber: number,
    items,
    subtotalCents,
    taxCents: 0,
    totalCents: subtotalCents,
    paidCents: 0,
    status: "issued",
    dueDate: input.dueDate,
    notes: input.notes,
    createdBy: toObjectId(actor.userId, "User"),
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "invoice.created",
    entity: "Invoice",
    entityId: String(invoice._id),
    summary: `Issued ${number} for ${patient.firstName} ${patient.lastName}`,
  });
  return { id: String(invoice._id) };
}

export async function recordPayment(actor: Actor, input: PaymentInput) {
  assertCan(actor, "billing:pay");
  await connectDB();
  const invoice = await Invoice.findOne({
    _id: toObjectId(input.invoiceId, "Invoice"),
    organizationId: orgId(actor.organizationId),
  });
  if (!invoice) throw new AppError("Invoice was not found.", "NOT_FOUND");
  if (invoice.status === "void") throw new AppError("This invoice is void.", "CONFLICT");

  const amountCents = dollarsToCents(input.amount);
  const remaining = invoice.totalCents - (invoice.paidCents ?? 0);
  if (amountCents > remaining) {
    throw new AppError("Payment is larger than the remaining balance.", "VALIDATION");
  }

  await Payment.create({
    organizationId: orgId(actor.organizationId),
    invoiceId: invoice._id,
    amountCents,
    method: input.method,
    reference: input.reference,
    receivedBy: toObjectId(actor.userId, "User"),
  });
  invoice.paidCents = (invoice.paidCents ?? 0) + amountCents;
  invoice.status = invoice.paidCents >= invoice.totalCents ? "paid" : "partial";
  await invoice.save();

  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "payment.recorded",
    entity: "Payment",
    entityId: String(invoice._id),
    summary: `Recorded ${formatMoney(amountCents)} on ${invoice.invoiceNumber}`,
  });
}

export async function saveClaim(actor: Actor, input: ClaimInput) {
  assertCan(actor, "billing:write");
  await connectDB();
  const invoice = await Invoice.findOne({
    _id: toObjectId(input.invoiceId, "Invoice"),
    organizationId: orgId(actor.organizationId),
  }).lean();
  if (!invoice) throw new AppError("Invoice was not found.", "NOT_FOUND");

  const submittedAt = input.status === "submitted" || input.status === "approved" || input.status === "paid" ? new Date() : undefined;
  await InsuranceClaim.findOneAndUpdate(
    { organizationId: orgId(actor.organizationId), invoiceId: invoice._id },
    {
      organizationId: orgId(actor.organizationId),
      invoiceId: invoice._id,
      patientId: invoice.patientId,
      payer: input.payer,
      policyNumber: input.policyNumber,
      amountCents: dollarsToCents(input.amount),
      status: input.status,
      notes: input.notes,
      ...(submittedAt ? { submittedAt } : {}),
    },
    { upsert: true, new: true },
  );
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "claim.updated",
    entity: "InsuranceClaim",
    entityId: String(invoice._id),
    summary: `Insurance claim for ${invoice.invoiceNumber} marked ${input.status}`,
  });
}

export async function voidInvoice(actor: Actor, id: string) {
  assertCan(actor, "billing:write");
  await connectDB();
  const invoice = await Invoice.findOne({
    _id: toObjectId(id, "Invoice"),
    organizationId: orgId(actor.organizationId),
  });
  if (!invoice) throw new AppError("Invoice was not found.", "NOT_FOUND");
  if ((invoice.paidCents ?? 0) > 0) {
    throw new AppError("Paid invoices cannot be voided.", "CONFLICT");
  }
  invoice.status = "void";
  await invoice.save();
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "invoice.voided",
    entity: "Invoice",
    entityId: String(invoice._id),
    summary: `Voided ${invoice.invoiceNumber}`,
  });
}
