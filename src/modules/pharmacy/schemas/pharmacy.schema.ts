import { z } from "zod";

export const supplierSchema = z.object({
  name: z.string().trim().min(2).max(120),
  contactName: z.string().trim().max(80).default(""),
  phone: z.string().trim().max(40).default(""),
  email: z
    .string()
    .trim()
    .refine((value) => value === "" || z.email().safeParse(value).success, "Enter a valid email.")
    .default(""),
  address: z.string().trim().max(200).default(""),
});

export const medicineSchema = z.object({
  name: z.string().trim().min(2).max(120),
  genericName: z.string().trim().max(120).default(""),
  sku: z.string().trim().min(2).max(40),
  category: z.string().trim().min(2).max(40),
  unit: z.string().trim().min(1).max(20),
  reorderLevel: z.coerce.number().int().min(0).max(100000),
  quantityOnHand: z.coerce.number().int().min(0).max(1000000),
  unitPrice: z.coerce.number().min(0).max(100000),
  supplierId: z.string().default(""),
});

export const stockSchema = z.object({
  medicineId: z.string().min(1),
  delta: z.coerce.number().int().min(-100000).max(100000),
  reason: z.string().trim().min(2).max(160),
});

export type SupplierInput = z.infer<typeof supplierSchema>;
export type MedicineInput = z.infer<typeof medicineSchema>;
export type StockInput = z.infer<typeof stockSchema>;
