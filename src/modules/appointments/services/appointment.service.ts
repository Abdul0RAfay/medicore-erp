import "server-only";

import { addDays, format, parseISO, startOfWeek } from "date-fns";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { formatDateTime, formatTime } from "@/lib/format";
import { orgId, toObjectId } from "@/lib/ids";
import { recordAudit } from "@/modules/audit/services/audit.service";
import { Appointment, Availability } from "@/modules/appointments/models/appointment.model";
import type { AppointmentInput, AvailabilityInput } from "@/modules/appointments/schemas/appointment.schema";
import { APPOINTMENT_STATUSES } from "@/modules/appointments/schemas/appointment.schema";
import { Patient } from "@/modules/patients/models/patient.model";
import { User } from "@/modules/organizations/models/user.model";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function parseInstant(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw new AppError("Enter a valid date and time.", "VALIDATION");
  return date;
}

export function weekDays(week?: string) {
  const base = week && /^\d{4}-\d{2}-\d{2}$/.test(week) ? parseISO(week) : new Date();
  const start = startOfWeek(base, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);
    return {
      key: format(date, "yyyy-MM-dd"),
      label: format(date, "EEE d"),
      date,
    };
  });
}

export async function listAppointments(
  actor: Actor,
  query: { week?: string; doctorId?: string; status?: string },
) {
  assertCan(actor, "appointments:read");
  await connectDB();
  const days = weekDays(query.week);
  const rangeStart = days[0]?.date ?? new Date();
  const rangeEnd = addDays(days[6]?.date ?? rangeStart, 1);
  const filter: Record<string, unknown> = {
    organizationId: orgId(actor.organizationId),
    start: { $gte: rangeStart, $lt: rangeEnd },
  };
  if (actor.role === "DOCTOR") filter.doctorId = toObjectId(actor.userId, "User");
  else if (query.doctorId) filter.doctorId = toObjectId(query.doctorId, "Doctor");
  if (query.status && (APPOINTMENT_STATUSES as readonly string[]).includes(query.status)) {
    filter.status = query.status;
  }

  const appointments = await Appointment.find(filter).sort({ start: 1 }).lean();
  const patientIds = [...new Set(appointments.map((item) => String(item.patientId)))];
  const doctorIds = [...new Set(appointments.map((item) => String(item.doctorId)))];
  const [patients, doctors] = await Promise.all([
    Patient.find({ organizationId: orgId(actor.organizationId), _id: { $in: patientIds } })
      .select("firstName lastName mrn")
      .lean(),
    User.find({ organizationId: orgId(actor.organizationId), _id: { $in: doctorIds } })
      .select("name")
      .lean(),
  ]);
  const patientMap = new Map(patients.map((patient) => [String(patient._id), patient]));
  const doctorMap = new Map(doctors.map((doctor) => [String(doctor._id), doctor.name]));

  const rows = appointments.map((item) => {
    const patient = patientMap.get(String(item.patientId));
    return {
      id: String(item._id),
      day: format(item.start, "yyyy-MM-dd"),
      time: `${formatTime(item.start)} – ${formatTime(item.end)}`,
      when: formatDateTime(item.start),
      patient: patient ? `${patient.firstName} ${patient.lastName}` : "Unknown patient",
      mrn: patient?.mrn ?? "",
      patientId: String(item.patientId),
      doctor: doctorMap.get(String(item.doctorId)) ?? "Doctor",
      doctorId: String(item.doctorId),
      type: item.type ?? "consultation",
      status: item.status ?? "scheduled",
      reason: item.reason,
    };
  });

  return { days: days.map(({ key, label }) => ({ key, label })), rows };
}

export async function createAppointment(actor: Actor, input: AppointmentInput) {
  assertCan(actor, "appointments:write");
  await connectDB();
  const start = parseInstant(input.start);
  const end = parseInstant(input.end);
  const organizationId = orgId(actor.organizationId);
  const patient = await Patient.findOne({ _id: input.patientId, organizationId }).lean();
  if (!patient) throw new AppError("Patient was not found.", "NOT_FOUND");
  const doctor = await User.findOne({
    _id: input.doctorId,
    organizationId,
    role: "DOCTOR",
    status: "active",
  }).lean();
  if (!doctor) throw new AppError("Doctor was not found.", "NOT_FOUND");

  const availability = await Availability.find({ organizationId, doctorId: doctor._id }).lean();
  if (availability.length) {
    const slot = availability.find((item) => item.dayOfWeek === start.getDay());
    const clock = format(start, "HH:mm");
    const endClock = format(end, "HH:mm");
    if (!slot || clock < slot.startTime || endClock > slot.endTime) {
      throw new AppError(
        `${doctor.name} is not scheduled for that window. Check weekly availability.`,
        "CONFLICT",
      );
    }
  }

  const overlap = await Appointment.findOne({
    organizationId,
    doctorId: doctor._id,
    status: { $nin: ["cancelled", "no_show"] },
    start: { $lt: end },
    end: { $gt: start },
  }).lean();
  if (overlap) {
    throw new AppError("That doctor already has an appointment in this window.", "CONFLICT");
  }

  const appointment = await Appointment.create({
    organizationId,
    patientId: patient._id,
    doctorId: doctor._id,
    start,
    end,
    type: input.type,
    reason: input.reason,
    notes: input.notes,
    status: "scheduled",
  });

  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "appointment.created",
    entity: "Appointment",
    entityId: String(appointment._id),
    summary: `Booked ${patient.firstName} ${patient.lastName} with ${doctor.name}`,
  });
  return { id: String(appointment._id) };
}

export async function updateAppointmentStatus(
  actor: Actor,
  id: string,
  status: (typeof APPOINTMENT_STATUSES)[number],
) {
  assertCan(actor, "appointments:status");
  await connectDB();
  const appointment = await Appointment.findOneAndUpdate(
    { _id: toObjectId(id, "Appointment"), organizationId: orgId(actor.organizationId) },
    { status },
    { new: true },
  );
  if (!appointment) throw new AppError("Appointment was not found.", "NOT_FOUND");
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "appointment.status",
    entity: "Appointment",
    entityId: String(appointment._id),
    summary: `Marked an appointment ${status.replaceAll("_", " ")}`,
  });
}

export async function listAvailability(actor: Actor, doctorId?: string) {
  assertCan(actor, "appointments:read");
  await connectDB();
  const filter: Record<string, unknown> = { organizationId: orgId(actor.organizationId) };
  if (doctorId) filter.doctorId = toObjectId(doctorId, "Doctor");
  const slots = await Availability.find(filter).sort({ dayOfWeek: 1 }).lean();
  const doctors = await User.find({
    organizationId: orgId(actor.organizationId),
    _id: { $in: [...new Set(slots.map((slot) => String(slot.doctorId)))] },
  })
    .select("name")
    .lean();
  const names = new Map(doctors.map((doctor) => [String(doctor._id), doctor.name]));
  return slots.map((slot) => ({
    id: String(slot._id),
    doctorId: String(slot.doctorId),
    doctor: names.get(String(slot.doctorId)) ?? "Doctor",
    day: DAY_NAMES[slot.dayOfWeek] ?? "Day",
    dayOfWeek: slot.dayOfWeek,
    startTime: slot.startTime,
    endTime: slot.endTime,
  }));
}

export async function saveAvailability(actor: Actor, input: AvailabilityInput) {
  assertCan(actor, "appointments:write");
  const managing =
    actor.role === "SUPER_ADMIN" ||
    actor.role === "ORG_ADMIN" ||
    (actor.role === "DOCTOR" && input.doctorId === actor.userId);
  if (!managing) {
    throw new AppError("Only the doctor or an administrator can edit availability.", "FORBIDDEN");
  }
  await connectDB();
  const doctor = await User.findOne({
    _id: input.doctorId,
    organizationId: orgId(actor.organizationId),
    role: "DOCTOR",
  }).lean();
  if (!doctor) throw new AppError("Doctor was not found.", "NOT_FOUND");

  await Availability.deleteMany({
    organizationId: orgId(actor.organizationId),
    doctorId: doctor._id,
  });
  if (input.slots.length) {
    await Availability.insertMany(
      input.slots.map((slot) => ({
        organizationId: orgId(actor.organizationId),
        doctorId: doctor._id,
        dayOfWeek: slot.dayOfWeek,
        startTime: slot.startTime,
        endTime: slot.endTime,
      })),
    );
  }
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "appointment.availability",
    entity: "Availability",
    entityId: String(doctor._id),
    summary: `Updated weekly availability for ${doctor.name}`,
  });
}
