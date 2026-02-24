import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const events = await db.event.findMany({
      where: { isPublished: true },
      include: {
        registrations: true,
        timeSlots: true,
      },
      orderBy: { startDate: "asc" },
    });

    const now = new Date();
    const upcoming = events.filter((e) => new Date(e.endDate) >= now);
    const past = events.filter((e) => new Date(e.endDate) < now);

    return NextResponse.json({ upcoming, past });
  } catch (error) {
    console.error("Events fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}
