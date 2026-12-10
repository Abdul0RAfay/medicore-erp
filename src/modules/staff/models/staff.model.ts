import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true, uppercase: true },
    description: { type: String, default: "" },
  },
  { timestamps: true },
);

departmentSchema.index({ organizationId: 1, code: 1 }, { unique: true });

const shiftSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    shiftType: { type: String, enum: ["day", "evening", "night"], default: "day" },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

shiftSchema.index({ organizationId: 1, date: 1 });

export type DepartmentDoc = InferSchemaType<typeof departmentSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type ShiftDoc = InferSchemaType<typeof shiftSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Department: Model<DepartmentDoc> =
  (mongoose.models.Department as Model<DepartmentDoc>) ||
  mongoose.model<DepartmentDoc>("Department", departmentSchema);
export const Shift: Model<ShiftDoc> =
  (mongoose.models.Shift as Model<ShiftDoc>) || mongoose.model<ShiftDoc>("Shift", shiftSchema);
