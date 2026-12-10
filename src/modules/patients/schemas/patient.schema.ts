import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).default("");

const optionalEmail = z
  .string()
  .trim()
  .refine((value) => value === "" || z.email().safeParse(value).success, "Enter a valid email.")
  .default("");

export const patientSchema = z.object({
  firstName: z.string().trim().min(1, "Enter a first name.").max(60),
  lastName: z.string().trim().min(1, "Enter a last name.").max(60),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date of birth."),
  gender: z.enum(["female", "male", "other", "unknown"]),
  phone: optionalText(40),
  email: optionalEmail,
  address: optionalText(200),
  city: optionalText(80),
  bloodGroup: z.enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "unknown"]),
  emergencyContactName: optionalText(80),
  emergencyContactPhone: optionalText(40),
  insuranceProvider: optionalText(80),
  insurancePolicyNumber: optionalText(60),
  notes: optionalText(1000),
});

export const allergySchema = z.object({
  patientId: z.string().min(1),
  substance: z.string().trim().min(1, "Enter the substance.").max(80),
  severity: z.enum(["mild", "moderate", "severe"]),
  reaction: optionalText(200),
});

export const historySchema = z.object({
  patientId: z.string().min(1),
  condition: z.string().trim().min(1, "Enter the condition.").max(120),
  status: z.enum(["active", "resolved", "chronic"]),
  diagnosedOn: z.string().default(""),
  notes: optionalText(500),
});

export const vitalSchema = z.object({
  patientId: z.string().min(1),
  systolic: z.coerce.number().int().min(40).max(260).optional(),
  diastolic: z.coerce.number().int().min(20).max(180).optional(),
  heartRate: z.coerce.number().int().min(20).max(260).optional(),
  temperatureC: z.coerce.number().min(30).max(45).optional(),
  respiratoryRate: z.coerce.number().int().min(4).max(80).optional(),
  spo2: z.coerce.number().int().min(40).max(100).optional(),
  weightKg: z.coerce.number().min(0.5).max(400).optional(),
  heightCm: z.coerce.number().min(30).max(260).optional(),
});

export const noteSchema = z.object({
  patientId: z.string().min(1),
  subjective: optionalText(2000),
  objective: optionalText(2000),
  assessment: z.string().trim().min(2, "Add an assessment.").max(2000),
  plan: optionalText(2000),
});

export const prescriptionItemSchema = z.object({
  medicineId: z.string().min(1, "Choose a medicine."),
  dosage: z.string().trim().min(1, "Enter the dosage.").max(80),
  frequency: z.string().trim().min(1, "Enter the frequency.").max(80),
  duration: z.string().trim().min(1, "Enter the duration.").max(80),
  quantity: z.coerce.number().int().min(1).max(1000),
  instructions: optionalText(200),
});

export const prescriptionSchema = z.object({
  patientId: z.string().min(1),
  notes: optionalText(500),
  items: z.array(prescriptionItemSchema).min(1, "Add at least one medicine."),
});

export type PatientInput = z.infer<typeof patientSchema>;
export type AllergyInput = z.infer<typeof allergySchema>;
export type HistoryInput = z.infer<typeof historySchema>;
export type VitalInput = z.infer<typeof vitalSchema>;
export type NoteInput = z.infer<typeof noteSchema>;
export type PrescriptionInput = z.infer<typeof prescriptionSchema>;
