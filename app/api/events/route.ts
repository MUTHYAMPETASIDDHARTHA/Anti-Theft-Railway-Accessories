import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Event } from "@/models/Event";

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") || 50);
  const items = await Event.find({}).sort({ timestamp: -1 }).limit(Math.min(limit, 200));
  return NextResponse.json(items);
}


