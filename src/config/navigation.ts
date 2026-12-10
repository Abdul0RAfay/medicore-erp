import type { Permission } from "@/config/rbac";

export type NavIcon =
  | "LayoutDashboard"
  | "Users"
  | "CalendarDays"
  | "FlaskConical"
  | "Pill"
  | "Receipt"
  | "IdCard"
  | "ScrollText"
  | "Building2"
  | "Shield"
  | "Landmark";

export type NavItem = {
  href: string;
  label: string;
  icon: NavIcon;
  permission: Permission;
  exact?: boolean;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    title: "Overview",
    items: [
      {
        href: "/dashboard",
        label: "Dashboard",
        icon: "LayoutDashboard",
        permission: "dashboard:view",
        exact: true,
      },
    ],
  },
  {
    title: "Clinical",
    items: [
      { href: "/patients", label: "Patients", icon: "Users", permission: "patients:read" },
      {
        href: "/appointments",
        label: "Appointments",
        icon: "CalendarDays",
        permission: "appointments:read",
      },
      {
        href: "/laboratory",
        label: "Laboratory",
        icon: "FlaskConical",
        permission: "lab:read",
      },
    ],
  },
  {
    title: "Operations",
    items: [
      { href: "/pharmacy", label: "Pharmacy", icon: "Pill", permission: "pharmacy:read" },
      { href: "/billing", label: "Billing", icon: "Receipt", permission: "billing:read" },
      { href: "/staff", label: "Staff & roster", icon: "IdCard", permission: "staff:read" },
    ],
  },
  {
    title: "Administration",
    items: [
      { href: "/audit", label: "Audit log", icon: "ScrollText", permission: "audit:read" },
      {
        href: "/settings",
        label: "Organization",
        icon: "Building2",
        permission: "org:manage",
        exact: true,
      },
      {
        href: "/settings/users",
        label: "Users & roles",
        icon: "Shield",
        permission: "users:manage",
      },
      {
        href: "/settings/organizations",
        label: "All tenants",
        icon: "Landmark",
        permission: "platform:orgs",
      },
    ],
  },
];

export const ROUTE_GUARDS: { prefix: string; permission: Permission; exact?: boolean }[] = [
  { prefix: "/dashboard", permission: "dashboard:view", exact: true },
  { prefix: "/patients", permission: "patients:read" },
  { prefix: "/appointments", permission: "appointments:read" },
  { prefix: "/laboratory", permission: "lab:read" },
  { prefix: "/pharmacy", permission: "pharmacy:read" },
  { prefix: "/billing", permission: "billing:read" },
  { prefix: "/staff", permission: "staff:read" },
  { prefix: "/audit", permission: "audit:read" },
  { prefix: "/settings/users", permission: "users:manage" },
  { prefix: "/settings/organizations", permission: "platform:orgs" },
  { prefix: "/settings", permission: "org:manage", exact: true },
];
