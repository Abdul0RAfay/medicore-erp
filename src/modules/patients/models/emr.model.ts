import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const tenant = {
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
    index: true,
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
    index: true,
  },
};

const allergySchema = new mongoose.Schema(
  {
    ...tenant,
    substance: { type: String, required: true, trim: true },
    severity: { type: String, enum: ["mild", "moderate", "severe"], required: true },
    reaction: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const historySchema = new mongoose.Schema(
  {
    ...tenant,
    condition: { type: String, required: true, trim: true },
    status: { type: String, enum: ["active", "resolved", "chronic"], default: "active" },
    diagnosedOn: { type: String, default: "" },
    notes: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const vitalSchema = new mongoose.Schema(
  {
    ...tenant,
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    systolic: { type: Number },
    diastolic: { type: Number },
    heartRate: { type: Number },
    temperatureC: { type: Number },
    respiratoryRate: { type: Number },
    spo2: { type: Number },
    weightKg: { type: Number },
    heightCm: { type: Number },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const noteSchema = new mongoose.Schema(
  {
    ...tenant,
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
    subjective: { type: String, default: "" },
    objective: { type: String, default: "" },
    assessment: { type: String, default: "" },
    plan: { type: String, default: "" },
  },
  { timestamps: true },
);

const prescriptionItemSchema = new mongoose.Schema(
  {
    medicineId: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
    medicineName: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, required: true },
    duration: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    instructions: { type: String, default: "" },
  },
  { _id: false },
);

const prescriptionSchema = new mongoose.Schema(
  {
    ...tenant,
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [prescriptionItemSchema], required: true },
    status: { type: String, enum: ["active", "dispensed", "cancelled"], default: "active" },
    notes: { type: String, default: "" },
    dispensedAt: { type: Date },
    dispensedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

prescriptionSchema.index({ organizationId: 1, status: 1 });

export type AllergyDoc = InferSchemaType<typeof allergySchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
};
export type HistoryDoc = InferSchemaType<typeof historySchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
};
export type VitalDoc = InferSchemaType<typeof vitalSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
};
export type VisitNoteDoc = InferSchemaType<typeof noteSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type PrescriptionDoc = InferSchemaType<typeof prescriptionSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Allergy: Model<AllergyDoc> =
  (mongoose.models.Allergy as Model<AllergyDoc>) ||
  mongoose.model<AllergyDoc>("Allergy", allergySchema);
export const MedicalHistory: Model<HistoryDoc> =
  (mongoose.models.MedicalHistory as Model<HistoryDoc>) ||
  mongoose.model<HistoryDoc>("MedicalHistory", historySchema);
export const Vital: Model<VitalDoc> =
  (mongoose.models.Vital as Model<VitalDoc>) || mongoose.model<VitalDoc>("Vital", vitalSchema);
export const VisitNote: Model<VisitNoteDoc> =
  (mongoose.models.VisitNote as Model<VisitNoteDoc>) ||
  mongoose.model<VisitNoteDoc>("VisitNote", noteSchema);
export const Prescription: Model<PrescriptionDoc> =
  (mongoose.models.Prescription as Model<PrescriptionDoc>) ||
  mongoose.model<PrescriptionDoc>("Prescription", prescriptionSchema);
