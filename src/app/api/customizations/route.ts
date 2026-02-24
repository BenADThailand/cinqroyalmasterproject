import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { unitId, layoutChoice, lifestyleTheme, selections } = body;

  if (!unitId) {
    return NextResponse.json({ error: "Unit ID is required" }, { status: 400 });
  }

  // Upsert customization
  const existing = await db.customizationSelection.findFirst({
    where: { userId: session.user.id, unitId },
  });

  let customization;
  if (existing) {
    customization = await db.customizationSelection.update({
      where: { id: existing.id },
      data: {
        layoutChoice: layoutChoice || null,
        lifestyleTheme: lifestyleTheme || null,
        selections: selections ? JSON.stringify(selections) : "{}",
      },
    });
  } else {
    customization = await db.customizationSelection.create({
      data: {
        userId: session.user.id,
        unitId,
        layoutChoice: layoutChoice || null,
        lifestyleTheme: lifestyleTheme || null,
        selections: selections ? JSON.stringify(selections) : "{}",
      },
    });
  }

  await db.auditLog.create({
    data: {
      action: "CUSTOMIZATION_SAVED",
      entityType: "CustomizationSelection",
      entityId: customization.id,
      userId: session.user.id,
      metadata: JSON.stringify({ unitId }),
    },
  });

  return NextResponse.json(customization);
}
