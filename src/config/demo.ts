import type { Role } from "@/config/rbac";

export const DEMO_PASSWORD = "Demo#2026";

export type DemoAccount = {
  organization: string;
  organizationSlug: string;
  role: Role;
  name: string;
  email: string;
  title: string;
  department?: string;
};

export const NORTHBRIDGE_SLUG = "northbridge-general";
export const HARBORVIEW_SLUG = "harborview-clinic";

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "SUPER_ADMIN",
    name: "Rafay",
    email: "superadmin@northbridge.demo",
    title: "Platform owner",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "ORG_ADMIN",
    name: "Elena Vasquez",
    email: "admin@northbridge.demo",
    title: "Hospital administrator",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "DOCTOR",
    name: "Dr. Amira Shah",
    email: "doctor@northbridge.demo",
    title: "Attending cardiologist",
    department: "Cardiology",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "DOCTOR",
    name: "Dr. Jonah Blake",
    email: "doctor.blake@northbridge.demo",
    title: "General physician",
    department: "General Medicine",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "NURSE",
    name: "Priya Nair",
    email: "nurse@northbridge.demo",
    title: "Charge nurse",
    department: "Nursing",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "RECEPTIONIST",
    name: "Luis Ortega",
    email: "reception@northbridge.demo",
    title: "Front desk lead",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "PHARMACIST",
    name: "Hannah Cho",
    email: "pharmacy@northbridge.demo",
    title: "Clinical pharmacist",
    department: "Pharmacy",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "LAB_TECHNICIAN",
    name: "Samuel Okonkwo",
    email: "lab@northbridge.demo",
    title: "Senior lab technician",
    department: "Laboratory",
  },
  {
    organization: "Northbridge General Hospital",
    organizationSlug: NORTHBRIDGE_SLUG,
    role: "ACCOUNTANT",
    name: "Grace Adeyemi",
    email: "accounts@northbridge.demo",
    title: "Revenue cycle lead",
    department: "Finance",
  },
  {
    organization: "Harborview Family Clinic",
    organizationSlug: HARBORVIEW_SLUG,
    role: "ORG_ADMIN",
    name: "Maya Chen",
    email: "admin@harborview.demo",
    title: "Clinic director",
  },
];
