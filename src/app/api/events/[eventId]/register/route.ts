import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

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
  const existing = await db.eventRegistration.findFirst({
    where: {
      userId: session.user.id,
      eventId,
      status: { not: "CANCELLED" },
    },
  });

  if (existing) {
    return NextResponse.json(
      { error: "Already registered for this event" },
      { status: 409 }
    );
  }

  // Check capacity if time slot specified
  if (timeSlotId) {
    const slot = await db.eventTimeSlot.findUnique({ where: { id: timeSlotId } });
    if (slot && slot.currentCount >= slot.maxCapacity) {
      return NextResponse.json(
        { error: "Time slot is full" },
        { status: 409 }
      );
    }

    // Update time slot count
    await db.eventTimeSlot.update({
      where: { id: timeSlotId },
      data: { currentCount: { increment: 1 + (guestCount || 0) } },
    });
  }

  const registration = await db.eventRegistration.create({
    data: {
      userId: session.user.id,
      eventId,
      timeSlotId: timeSlotId || null,
      guestCount: guestCount || 0,
      status: "REGISTERED",
    },
  });

  await db.auditLog.create({
    data: {
      action: "EVENT_REGISTERED",
      entityType: "EventRegistration",
      entityId: registration.id,
      userId: session.user.id,
      metadata: JSON.stringify({ eventId, timeSlotId }),
    },
  });

  return NextResponse.json(registration);
}
