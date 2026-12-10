import "server-only";

import type { Actor } from "@/lib/actor";
import { assertCan } from "@/lib/actor";
import { connectDB } from "@/lib/db";
import { AppError } from "@/lib/errors";
import { dollarsToCents, formatMoney } from "@/lib/format";
import { orgId, toObjectId } from "@/lib/ids";
import { recordAudit } from "@/modules/audit/services/audit.service";
import { Prescription } from "@/modules/patients/models/emr.model";
import { Patient } from "@/modules/patients/models/patient.model";
import {
  Dispense,
  Medicine,
  StockMovement,
  Supplier,
} from "@/modules/pharmacy/models/pharmacy.model";
import type { MedicineInput, StockInput, SupplierInput } from "@/modules/pharmacy/schemas/pharmacy.schema";

export async function listPharmacy(actor: Actor) {
  assertCan(actor, "pharmacy:read");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const [medicines, suppliers, prescriptions] = await Promise.all([
    Medicine.find({ organizationId }).sort({ name: 1 }).lean(),
    Supplier.find({ organizationId }).sort({ name: 1 }).lean(),
    Prescription.find({ organizationId, status: "active" }).sort({ createdAt: -1 }).limit(50).lean(),
  ]);
  const supplierNames = new Map(suppliers.map((supplier) => [String(supplier._id), supplier.name]));
  const patientIds = prescriptions.map((item) => String(item.patientId));
  const patients = await Patient.find({ organizationId, _id: { $in: patientIds } })
    .select("firstName lastName mrn")
    .lean();
  const patientMap = new Map(
    patients.map((patient) => [String(patient._id), `${patient.firstName} ${patient.lastName}`]),
  );

  return {
    medicines: medicines.map((medicine) => ({
      id: String(medicine._id),
      name: medicine.name,
      genericName: medicine.genericName ?? "",
      sku: medicine.sku,
      category: medicine.category ?? "other",
      unit: medicine.unit ?? "unit",
      onHand: medicine.quantityOnHand ?? 0,
      reorderLevel: medicine.reorderLevel ?? 0,
      low: (medicine.quantityOnHand ?? 0) <= (medicine.reorderLevel ?? 0),
      price: formatMoney(medicine.unitPriceCents ?? 0),
      supplier: medicine.supplierId ? (supplierNames.get(String(medicine.supplierId)) ?? "—") : "—",
    })),
    suppliers: suppliers.map((supplier) => ({
      id: String(supplier._id),
      name: supplier.name,
      contactName: supplier.contactName ?? "",
      phone: supplier.phone ?? "",
      email: supplier.email ?? "",
    })),
    queue: prescriptions.map((prescription) => ({
      id: String(prescription._id),
      patient: patientMap.get(String(prescription.patientId)) ?? "Patient",
      items: (prescription.items ?? []).map((item) => `${item.medicineName} × ${item.quantity}`).join(", "),
    })),
  };
}

export async function listMedicineOptions(actor: Actor) {
  assertCan(actor, "pharmacy:read");
  await connectDB();
  const medicines = await Medicine.find({ organizationId: orgId(actor.organizationId) })
    .sort({ name: 1 })
    .select("name sku")
    .lean();
  return medicines.map((medicine) => ({
    id: String(medicine._id),
    label: `${medicine.name} · ${medicine.sku}`,
  }));
}

export async function createSupplier(actor: Actor, input: SupplierInput) {
  assertCan(actor, "pharmacy:write");
  await connectDB();
  const supplier = await Supplier.create({
    organizationId: orgId(actor.organizationId),
    ...input,
    email: input.email.toLowerCase(),
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "pharmacy.supplier_created",
    entity: "Supplier",
    entityId: String(supplier._id),
    summary: `Added supplier ${supplier.name}`,
  });
}

export async function createMedicine(actor: Actor, input: MedicineInput) {
  assertCan(actor, "pharmacy:write");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const sku = input.sku.toUpperCase();
  const existing = await Medicine.findOne({ organizationId, sku }).lean();
  if (existing) throw new AppError("That SKU is already in the catalog.", "CONFLICT");
  if (input.supplierId) {
    const supplier = await Supplier.findOne({ _id: input.supplierId, organizationId }).lean();
    if (!supplier) throw new AppError("Supplier was not found.", "NOT_FOUND");
  }
  const medicine = await Medicine.create({
    organizationId,
    supplierId: input.supplierId || undefined,
    name: input.name,
    genericName: input.genericName,
    sku,
    category: input.category,
    unit: input.unit,
    reorderLevel: input.reorderLevel,
    quantityOnHand: input.quantityOnHand,
    unitPriceCents: dollarsToCents(input.unitPrice),
  });
  if (input.quantityOnHand > 0) {
    await StockMovement.create({
      organizationId,
      medicineId: medicine._id,
      delta: input.quantityOnHand,
      reason: "Opening stock",
      actorId: toObjectId(actor.userId, "User"),
    });
  }
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "pharmacy.medicine_created",
    entity: "Medicine",
    entityId: String(medicine._id),
    summary: `Added ${medicine.name} (${sku}) to inventory`,
  });
}

export async function adjustStock(actor: Actor, input: StockInput) {
  assertCan(actor, "pharmacy:write");
  if (input.delta === 0) throw new AppError("Enter a non-zero adjustment.", "VALIDATION");
  await connectDB();
  const medicine = await Medicine.findOne({
    _id: toObjectId(input.medicineId, "Medicine"),
    organizationId: orgId(actor.organizationId),
  });
  if (!medicine) throw new AppError("Medicine was not found.", "NOT_FOUND");
  const next = (medicine.quantityOnHand ?? 0) + input.delta;
  if (next < 0) throw new AppError("Stock cannot go below zero.", "CONFLICT");
  medicine.quantityOnHand = next;
  await medicine.save();
  await StockMovement.create({
    organizationId: orgId(actor.organizationId),
    medicineId: medicine._id,
    delta: input.delta,
    reason: input.reason,
    actorId: toObjectId(actor.userId, "User"),
  });
  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "pharmacy.stock_adjusted",
    entity: "Medicine",
    entityId: String(medicine._id),
    summary: `Adjusted ${medicine.name} by ${input.delta}`,
  });
}

export async function dispensePrescription(actor: Actor, prescriptionId: string) {
  assertCan(actor, "pharmacy:write");
  await connectDB();
  const organizationId = orgId(actor.organizationId);
  const prescription = await Prescription.findOne({
    _id: toObjectId(prescriptionId, "Prescription"),
    organizationId,
  });
  if (!prescription) throw new AppError("Prescription was not found.", "NOT_FOUND");
  if (prescription.status !== "active") {
    throw new AppError("This prescription is not waiting to be dispensed.", "CONFLICT");
  }

  const medicineIds = prescription.items.map((item) => item.medicineId);
  const medicines = await Medicine.find({ organizationId, _id: { $in: medicineIds } });
  const byId = new Map(medicines.map((medicine) => [String(medicine._id), medicine]));

  for (const item of prescription.items) {
    const medicine = byId.get(String(item.medicineId));
    if (!medicine) throw new AppError(`${item.medicineName} is no longer in inventory.`, "NOT_FOUND");
    if ((medicine.quantityOnHand ?? 0) < item.quantity) {
      throw new AppError(
        `${medicine.name} has ${medicine.quantityOnHand} ${medicine.unit} on hand, short of ${item.quantity}.`,
        "CONFLICT",
      );
    }
  }

  for (const item of prescription.items) {
    const medicine = byId.get(String(item.medicineId));
    if (!medicine) continue;
    medicine.quantityOnHand = (medicine.quantityOnHand ?? 0) - item.quantity;
    await medicine.save();
    await StockMovement.create({
      organizationId,
      medicineId: medicine._id,
      delta: -item.quantity,
      reason: `Dispensed against prescription`,
      actorId: toObjectId(actor.userId, "User"),
    });
    await Dispense.create({
      organizationId,
      prescriptionId: prescription._id,
      patientId: prescription.patientId,
      medicineId: medicine._id,
      quantity: item.quantity,
      dispensedBy: toObjectId(actor.userId, "User"),
    });
  }

  prescription.status = "dispensed";
  prescription.dispensedAt = new Date();
  prescription.dispensedBy = toObjectId(actor.userId, "User");
  await prescription.save();

  await recordAudit({
    organizationId: actor.organizationId,
    userId: actor.userId,
    action: "pharmacy.dispensed",
    entity: "Prescription",
    entityId: String(prescription._id),
    summary: `Dispensed prescription ${String(prescription._id).slice(-6)}`,
  });
}
