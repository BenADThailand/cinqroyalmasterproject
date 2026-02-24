import { NextResponse } from "next/server";
import { col, queryToArray, query, where, orderBy, getDocs, type FireDoc } from "@/lib/db";

export async function GET() {
  try {
    const eventsSnap = await getDocs(
      query(col("events"), where("isPublished", "==", true), orderBy("startDate", "asc"))
    );
    const events = queryToArray(eventsSnap);

    const eventIds = events.map((e) => e.id);

    let registrations: FireDoc[] = [];
    let timeSlots: FireDoc[] = [];

    if (eventIds.length > 0) {
      const chunks = [];
      for (let i = 0; i < eventIds.length; i += 30) {
        chunks.push(eventIds.slice(i, i + 30));
      }
      for (const chunk of chunks) {
        const regSnap = await getDocs(query(col("eventRegistrations"), where("eventId", "in", chunk)));
        registrations.push(...queryToArray(regSnap));
        const tsSnap = await getDocs(query(col("eventTimeSlots"), where("eventId", "in", chunk)));
        timeSlots.push(...queryToArray(tsSnap));
      }
    }

    const regByEvent = new Map<string, FireDoc[]>();
    for (const r of registrations) {
      const eid = r.eventId as string;
      if (!regByEvent.has(eid)) regByEvent.set(eid, []);
      regByEvent.get(eid)!.push(r);
    }

    const tsByEvent = new Map<string, FireDoc[]>();
    for (const ts of timeSlots) {
      const eid = ts.eventId as string;
      if (!tsByEvent.has(eid)) tsByEvent.set(eid, []);
      tsByEvent.get(eid)!.push(ts);
    }

    const enriched: FireDoc[] = events.map((e) => ({
      ...e,
      registrations: regByEvent.get(e.id) ?? [],
      timeSlots: tsByEvent.get(e.id) ?? [],
    }));

    const now = new Date();
    const upcoming = enriched.filter((e) => new Date(e.endDate) >= now);
    const past = enriched.filter((e) => new Date(e.endDate) < now);

    return NextResponse.json({ upcoming, past });
  } catch (error) {
    console.error("Events fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 });
  }
}
