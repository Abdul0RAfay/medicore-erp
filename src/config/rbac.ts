export const ROLES = [
  "SUPER_ADMIN",
  "ORG_ADMIN",
  "DOCTOR",
  "NURSE",
  "RECEPTIONIST",
  "PHARMACIST",
  "LAB_TECHNICIAN",
  "ACCOUNTANT",
] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  SUPER_ADMIN: "Super Admin",
  ORG_ADMIN: "Org Admin",
  DOCTOR: "Doctor",
  NURSE: "Nurse",
  RECEPTIONIST: "Receptionist",
  PHARMACIST: "Pharmacist",
  LAB_TECHNICIAN: "Lab Technician",
  ACCOUNTANT: "Accountant",
};

const ALL = ROLES;
const ADMINS = ["SUPER_ADMIN", "ORG_ADMIN"] as const satisfies readonly Role[];
const CLINICAL = ["SUPER_ADMIN", "ORG_ADMIN", "DOCTOR", "NURSE"] as const satisfies readonly Role[];
const FRONT_DESK = [
  "SUPER_ADMIN",
  "ORG_ADMIN",
  "DOCTOR",
  "NURSE",
  "RECEPTIONIST",
] as const satisfies readonly Role[];

export const PERMISSIONS = {
  "dashboard:view": ALL,
  "patients:read": FRONT_DESK,
  "patients:write": FRONT_DESK,
  "emr:read": CLINICAL,
  "emr:write": CLINICAL,
  "prescriptions:write": ["SUPER_ADMIN", "ORG_ADMIN", "DOCTOR"],
  "appointments:read": FRONT_DESK,
  "appointments:write": ["SUPER_ADMIN", "ORG_ADMIN", "DOCTOR", "RECEPTIONIST"],
  "appointments:status": FRONT_DESK,
  "billing:read": ["SUPER_ADMIN", "ORG_ADMIN", "ACCOUNTANT", "RECEPTIONIST"],
  "billing:write": ["SUPER_ADMIN", "ORG_ADMIN", "ACCOUNTANT"],
  "billing:pay": ["SUPER_ADMIN", "ORG_ADMIN", "ACCOUNTANT", "RECEPTIONIST"],
  "pharmacy:read": ["SUPER_ADMIN", "ORG_ADMIN", "PHARMACIST", "DOCTOR"],
  "pharmacy:write": ["SUPER_ADMIN", "ORG_ADMIN", "PHARMACIST"],
  "lab:read": ["SUPER_ADMIN", "ORG_ADMIN", "LAB_TECHNICIAN", "DOCTOR", "NURSE"],
  "lab:order": ["SUPER_ADMIN", "ORG_ADMIN", "DOCTOR"],
  "lab:result": ["SUPER_ADMIN", "ORG_ADMIN", "LAB_TECHNICIAN"],
  "staff:read": ALL,
  "staff:write": ADMINS,
  "audit:read": ADMINS,
  "users:manage": ADMINS,
  "org:manage": ADMINS,
  "platform:orgs": ["SUPER_ADMIN"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof PERMISSIONS;

export function can(role: Role | undefined, permission: Permission): boolean {
  if (!role) return false;
  return (PERMISSIONS[permission] as readonly Role[]).includes(role);
}

export function canAny(role: Role | undefined, permissions: readonly Permission[]): boolean {
  return permissions.some((permission) => can(role, permission));
}

export function assignableRoles(role: Role): Role[] {
  if (role === "SUPER_ADMIN") return [...ROLES];
  if (role === "ORG_ADMIN") return ROLES.filter((item) => item !== "SUPER_ADMIN");
  return [];
}
