import { z } from "zod";

import { ROLES } from "@/config/rbac";

export const registerSchema = z
  .object({
    organizationName: z.string().trim().min(2, "Enter the organization name.").max(120),
    organizationType: z.enum(["clinic", "hospital"]),
    name: z.string().trim().min(2, "Enter your name.").max(80),
    email: z.email("Enter a valid email."),
    password: z.string().min(8, "Use at least 8 characters.").max(72),
    confirm: z.string(),
  })
  .refine((value) => value.password === value.confirm, {
    path: ["confirm"],
    error: "Passwords do not match.",
  });

export const organizationUpdateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  type: z.enum(["clinic", "hospital"]),
  email: z.email("Enter a valid email."),
  phone: z.string().trim().max(40).default(""),
  address: z.string().trim().max(200).default(""),
  city: z.string().trim().max(80).default(""),
});

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email("Enter a valid email."),
  password: z.string().min(8, "Use at least 8 characters.").max(72),
  role: z.enum(ROLES),
  title: z.string().trim().max(80).default(""),
  phone: z.string().trim().max(40).default(""),
  departmentId: z.string().optional().default(""),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type OrganizationUpdateInput = z.infer<typeof organizationUpdateSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
