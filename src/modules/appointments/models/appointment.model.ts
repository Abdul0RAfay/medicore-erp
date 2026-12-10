import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
    start: { type: Date, required: true },
    end: { type: Date, required: true },
    type: {
      type: String,
      enum: ["consultation", "follow_up", "procedure", "telehealth"],
      default: "consultation",
    },
    status: {
      type: String,
      enum: ["scheduled", "checked_in", "in_progress", "completed", "cancelled", "no_show"],
      default: "scheduled",
    },
    reason: { type: String, required: true },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

appointmentSchema.index({ organizationId: 1, start: 1 });
appointmentSchema.index({ organizationId: 1, doctorId: 1, start: 1 });

const availabilitySchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
  },
  { timestamps: true },
);

availabilitySchema.index({ organizationId: 1, doctorId: 1, dayOfWeek: 1 }, { unique: true });

export type AppointmentDoc = InferSchemaType<typeof appointmentSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type AvailabilityDoc = InferSchemaType<typeof availabilitySchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Appointment: Model<AppointmentDoc> =
  (mongoose.models.Appointment as Model<AppointmentDoc>) ||
  mongoose.model<AppointmentDoc>("Appointment", appointmentSchema);

export const Availability: Model<AvailabilityDoc> =
  (mongoose.models.Availability as Model<AvailabilityDoc>) ||
  mongoose.model<AvailabilityDoc>("Availability", availabilitySchema);
