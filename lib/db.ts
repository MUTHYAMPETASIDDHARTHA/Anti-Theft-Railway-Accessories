import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || process.env.DB_URI || "";

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI (or DB_URI) is not set in environment variables");
}

let cached = (global as any).mongoose as {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: process.env.MONGODB_DB || "anti_theft_railway",
        bufferCommands: false,
      })
      .then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}


