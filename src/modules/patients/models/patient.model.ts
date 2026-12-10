import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    mrn: { type: String, required: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    dateOfBirth: { type: String, required: true },
    gender: {
      type: String,
      enum: ["female", "male", "other", "unknown"],
      default: "unknown",
    },
    phone: { type: String, default: "" },
    email: { type: String, default: "", lowercase: true, trim: true },
    address: { type: String, default: "" },
    city: { type: String, default: "" },
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "unknown"],
      default: "unknown",
    },
    emergencyContactName: { type: String, default: "" },
    emergencyContactPhone: { type: String, default: "" },
    insuranceProvider: { type: String, default: "" },
    insurancePolicyNumber: { type: String, default: "" },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

patientSchema.index({ organizationId: 1, mrn: 1 }, { unique: true });
patientSchema.index({ organizationId: 1, lastName: 1, firstName: 1 });

export type PatientDoc = InferSchemaType<typeof patientSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Patient: Model<PatientDoc> =
  (mongoose.models.Patient as Model<PatientDoc>) ||
  mongoose.model<PatientDoc>("Patient", patientSchema);
