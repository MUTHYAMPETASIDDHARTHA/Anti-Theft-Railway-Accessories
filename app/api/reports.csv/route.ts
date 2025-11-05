import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Event } from "@/models/Event";

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const { searchParams } = new URL(req.url);
  const range = Math.max(1, Math.min(Number(searchParams.get("range") || 7), 365));
  const since = new Date(Date.now() - range * 24 * 60 * 60 * 1000);
  const events = await Event.find({ timestamp: { $gte: since } }).sort({ timestamp: -1 });
  const header = ["tagID,coach,status,timestamp"].join(",");
  const rows = events.map((e) => `${e.tagID},${e.coach ?? ""},${e.status},${e.timestamp.toISOString()}`);
  const csv = [header, ...rows].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename=report-${range}d.csv`,
    },
  });
}


