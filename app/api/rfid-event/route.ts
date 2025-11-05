import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Event } from "@/models/Event";
import { Item } from "@/models/Item";
import { Alert } from "@/models/Alert";

export async function POST(req: NextRequest) {
  await connectToDatabase();
  const body = await req.json().catch(() => null);
  if (!body || !body.tagID || !body.status || !body.timestamp) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const { tagID, status, coach, timestamp } = body as {
    tagID: string;
    status: string;
    coach?: string;
    timestamp: string;
  };

  const event = await Event.create({ tagID, status, coach, timestamp: new Date(timestamp) });

  // Update item last seen and inferred status
  await Item.findOneAndUpdate(
    { tagID },
    {
      $set: {
        lastSeen: new Date(timestamp),
        coach: coach ?? undefined,
        status: status === "Unauthorized Exit" ? "Missing" : undefined,
      },
    },
    { upsert: false }
  );

  if (status === "Unauthorized Exit") {
    await Alert.create({ tagID, coach, message: "Unauthorized Exit detected", status: "Active", timestamp: new Date(timestamp) });
  }

  return NextResponse.json({ ok: true, id: event._id }, { status: 201 });
}


