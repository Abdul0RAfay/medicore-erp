import { z } from "zod";

export const departmentSchema = z.object({
  name: z.string().trim().min(2).max(80),
  code: z.string().trim().min(2).max(12),
  description: z.string().trim().max(200).default(""),
});

export const shiftSchema = z
  .object({
    userId: z.string().min(1, "Choose a staff member."),
    departmentId: z.string().min(1, "Choose a department."),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a date."),
    startTime: z.string().regex(/^\d{2}:\d{2}$/),
    endTime: z.string().regex(/^\d{2}:\d{2}$/),
    shiftType: z.enum(["day", "evening", "night"]),
    notes: z.string().trim().max(200).default(""),
  })
  .refine((value) => value.endTime > value.startTime, {
    path: ["endTime"],
    error: "End time must be after the start time.",
  });

export type DepartmentInput = z.infer<typeof departmentSchema>;
export type ShiftInput = z.infer<typeof shiftSchema>;
