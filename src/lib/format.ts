import { format, parseISO } from "date-fns";

function asDate(value: Date | string) {
  const date = typeof value === "string" ? parseISO(value) : value;
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: Date | string) {
  const date = asDate(value);
  return date ? format(date, "MMM d, yyyy") : "—";
}

export function formatDateTime(value: Date | string) {
  const date = asDate(value);
  return date ? format(date, "MMM d, yyyy · h:mm a") : "—";
}

export function formatTime(value: Date | string) {
  const date = asDate(value);
  return date ? format(date, "h:mm a") : "—";
}

export function formatMoney(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function dollarsToCents(value: number) {
  return Math.round(value * 100);
}

export function ageFromDob(dob: string) {
  const [year, month, day] = dob.split("-").map(Number);
  if (!year || !month || !day) return null;
  const today = new Date();
  let age = today.getFullYear() - year;
  const monthDelta = today.getMonth() + 1 - month;
  if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < day)) age -= 1;
  return age;
}

export function titleCaseStatus(status: string) {
  return status.replaceAll("_", " ");
}
