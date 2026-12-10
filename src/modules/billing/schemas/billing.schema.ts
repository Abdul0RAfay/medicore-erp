import { z } from "zod";

export const invoiceSchema = z.object({
  patientId: z.string().min(1, "Choose a patient."),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a due date."),
  notes: z.string().trim().max(500).default(""),
  items: z
    .array(
      z.object({
        description: z.string().trim().min(1, "Add a description.").max(160),
        quantity: z.coerce.number().int().min(1).max(99),
        unitPrice: z.coerce.number().min(0).max(100000),
      }),
    )
    .min(1, "Add at least one line."),
});

export const paymentSchema = z.object({
  invoiceId: z.string().min(1),
  amount: z.coerce.number().positive("Enter an amount."),
  method: z.enum(["cash", "card", "transfer", "insurance"]),
  reference: z.string().trim().max(80).default(""),
});

export const claimSchema = z.object({
  invoiceId: z.string().min(1),
  payer: z.string().trim().min(2).max(80),
  policyNumber: z.string().trim().min(2).max(60),
  amount: z.coerce.number().min(0),
  status: z.enum(["draft", "submitted", "approved", "denied", "paid"]),
  notes: z.string().trim().max(500).default(""),
});

export type InvoiceInput = z.infer<typeof invoiceSchema>;
export type PaymentInput = z.infer<typeof paymentSchema>;
export type ClaimInput = z.infer<typeof claimSchema>;
