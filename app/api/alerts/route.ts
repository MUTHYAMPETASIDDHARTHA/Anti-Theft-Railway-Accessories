import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Alert } from "@/models/Alert";

export async function GET() {
  await connectToDatabase();
  const alerts = await Alert.find({}).sort({ timestamp: -1 });
  return NextResponse.json(alerts);
}


