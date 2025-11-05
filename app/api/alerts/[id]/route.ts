import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Alert } from "@/models/Alert";

export async function PUT(_req: NextRequest, { params }: { params: { id: string } }) {
  await connectToDatabase();
  const updated = await Alert.findByIdAndUpdate(
    params.id,
    { $set: { status: "Resolved", resolvedAt: new Date() } },
    { new: true }
  );
  if (!updated) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}


