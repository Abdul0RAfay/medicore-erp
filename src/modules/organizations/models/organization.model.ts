import "server-only";

import mongoose, { type InferSchemaType, type Model } from "mongoose";

const organizationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    type: { type: String, enum: ["clinic", "hospital"], required: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    city: { type: String, default: "" },
    plan: { type: String, enum: ["starter", "hospital", "enterprise"], default: "starter" },
    status: { type: String, enum: ["active", "suspended"], default: "active" },
    counters: {
      patient: { type: Number, default: 0 },
      invoice: { type: Number, default: 0 },
      labOrder: { type: Number, default: 0 },
    },
  },
  { timestamps: true },
);

export type OrganizationDoc = InferSchemaType<typeof organizationSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const Organization: Model<OrganizationDoc> =
  (mongoose.models.Organization as Model<OrganizationDoc>) ||
  mongoose.model<OrganizationDoc>("Organization", organizationSchema);
