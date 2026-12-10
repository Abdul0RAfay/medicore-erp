import "server-only";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { ageFromDob, formatDateTime } from "@/lib/format";
import { orgId, toObjectId } from "@/lib/ids";
import { nextSequence } from "@/lib/sequence";
import { escapeRegex } from "@/lib/text";
import { recordAudit } from "@/modules/audit/services/audit.service";
import {
  Allergy,
  MedicalHistory,
  Prescription,
  VisitNote,
  Vital,
} from "@/modules/patients/models/emr.model";
import { Patient, type PatientDoc } from "@/modules/patients/models/patient.model";
import type {
  AllergyInput,
  HistoryInput,
  NoteInput,
  PatientInput,
  PrescriptionInput,
  VitalInput,
} from "@/modules/patients/schemas/patient.schema";
import { Medicine } from "@/modules/pharmacy/models/pharmacy.model";
import { User } from "@/modules/organizations/models/user.model";

function patientDto(doc: PatientDoc) {
  return {
    id: String(doc._id),
    mrn: doc.mrn,
    firstName: doc.firstName,
    lastName: doc.lastName,
    fullName: `${doc.firstName} ${doc.lastName}`,
    dateOfBirth: doc.dateOfBirth,
    age: ageFromDob(doc.dateOfBirth),
    gender: doc.gender ?? "unknown",
    phone: doc.phone ?? "",
    email: doc.email ?? "",
    address: doc.address ?? "",
    city: doc.city ?? "",
    bloodGroup: doc.bloodGroup ?? "unknown",
    emergencyContactName: doc.emergencyContactName ?? "",
    emergencyContactPhone: doc.emergencyContactPhone ?? "",
    insuranceProvider: doc.insuranceProvider ?? "",
    insurancePolicyNumber: doc.insurancePolicyNumber ?? "",
    status: doc.status ?? "active",
    notes: doc.notes ?? "",
  };
}

async function nameMap(organizationId: string, ids: string[]) {
  const unique = [...new Set(ids.filter(Boolean))];
  if (!unique.length) return new Map<string, string>();
  const users = await User.find({
    organizationId: orgId(organizationId),
    _id: { $in: unique },
  })
    .select("name")
    .lean();
  return new Map(users.map((user) => [String(user._id), user.name]));
}

async function requirePatient(actor: Actor, patientId: string) {
  const patient = await Patient.findOne({
    _id: toObjectId(patientId, "Patient"),
    organizationId: orgId(actor.organizationId),
  }).lean();
  if (!patient) throw new AppError("Patient was not found.", "NOT_FOUND");
  return patient;
}

export async function listPatients(actor: Actor, query: { q?: string }) {
  assertCan(actor, "patients:read");
  await connectDB();
  const filter: Record<string, unknown> = { organizationId: orgId(actor.organizationId) };
  if (query.q) {
    const pattern = escapeRegex(query.q);
    filter.$or = [
      { firstName: { $regex: pattern, $options: "i" } },
      { lastName: { $regex: pattern, $options: "i" } },
      { mrn: { $regex: pattern, $options: "i" } },
      { phone: { $regex: pattern, $options: "i" } },
    ];
  }
  const patients = await Patient.find(filter).sort({ lastName: 1, firstName: 1 }).limit(200).lean();
  return patients.map((patient) => patientDto(patient));
}

export async function listPatientOptions(actor: Actor) {
  await connectDB();
  const patients = await Patient.find({
    organizationId: orgId(actor.organizationId),
    status: "active",
  })
    .sort({ lastName: 1 })
    .select("firstName lastName mrn")
    .limit(300)
    .lean();
  return patients.map((patient) => ({
    id: String(patient._id),
    label: `${patient.lastName}, ${patient.firstName} · ${patient.mrn}`,
  }));
}

export async function getPatientChart(actor: Actor, patientId: string) {
  assertCan(actor, "patients:read");
  await connectDB();
  const patient = await requirePatient(actor, patientId);
  const organizationId = orgId(actor.organizationId);
  const scope = { organizationId, patientId: patient._id };
  const canReadEmr = actor.role === "SUPER_ADMIN" || actor.role === "ORG_ADMIN" || actor.role === "DOCTOR" || actor.role === "NURSE";

  const [allergies, history, vitals, notes, prescriptions] = canReadEmr
    ? await Promise.all([
        Allergy.find(scope).sort({ createdAt: -1 }).lean(),
        MedicalHistory.find(scope).sort({ createdAt: -1 }).lean(),
        Vital.find(scope).sort({ createdAt: -1 }).limit(20).lean(),
        VisitNote.find(scope).sort({ createdAt: -1 }).lean(),
        Prescription.find(scope).sort({ createdAt: -1 }).lean(),
      ])
    : [[], [], [], [], []];

  const names = await nameMap(actor.organizationId, [
    ...vitals.map((item) => String(item.recordedBy)),
    ...notes.map((item) => String(item.doctorId)),
    ...prescriptions.map((item) => String(item.doctorId)),
  ]);

  return {
    patient: patientDto(patient),
    canReadEmr,
    allergies: allergies.map((item) => ({
      id: String(item._id),
      substance: item.substance,
      severity: item.severity,
      reaction: item.reaction ?? "",
    })),
    history: history.map((item) => ({
      id: String(item._id),
      condition: item.condition,
      status: item.status ?? "active",
      diagnosedOn: item.diagnosedOn ?? "",
      notes: item.notes ?? "",
    })),
    vitals: vitals.map((item) => ({
      id: String(item._id),
      recordedBy: names.get(String(item.recordedBy)) ?? "Staff",
      when: formatDateTime(item.createdAt),
      systolic: item.systolic ?? null,
      diastolic: item.diastolic ?? null,
      heartRate: item.heartRate ?? null,
      temperatureC: item.temperatureC ?? null,
      respiratoryRate: item.respiratoryRate ?? null,
      spo2: item.spo2 ?? null,
      weightKg: item.weightKg ?? null,
      heightCm: item.heightCm ?? null,
    })),
    notes: notes.map((item) => ({
      id: String(item._id),
      doctor: names.get(String(item.doctorId)) ?? "Clinician",
      when: formatDateTime(item.createdAt ?? new Date()),
      subjective: item.subjective ?? "",
      objective: item.objective ?? "",
      assessment: item.assessment ?? "",
      plan: item.plan ?? "",
    })),
    prescriptions: prescriptions.map((item) => ({
      id: String(item._id),
      doctor: names.get(String(item.doctorId)) ?? "Clinician",
      status: item.status ?? "active",
      when: formatDateTime(item.createdAt ?? new Date()),
      notes: item.notes ?? "",
      items: (item.items ?? []).map((line) => ({
        medicineName: line.medicineName,
        dosage: line.dosage,
        frequency: line.frequency,
        duration: line.duration,
        quantity: line.quantity,
        instructions: line.instructions ?? "",
      })),
    })),
  };
}

export async function createPatient(actor: Actor, input: PatientInput) {
  assertCan(actor, "patients:write");
  await connectDB();
  const mrn = await nextSequence(actor.organizationId, "patient", "MRN");
  const patient = await Patient.create({
    ...input,
    email: input.email.toLowerCase(),
    organizationId: orgId(actor.organizationId),
    mrn,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "patient.created",
    entity: "Patient",
    entityId: String(patient._id),
    summary: `Registered ${patient.firstName} ${patient.lastName} (${mrn})`,
  });
  return { id: String(patient._id) };
}

export async function updatePatient(actor: Actor, patientId: string, input: PatientInput) {
  assertCan(actor, "patients:write");
  await connectDB();
  const patient = await Patient.findOneAndUpdate(
    { _id: toObjectId(patientId, "Patient"), organizationId: orgId(actor.organizationId) },
    { ...input, email: input.email.toLowerCase() },
    { new: true },
  );
  if (!patient) throw new AppError("Patient was not found.", "NOT_FOUND");
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "patient.updated",
    entity: "Patient",
    entityId: String(patient._id),
    summary: `Updated demographics for ${patient.firstName} ${patient.lastName}`,
  });
  return { id: String(patient._id) };
}

export async function addAllergy(actor: Actor, input: AllergyInput) {
  assertCan(actor, "emr:write");
  await connectDB();
  const patient = await requirePatient(actor, input.patientId);
  const allergy = await Allergy.create({
    organizationId: orgId(actor.organizationId),
    patientId: patient._id,
    substance: input.substance,
    severity: input.severity,
    reaction: input.reaction,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "emr.allergy_added",
    entity: "Allergy",
    entityId: String(allergy._id),
    summary: `Recorded ${input.substance} allergy for ${patient.firstName} ${patient.lastName}`,
  });
}

export async function addHistory(actor: Actor, input: HistoryInput) {
  assertCan(actor, "emr:write");
  await connectDB();
  const patient = await requirePatient(actor, input.patientId);
  await MedicalHistory.create({
    organizationId: orgId(actor.organizationId),
    patientId: patient._id,
    condition: input.condition,
    status: input.status,
    diagnosedOn: input.diagnosedOn,
    notes: input.notes,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "emr.history_added",
    entity: "MedicalHistory",
    entityId: String(patient._id),
    summary: `Added history “${input.condition}” for ${patient.firstName} ${patient.lastName}`,
  });
}

export async function addVital(actor: Actor, input: VitalInput) {
  assertCan(actor, "emr:write");
  await connectDB();
  const patient = await requirePatient(actor, input.patientId);
  const hasValue = [
    input.systolic,
    input.diastolic,
    input.heartRate,
    input.temperatureC,
    input.respiratoryRate,
    input.spo2,
    input.weightKg,
    input.heightCm,
  ].some((value) => value !== undefined);
  if (!hasValue) throw new AppError("Enter at least one vital sign.", "VALIDATION");

  await Vital.create({
    organizationId: orgId(actor.organizationId),
    patientId: patient._id,
    recordedBy: toObjectId(actor.userId, "User"),
    systolic: input.systolic,
    diastolic: input.diastolic,
    heartRate: input.heartRate,
    temperatureC: input.temperatureC,
    respiratoryRate: input.respiratoryRate,
    spo2: input.spo2,
    weightKg: input.weightKg,
    heightCm: input.heightCm,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "emr.vital_recorded",
    entity: "Vital",
    entityId: String(patient._id),
    summary: `Recorded vitals for ${patient.firstName} ${patient.lastName}`,
  });
}

export async function addNote(actor: Actor, input: NoteInput) {
  assertCan(actor, "emr:write");
  await connectDB();
  const patient = await requirePatient(actor, input.patientId);
  await VisitNote.create({
    organizationId: orgId(actor.organizationId),
    patientId: patient._id,
    doctorId: toObjectId(actor.userId, "User"),
    subjective: input.subjective,
    objective: input.objective,
    assessment: input.assessment,
    plan: input.plan,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "emr.note_added",
    entity: "VisitNote",
    entityId: String(patient._id),
    summary: `Added a visit note for ${patient.firstName} ${patient.lastName}`,
  });
}

export async function addPrescription(actor: Actor, input: PrescriptionInput) {
  assertCan(actor, "prescriptions:write");
  await connectDB();
  const patient = await requirePatient(actor, input.patientId);
  const medicineIds = input.items.map((item) => item.medicineId);
  const medicines = await Medicine.find({
    organizationId: orgId(actor.organizationId),
    _id: { $in: medicineIds },
  }).lean();
  const byId = new Map(medicines.map((medicine) => [String(medicine._id), medicine]));
  const items = input.items.map((item) => {
    const medicine = byId.get(item.medicineId);
    if (!medicine) throw new AppError("One of the selected medicines is not in inventory.", "NOT_FOUND");
    return {
      medicineId: medicine._id,
      medicineName: medicine.name,
      dosage: item.dosage,
      frequency: item.frequency,
      duration: item.duration,
      quantity: item.quantity,
      instructions: item.instructions,
    };
  });

  const prescription = await Prescription.create({
    organizationId: orgId(actor.organizationId),
    patientId: patient._id,
    doctorId: toObjectId(actor.userId, "User"),
    items,
    notes: input.notes,
    status: "active",
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "emr.prescription_created",
    entity: "Prescription",
    entityId: String(prescription._id),
    summary: `Prescribed ${items.length} item(s) for ${patient.firstName} ${patient.lastName}`,
  });
}
