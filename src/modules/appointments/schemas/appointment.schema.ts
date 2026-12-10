import { z } from "zod";

export const APPOINTMENT_STATUSES = [
  "scheduled",
  "checked_in",
  "in_progress",
  "completed",
  "cancelled",
  "no_show",
] as const;

export const appointmentSchema = z
  .object({
    patientId: z.string().min(1, "Choose a patient."),
    doctorId: z.string().min(1, "Choose a doctor."),
    start: z.string().min(1, "Choose a start time."),
    end: z.string().min(1, "Choose an end time."),
    type: z.enum(["consultation", "follow_up", "procedure", "telehealth"]),
    reason: z.string().trim().min(2, "Add a reason.").max(300),
    notes: z.string().trim().max(500).default(""),
  })
  .refine((value) => new Date(value.end).getTime() > new Date(value.start).getTime(), {
    path: ["end"],
    error: "End time must be after the start time.",
  });

export const statusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(APPOINTMENT_STATUSES),
});

export const availabilitySchema = z.object({
  doctorId: z.string().min(1),
  slots: z
    .array(
      z.object({
        dayOfWeek: z.number().int().min(0).max(6),
        startTime: z.string().regex(/^\d{2}:\d{2}$/),
        endTime: z.string().regex(/^\d{2}:\d{2}$/),
      }),
    )
    .max(7),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type AvailabilityInput = z.infer<typeof availabilitySchema>;
