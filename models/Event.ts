import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEvent extends Document {
  tagID: string;
  status: string;
  coach?: string;
  timestamp: Date;
  createdAt: Date;
}

const EventSchema = new Schema<IEvent>({
  tagID: { type: String, required: true, index: true },
  status: { type: String, required: true },
  coach: { type: String },
  timestamp: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);


