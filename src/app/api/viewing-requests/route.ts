import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  col, docRef, newDocRef, docToObj, queryToArray, query, where, orderBy,
  getDoc, getDocs, setDoc, serverTimestamp,
} from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const viewingsSnap = await getDocs(
    query(col("viewingRequests"), where("userId", "==", session.user.id), orderBy("createdAt", "desc"))
  );
  const viewings = queryToArray(viewingsSnap);

  // Resolve unit data
  const unitIds = [...new Set(viewings.map((v) => v.unitId as string))];
  const unitMap = new Map<string, Record<string, unknown>>();
  for (const uid of unitIds) {
    const unitSnap = await getDoc(docRef("units", uid));
    if (unitSnap.exists()) {
      const u = docToObj(unitSnap);
      unitMap.set(uid, { titleEn: u.titleEn, slug: u.slug });
    }
  }

  const result = viewings.map((v) => ({
    ...v,
    unit: unitMap.get(v.unitId as string) ?? null,
  }));

  return NextResponse.json(result);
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

  const now = serverTimestamp();
  const viewingRef = newDocRef("viewingRequests");
  await setDoc(viewingRef, {
    userId: session.user.id,
    unitId,
    preferredDate: preferredDate ? new Date(preferredDate).toISOString() : null,
    preferredTime: preferredTime || null,
    notes: notes || null,
    status: "PENDING",
    createdAt: now,
    updatedAt: now,
  });

  const auditRef = newDocRef("auditLogs");
  await setDoc(auditRef, {
    action: "VIEWING_REQUESTED",
    entityType: "ViewingRequest",
    entityId: viewingRef.id,
    adminUserId: null,
    userId: session.user.id,
    metadata: { unitId },
    createdAt: now,
  });

  const viewingSnap = await getDoc(viewingRef);
  return NextResponse.json(docToObj(viewingSnap));
}
