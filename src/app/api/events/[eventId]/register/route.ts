import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  col, docRef, newDocRef, docToObj, query, where, limit,
  getDoc, getDocs, setDoc, updateDoc, serverTimestamp, increment,
} from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ eventId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { eventId } = await params;
  const body = await request.json();
  const { timeSlotId, guestCount } = body;

  // Check if already registered
  const existingSnap = await getDocs(
    query(
      col("eventRegistrations"),
      where("userId", "==", session.user.id),
      where("eventId", "==", eventId),
      where("status", "in", ["REGISTERED", "WAITLISTED", "ATTENDED"]),
      limit(1)
    )
  );

  if (!existingSnap.empty) {
    return NextResponse.json({ error: "Already registered for this event" }, { status: 409 });
  }

  // Check capacity if time slot specified
  if (timeSlotId) {
    const slotSnap = await getDoc(docRef("eventTimeSlots", timeSlotId));
    if (slotSnap.exists()) {
      const slot = docToObj(slotSnap);
      if ((slot.currentCount as number) >= (slot.maxCapacity as number)) {
        return NextResponse.json({ error: "Time slot is full" }, { status: 409 });
      }
    }

    await updateDoc(docRef("eventTimeSlots", timeSlotId), {
      currentCount: increment(1 + (guestCount || 0)),
    });
  }

  const now = serverTimestamp();
  const regRef = newDocRef("eventRegistrations");
  await setDoc(regRef, {
    userId: session.user.id,
    eventId,
    timeSlotId: timeSlotId || null,
    guestCount: guestCount || 0,
    status: "REGISTERED",
    createdAt: now,
  });

  const auditRef = newDocRef("auditLogs");
  await setDoc(auditRef, {
    action: "EVENT_REGISTERED",
    entityType: "EventRegistration",
    entityId: regRef.id,
    adminUserId: null,
    userId: session.user.id,
    metadata: { eventId, timeSlotId },
    createdAt: now,
  });

  const regSnap = await getDoc(regRef);
  return NextResponse.json(docToObj(regSnap));
}
