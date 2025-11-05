import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Item } from "@/models/Item";

export async function GET() {
  await connectToDatabase();
  const items = await Item.find({}).sort({ createdAt: -1 });
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  await connectToDatabase();
  const data = await req.json();
  const created = await Item.create(data);
  return NextResponse.json(created, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  await connectToDatabase();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ message: "id required" }, { status: 400 });
  await Item.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}


