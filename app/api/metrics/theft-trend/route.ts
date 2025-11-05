import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Event } from "@/models/Event";

export async function GET() {
  await connectToDatabase();
  const days = 14;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const events = await Event.find({ timestamp: { $gte: since } }).select("timestamp status");
  const buckets = new Map<string, number>();
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.now() - (days - 1 - i) * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    buckets.set(key, 0);
  }
  for (const e of events) {
    const key = e.timestamp.toISOString().slice(0, 10);
    if (e.status === "Unauthorized Exit" && buckets.has(key)) {
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
  }
  const data = Array.from(buckets.entries()).map(([day, unauthorizedExits]) => ({ day, unauthorizedExits }));
  return NextResponse.json(data);
}


