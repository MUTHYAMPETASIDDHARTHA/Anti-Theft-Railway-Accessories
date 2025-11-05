import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Event } from "@/models/Event";

function parseRange(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const range = Number(searchParams.get("range") || 7);
  return Math.max(1, Math.min(range, 365));
}

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const range = parseRange(req);
  const since = new Date(Date.now() - range * 24 * 60 * 60 * 1000);
  const events = await Event.find({ timestamp: { $gte: since } });
  const totalEvents = events.length;
  const unauthorizedExits = events.filter((e) => e.status === "Unauthorized Exit").length;
  return NextResponse.json({ rangeDays: range, totalEvents, unauthorizedExits });
}


