import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const events = await db.event.findMany({
    include: { registrations: true, timeSlots: true },
    orderBy: { startDate: "desc" },
  });
  return NextResponse.json(events);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const event = await db.event.create({ data: body });
  return NextResponse.json(event);
}
