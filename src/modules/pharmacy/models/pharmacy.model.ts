import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const supplierSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    contactName: { type: String, default: "" },
    phone: { type: String, default: "" },
    email: { type: String, default: "", lowercase: true, trim: true },
    address: { type: String, default: "" },
  },
  { timestamps: true },
);

const medicineSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    supplierId: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier" },
    name: { type: String, required: true, trim: true },
    genericName: { type: String, default: "" },
    sku: { type: String, required: true, trim: true },
    category: { type: String, default: "other" },
    unit: { type: String, default: "unit" },
    reorderLevel: { type: Number, default: 10 },
    quantityOnHand: { type: Number, default: 0 },
    unitPriceCents: { type: Number, default: 0 },
  },
  { timestamps: true },
);

medicineSchema.index({ organizationId: 1, sku: 1 }, { unique: true });

const movementSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    medicineId: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
    delta: { type: Number, required: true },
    reason: { type: String, required: true },
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const dispenseSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    prescriptionId: { type: mongoose.Schema.Types.ObjectId, ref: "Prescription", required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    medicineId: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
    quantity: { type: Number, required: true, min: 1 },
    dispensedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export type SupplierDoc = InferSchemaType<typeof supplierSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type MedicineDoc = InferSchemaType<typeof medicineSchema> & {
  _id: mongoose.Types.ObjectId;
};
export type StockMovementDoc = InferSchemaType<typeof movementSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
};
export type DispenseDoc = InferSchemaType<typeof dispenseSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
};

export const Supplier: Model<SupplierDoc> =
  (mongoose.models.Supplier as Model<SupplierDoc>) ||
  mongoose.model<SupplierDoc>("Supplier", supplierSchema);
export const Medicine: Model<MedicineDoc> =
  (mongoose.models.Medicine as Model<MedicineDoc>) ||
  mongoose.model<MedicineDoc>("Medicine", medicineSchema);
export const StockMovement: Model<StockMovementDoc> =
  (mongoose.models.StockMovement as Model<StockMovementDoc>) ||
  mongoose.model<StockMovementDoc>("StockMovement", movementSchema);
export const Dispense: Model<DispenseDoc> =
  (mongoose.models.Dispense as Model<DispenseDoc>) ||
  mongoose.model<DispenseDoc>("Dispense", dispenseSchema);
