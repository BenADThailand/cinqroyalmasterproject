import { NextRequest, NextResponse } from "next/server";
import { col, docRef, docToObj, queryToArray, query, where, getDoc, getDocs } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ eventId: string }> }
) {
  try {
    const { eventId } = await params;

    const eventSnap = await getDoc(docRef("events", eventId));
    if (!eventSnap.exists()) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }

    const event = docToObj(eventSnap);

    const [regSnap, tsSnap] = await Promise.all([
      getDocs(query(col("eventRegistrations"), where("eventId", "==", eventId))),
      getDocs(query(col("eventTimeSlots"), where("eventId", "==", eventId))),
    ]);

    return NextResponse.json({
      ...event,
      registrations: queryToArray(regSnap),
      timeSlots: queryToArray(tsSnap),
    });
  } catch (error) {
    console.error("Event fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch event" }, { status: 500 });
  }
}
