import mongoose, { Schema, Document, Model } from "mongoose";

export type ItemStatus = "In Train" | "In Laundry" | "Missing" | "Unknown";

export interface IItem extends Document {
  tagID: string;
  itemType: "Bedsheet" | "Blanket" | "Pillow" | string;
  coach: string;
  status: ItemStatus;
  lastSeen?: Date;
  createdAt: Date;
}

const ItemSchema = new Schema<IItem>({
  tagID: { type: String, unique: true, required: true },
  itemType: { type: String, required: true },
  coach: { type: String, required: true },
  status: { type: String, default: "Unknown" },
  lastSeen: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export const Item: Model<IItem> =
  mongoose.models.Item || mongoose.model<IItem>("Item", ItemSchema);


