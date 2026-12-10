import { z } from "zod";

export const labTestSchema = z.object({
  code: z.string().trim().min(2).max(20),
  name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(40),
  specimen: z.string().trim().max(40).default("Blood"),
  unit: z.string().trim().max(20).default(""),
  referenceRange: z.string().trim().max(40).default(""),
  price: z.coerce.number().min(0).max(100000),
  turnaroundHours: z.coerce.number().int().min(1).max(720),
});

export const labOrderSchema = z.object({
  patientId: z.string().min(1, "Choose a patient."),
  priority: z.enum(["routine", "urgent", "stat"]),
  clinicalNotes: z.string().trim().max(500).default(""),
  testIds: z.array(z.string().min(1)).min(1, "Choose at least one test."),
});

export const labResultSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum(["collected", "in_progress", "resulted"]),
  tests: z.array(
    z.object({
      code: z.string(),
      result: z.string().trim().max(80).default(""),
      notes: z.string().trim().max(200).default(""),
    }),
  ),
});

export type LabTestInput = z.infer<typeof labTestSchema>;
export type LabOrderInput = z.infer<typeof labOrderSchema>;
export type LabResultInput = z.infer<typeof labResultSchema>;
