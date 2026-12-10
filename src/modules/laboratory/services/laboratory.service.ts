import "server-only";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { dollarsToCents, formatDateTime, formatMoney } from "@/lib/format";
import { orgId, toObjectId } from "@/lib/ids";
import { nextSequence } from "@/lib/sequence";
import { recordAudit } from "@/modules/audit/services/audit.service";
import { LabOrder, LabTest } from "@/modules/laboratory/models/laboratory.model";
import type { LabOrderInput, LabResultInput, LabTestInput } from "@/modules/laboratory/schemas/laboratory.schema";
import { Patient } from "@/modules/patients/models/patient.model";
import { User } from "@/modules/organizations/models/user.model";

export async function listLaboratory(actor: Actor) {
  assertCan(actor, "lab:read");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const [tests, orders] = await Promise.all([
    LabTest.find({ organizationId, active: true }).sort({ name: 1 }).lean(),
    LabOrder.find({ organizationId }).sort({ createdAt: -1 }).limit(100).lean(),
  ]);
  const patients = await Patient.find({
    organizationId,
    _id: { $in: orders.map((order) => String(order.patientId)) },
  })
    .select("firstName lastName mrn")
    .lean();
  const patientMap = new Map(
    patients.map((patient) => [
      String(patient._id),
      `${patient.lastName}, ${patient.firstName}`,
    ]),
  );

  return {
    tests: tests.map((test) => ({
      id: String(test._id),
      code: test.code,
      name: test.name,
      category: test.category ?? "General",
      specimen: test.specimen ?? "",
      price: formatMoney(test.priceCents ?? 0),
      turnaround: `${test.turnaroundHours ?? 24}h`,
    })),
    orders: orders.map((order) => ({
      id: String(order._id),
      number: order.orderNumber,
      patient: patientMap.get(String(order.patientId)) ?? "Patient",
      priority: order.priority ?? "routine",
      status: order.status ?? "ordered",
      tests: (order.tests ?? []).map((test) => test.code).join(", "),
      when: formatDateTime(order.createdAt ?? new Date()),
    })),
  };
}

export async function getLabOrder(actor: Actor, id: string) {
  assertCan(actor, "lab:read");
  await connectDB();
  const order = await LabOrder.findOne({
    _id: toObjectId(id, "Lab order"),
    organizationId: orgId(actor.organizationId),
  }).lean();
  if (!order) throw new AppError("Lab order was not found.", "NOT_FOUND");
  const [patient, doctor] = await Promise.all([
    Patient.findOne({ _id: order.patientId, organizationId: orgId(actor.organizationId) })
      .select("firstName lastName mrn")
      .lean(),
    User.findOne({ _id: order.orderedBy, organizationId: orgId(actor.organizationId) })
      .select("name")
      .lean(),
  ]);
  return {
    id: String(order._id),
    number: order.orderNumber,
    patient: patient ? `${patient.firstName} ${patient.lastName}` : "Patient",
    mrn: patient?.mrn ?? "",
    doctor: doctor?.name ?? "Clinician",
    priority: order.priority ?? "routine",
    status: order.status ?? "ordered",
    clinicalNotes: order.clinicalNotes ?? "",
    when: formatDateTime(order.createdAt ?? new Date()),
    tests: (order.tests ?? []).map((test) => ({
      code: test.code,
      name: test.name,
      unit: test.unit ?? "",
      referenceRange: test.referenceRange ?? "",
      status: test.status ?? "pending",
      result: test.result ?? "",
      notes: test.notes ?? "",
    })),
  };
}

export async function createLabTest(actor: Actor, input: LabTestInput) {
  assertCan(actor, "lab:result");
  await connectDB();
  const code = input.code.toUpperCase();
  const existing = await LabTest.findOne({
    organizationId: orgId(actor.organizationId),
    code,
  }).lean();
  if (existing) throw new AppError("That test code already exists.", "CONFLICT");
  const test = await LabTest.create({
    organizationId: orgId(actor.organizationId),
    code,
    name: input.name,
    category: input.category,
    specimen: input.specimen,
    unit: input.unit,
    referenceRange: input.referenceRange,
    priceCents: dollarsToCents(input.price),
    turnaroundHours: input.turnaroundHours,
    active: true,
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "lab.test_created",
    entity: "LabTest",
    entityId: String(test._id),
    summary: `Added lab test ${code}`,
  });
}

export async function createLabOrder(actor: Actor, input: LabOrderInput) {
  assertCan(actor, "lab:order");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const patient = await Patient.findOne({ _id: input.patientId, organizationId }).lean();
  if (!patient) throw new AppError("Patient was not found.", "NOT_FOUND");
  const tests = await LabTest.find({
    organizationId,
    _id: { $in: input.testIds },
    active: true,
  }).lean();
  if (tests.length !== input.testIds.length) {
    throw new AppError("One of the selected tests is unavailable.", "NOT_FOUND");
  }
  const orderNumber = await nextSequence(actor.organizationId, "labOrder", "LAB");
  const order = await LabOrder.create({
    organizationId,
    orderNumber,
    patientId: patient._id,
    orderedBy: toObjectId(actor.userId, "User"),
    priority: input.priority,
    clinicalNotes: input.clinicalNotes,
    status: "ordered",
    tests: tests.map((test) => ({
      testId: test._id,
      code: test.code,
      name: test.name,
      unit: test.unit ?? "",
      referenceRange: test.referenceRange ?? "",
      status: "pending",
      result: "",
      notes: "",
    })),
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "lab.order_created",
    entity: "LabOrder",
    entityId: String(order._id),
    summary: `Ordered ${orderNumber} for ${patient.firstName} ${patient.lastName}`,
  });
  return { id: String(order._id) };
}

export async function saveLabResults(actor: Actor, input: LabResultInput) {
  assertCan(actor, "lab:result");
  await connectDB();
  const order = await LabOrder.findOne({
    _id: toObjectId(input.orderId, "Lab order"),
    organizationId: orgId(actor.organizationId),
  });
  if (!order) throw new AppError("Lab order was not found.", "NOT_FOUND");

  const incoming = new Map(input.tests.map((test) => [test.code, test]));
  for (const test of order.tests) {
    const update = incoming.get(test.code);
    if (!update) continue;
    test.result = update.result;
    test.notes = update.notes;
    test.status = update.result.trim().length > 0 ? "resulted" : "pending";
  }
  order.markModified("tests");
  const allResulted = order.tests.every((test) => test.status === "resulted");
  order.status = allResulted ? "resulted" : input.status === "resulted" ? "in_progress" : input.status;
  if (order.status === "resulted") {
    order.resultedAt = new Date();
    order.resultedBy = toObjectId(actor.userId, "User");
  }
  await order.save();
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "lab.result_entered",
    entity: "LabOrder",
    entityId: String(order._id),
    summary: `Updated results on ${order.orderNumber}`,
  });
}
