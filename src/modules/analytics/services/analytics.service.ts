import "server-only";

import { addDays, format, startOfMonth, subMonths } from "date-fns";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { formatMoney, formatTime } from "@/lib/format";
import { orgId, toObjectId } from "@/lib/ids";
import { Appointment } from "@/modules/appointments/models/appointment.model";
import { Invoice, Payment } from "@/modules/billing/models/billing.model";
import { LabOrder } from "@/modules/laboratory/models/laboratory.model";
import { Medicine } from "@/modules/pharmacy/models/pharmacy.model";
import { Prescription } from "@/modules/patients/models/emr.model";
import { Patient } from "@/modules/patients/models/patient.model";
import { User } from "@/modules/organizations/models/user.model";

export async function getDashboard(actor: Actor) {
  assertCan(actor, "dashboard:view");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const now = new Date();
  const startToday = new Date(now);
  startToday.setHours(0, 0, 0, 0);
  const endToday = new Date(now);
  endToday.setHours(23, 59, 59, 999);
  const monthStart = startOfMonth(now);
  const chartStart = startOfMonth(subMonths(now, 5));

  const doctorFilter =
    actor.role === "DOCTOR" ? { doctorId: toObjectId(actor.userId, "User") } : {};

  const [
    patientCount,
    appointmentsToday,
    schedule,
    lowStock,
    pendingLabs,
    pendingRx,
    openInvoices,
    monthPayments,
    recentPayments,
    recentInvoices,
    weekAppointments,
  ] = await Promise.all([
    Patient.countDocuments({ organizationId, status: "active" }),
    Appointment.countDocuments({
      organizationId,
      ...doctorFilter,
      start: { $gte: startToday, $lte: endToday },
      status: { $nin: ["cancelled"] },
    }),
    Appointment.find({
      organizationId,
      ...doctorFilter,
      start: { $gte: startToday, $lte: endToday },
    })
      .sort({ start: 1 })
      .limit(8)
      .lean(),
    Medicine.find({ organizationId }).lean(),
    LabOrder.countDocuments({
      organizationId,
      status: { $in: ["ordered", "collected", "in_progress"] },
    }),
    Prescription.countDocuments({ organizationId, status: "active" }),
    Invoice.find({
      organizationId,
      status: { $in: ["issued", "partial"] },
    }).lean(),
    Payment.aggregate<{ _id: null; total: number }>([
      { $match: { organizationId, createdAt: { $gte: monthStart } } },
      { $group: { _id: null, total: { $sum: "$amountCents" } } },
    ]),
    Payment.find({ organizationId, createdAt: { $gte: chartStart } }).lean(),
    Invoice.find({ organizationId, createdAt: { $gte: chartStart }, status: { $ne: "void" } }).lean(),
    Appointment.find({
      organizationId,
      ...doctorFilter,
      start: { $gte: startToday, $lt: addDays(startToday, 7) },
      status: { $nin: ["cancelled"] },
    }).lean(),
  ]);

  const patientIds = schedule.map((item) => String(item.patientId));
  const doctorIds = schedule.map((item) => String(item.doctorId));
  const [patients, doctors] = await Promise.all([
    Patient.find({ organizationId, _id: { $in: patientIds } }).select("firstName lastName").lean(),
    User.find({ organizationId, _id: { $in: doctorIds } }).select("name").lean(),
  ]);
  const patientMap = new Map(patients.map((item) => [String(item._id), `${item.firstName} ${item.lastName}`]));
  const doctorMap = new Map(doctors.map((item) => [String(item._id), item.name]));

  const low = lowStock.filter((item) => (item.quantityOnHand ?? 0) <= (item.reorderLevel ?? 0));
  const outstanding = openInvoices.reduce(
    (sum, invoice) => sum + (invoice.totalCents - (invoice.paidCents ?? 0)),
    0,
  );
  const collected = monthPayments[0]?.total ?? 0;

  const revenue = Array.from({ length: 6 }, (_, index) => {
    const month = startOfMonth(subMonths(now, 5 - index));
    const key = format(month, "yyyy-MM");
    const label = format(month, "MMM");
    const billed = recentInvoices
      .filter((invoice) => format(invoice.createdAt ?? month, "yyyy-MM") === key)
      .reduce((sum, invoice) => sum + invoice.totalCents, 0);
    const paid = recentPayments
      .filter((payment) => format(payment.createdAt, "yyyy-MM") === key)
      .reduce((sum, payment) => sum + payment.amountCents, 0);
    return { month: label, billed: Math.round(billed / 100), collected: Math.round(paid / 100) };
  });

  const volume = Array.from({ length: 7 }, (_, index) => {
    const day = addDays(startToday, index);
    const key = format(day, "yyyy-MM-dd");
    return {
      day: format(day, "EEE"),
      appointments: weekAppointments.filter((item) => format(item.start, "yyyy-MM-dd") === key).length,
    };
  });

  return {
    kpis: {
      patients: patientCount,
      appointmentsToday,
      collected: formatMoney(collected),
      outstanding: formatMoney(outstanding),
      lowStock: low.length,
      pendingLabs,
      pendingRx,
    },
    schedule: schedule.map((item) => ({
      id: String(item._id),
      time: formatTime(item.start),
      patient: patientMap.get(String(item.patientId)) ?? "Patient",
      doctor: doctorMap.get(String(item.doctorId)) ?? "Doctor",
      status: item.status ?? "scheduled",
      reason: item.reason,
    })),
    revenue,
    volume,
    stock: low.slice(0, 6).map((item) => ({
      name: item.name,
      onHand: item.quantityOnHand ?? 0,
      reorder: item.reorderLevel ?? 0,
    })),
  };
}
