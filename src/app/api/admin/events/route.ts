import { NextRequest, NextResponse } from "next/server";
import {
  col, newDocRef, docToObj, queryToArray, query, where, orderBy,
  getDoc, getDocs, setDoc, serverTimestamp, type FireDoc,
} from "@/lib/db";

export async function GET() {
  const eventsSnap = await getDocs(query(col("events"), orderBy("startDate", "desc")));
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

  const result = events.map((e) => ({
    ...e,
    registrations: regByEvent.get(e.id) ?? [],
    timeSlots: tsByEvent.get(e.id) ?? [],
  }));

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const now = serverTimestamp();
  const ref = newDocRef("events");
  await setDoc(ref, {
    ...body,
    isPublished: body.isPublished ?? true,
    createdAt: now,
    updatedAt: now,
  });
  const eventSnap = await getDoc(ref);
  return NextResponse.json(docToObj(eventSnap));
}
