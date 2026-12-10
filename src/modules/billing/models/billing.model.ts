import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const lineSchema = new mongoose.Schema(
  {
    description: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPriceCents: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const invoiceSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    invoiceNumber: { type: String, required: true },
    items: { type: [lineSchema], required: true },
    subtotalCents: { type: Number, required: true },
    taxCents: { type: Number, default: 0 },
    totalCents: { type: Number, required: true },
    paidCents: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["draft", "issued", "partial", "paid", "void"],
      default: "issued",
    },
    dueDate: { type: String, required: true },
    notes: { type: String, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

invoiceSchema.index({ organizationId: 1, invoiceNumber: 1 }, { unique: true });
invoiceSchema.index({ organizationId: 1, status: 1 });

const paymentSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    invoiceId: { type: mongoose.Schema.Types.ObjectId, ref: "Invoice", required: true },
    amountCents: { type: Number, required: true, min: 1 },
    method: { type: String, enum: ["cash", "card", "transfer", "insurance"], required: true },
    reference: { type: String, default: "" },
    receivedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const claimSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    invoiceId: { type: mongoose.Schema.Types.ObjectId, ref: "Invoice", required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    payer: { type: String, required: true },
    policyNumber: { type: String, required: true },
    amountCents: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["draft", "submitted", "approved", "denied", "paid"],
      default: "draft",
    },
    notes: { type: String, default: "" },
    submittedAt: { type: Date },
  },
  { timestamps: true },
);

claimSchema.index({ organizationId: 1, invoiceId: 1 }, { unique: true });

export type InvoiceDoc = InferSchemaType<typeof invoiceSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type PaymentDoc = InferSchemaType<typeof paymentSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
};
export type ClaimDoc = InferSchemaType<typeof claimSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Invoice: Model<InvoiceDoc> =
  (mongoose.models.Invoice as Model<InvoiceDoc>) ||
  mongoose.model<InvoiceDoc>("Invoice", invoiceSchema);
export const Payment: Model<PaymentDoc> =
  (mongoose.models.Payment as Model<PaymentDoc>) ||
  mongoose.model<PaymentDoc>("Payment", paymentSchema);
export const InsuranceClaim: Model<ClaimDoc> =
  (mongoose.models.InsuranceClaim as Model<ClaimDoc>) ||
  mongoose.model<ClaimDoc>("InsuranceClaim", claimSchema);
