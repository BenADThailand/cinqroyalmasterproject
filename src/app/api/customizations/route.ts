import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  col, newDocRef, docToObj, query, where, limit,
  getDoc, getDocs, setDoc, updateDoc, serverTimestamp,
} from "@/lib/db";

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

  const now = serverTimestamp();

  // Upsert customization
  const existingSnap = await getDocs(
    query(
      col("customizationSelections"),
      where("userId", "==", session.user.id),
      where("unitId", "==", unitId),
      limit(1)
    )
  );

  let customizationRef;

  if (!existingSnap.empty) {
    customizationRef = existingSnap.docs[0].ref;
    await updateDoc(customizationRef, {
      layoutChoice: layoutChoice || null,
      lifestyleTheme: lifestyleTheme || null,
      selections: selections || {},
      updatedAt: now,
    });
  } else {
    customizationRef = newDocRef("customizationSelections");
    await setDoc(customizationRef, {
      userId: session.user.id,
      unitId,
      layoutChoice: layoutChoice || null,
      lifestyleTheme: lifestyleTheme || null,
      selections: selections || {},
      createdAt: now,
      updatedAt: now,
    });
  }

  const auditRef = newDocRef("auditLogs");
  await setDoc(auditRef, {
    action: "CUSTOMIZATION_SAVED",
    entityType: "CustomizationSelection",
    entityId: customizationRef.id,
    adminUserId: null,
    userId: session.user.id,
    metadata: { unitId },
    createdAt: now,
  });

  const custSnap = await getDoc(customizationRef);
  return NextResponse.json(docToObj(custSnap));
}
