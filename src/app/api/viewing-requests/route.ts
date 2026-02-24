import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const viewings = await db.viewingRequest.findMany({
    where: { userId: session.user.id },
    include: { unit: { select: { titleEn: true, slug: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(viewings);
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { unitId, preferredDate, preferredTime, notes } = body;

  if (!unitId) {
    return NextResponse.json({ error: "Unit ID is required" }, { status: 400 });
  }

  const viewing = await db.viewingRequest.create({
    data: {
      userId: session.user.id,
      unitId,
      preferredDate: preferredDate ? new Date(preferredDate) : null,
      preferredTime: preferredTime || null,
      notes: notes || null,
      status: "PENDING",
    },
  });

  await db.auditLog.create({
    data: {
      action: "VIEWING_REQUESTED",
      entityType: "ViewingRequest",
      entityId: viewing.id,
      userId: session.user.id,
      metadata: JSON.stringify({ unitId }),
    },
  });

  return NextResponse.json(viewing);
}
