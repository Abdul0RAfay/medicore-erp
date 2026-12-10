import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const testSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    code: { type: String, required: true, trim: true, uppercase: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: "General" },
    specimen: { type: String, default: "Blood" },
    unit: { type: String, default: "" },
    referenceRange: { type: String, default: "" },
    priceCents: { type: Number, default: 0 },
    turnaroundHours: { type: Number, default: 24 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

testSchema.index({ organizationId: 1, code: 1 }, { unique: true });

const orderTestSchema = new mongoose.Schema(
  {
    testId: { type: mongoose.Schema.Types.ObjectId, ref: "LabTest", required: true },
    code: { type: String, required: true },
    name: { type: String, required: true },
    unit: { type: String, default: "" },
    referenceRange: { type: String, default: "" },
    status: { type: String, enum: ["pending", "resulted"], default: "pending" },
    result: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    orderNumber: { type: String, required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    orderedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    priority: { type: String, enum: ["routine", "urgent", "stat"], default: "routine" },
    status: {
      type: String,
      enum: ["ordered", "collected", "in_progress", "resulted", "cancelled"],
      default: "ordered",
    },
    clinicalNotes: { type: String, default: "" },
    tests: { type: [orderTestSchema], required: true },
    resultedAt: { type: Date },
    resultedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

orderSchema.index({ organizationId: 1, orderNumber: 1 }, { unique: true });
orderSchema.index({ organizationId: 1, status: 1 });

export type LabTestDoc = InferSchemaType<typeof testSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type LabOrderDoc = InferSchemaType<typeof orderSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const LabTest: Model<LabTestDoc> =
  (mongoose.models.LabTest as Model<LabTestDoc>) ||
  mongoose.model<LabTestDoc>("LabTest", testSchema);
export const LabOrder: Model<LabOrderDoc> =
  (mongoose.models.LabOrder as Model<LabOrderDoc>) ||
  mongoose.model<LabOrderDoc>("LabOrder", orderSchema);
