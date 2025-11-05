import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAlert extends Document {
  tagID: string;
  coach?: string;
  message: string;
  status: "Active" | "Resolved";
  timestamp: Date;
  resolvedAt?: Date;
}

const AlertSchema = new Schema<IAlert>({
  tagID: { type: String, required: true },
  coach: { type: String },
  message: { type: String, required: true },
  status: { type: String, enum: ["Active", "Resolved"], default: "Active" },
  timestamp: { type: Date, default: Date.now },
  resolvedAt: { type: Date },
});

export const Alert: Model<IAlert> =
  mongoose.models.Alert || mongoose.model<IAlert>("Alert", AlertSchema);


