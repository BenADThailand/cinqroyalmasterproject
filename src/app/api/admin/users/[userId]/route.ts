import { NextRequest, NextResponse } from "next/server";
import {
  col, docRef, docToObj, queryToArray, query, where, limit,
  getDoc, getDocs, updateDoc, serverTimestamp,
} from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;

  const userSnap = await getDoc(docRef("users", userId));
  if (!userSnap.exists()) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  const user = docToObj(userSnap);

  // Passport key
  const pkSnap = await getDocs(
    query(col("passportKeys"), where("userId", "==", userId), limit(1))
  );
  const passportKey = pkSnap.empty ? null : docToObj(pkSnap.docs[0]);

  // Agent profile with referrals and commissions
  const profileSnap = await getDocs(
    query(col("agentProfiles"), where("userId", "==", userId), limit(1))
  );

  let agentProfile = null;
  if (!profileSnap.empty) {
    const profile = docToObj(profileSnap.docs[0]);
    const [refSnap, commSnap] = await Promise.all([
      getDocs(query(col("referrals"), where("agentId", "==", profile.id))),
      getDocs(query(col("commissions"), where("agentProfileId", "==", profile.id))),
    ]);
    agentProfile = {
      ...profile,
      referrals: queryToArray(refSnap),
      commissions: queryToArray(commSnap),
    };
  }

  // Viewing requests with unit data
  const viewSnap = await getDocs(query(col("viewingRequests"), where("userId", "==", userId)));
  const viewings = queryToArray(viewSnap);
  const unitIds = [...new Set(viewings.map((v) => v.unitId as string))];
  const unitMap = new Map<string, Record<string, unknown>>();
  for (const uid of unitIds) {
    const snap = await getDoc(docRef("units", uid));
    if (snap.exists()) {
      const u = docToObj(snap);
      unitMap.set(uid, { titleEn: u.titleEn, slug: u.slug });
    }
  }
  const viewingRequests = viewings.map((v) => ({
    ...v,
    unit: unitMap.get(v.unitId as string) ?? null,
  }));

  // Event registrations with event data
  const regSnap = await getDocs(query(col("eventRegistrations"), where("userId", "==", userId)));
  const regs = queryToArray(regSnap);
  const eventIds = [...new Set(regs.map((r) => r.eventId as string))];
  const eventMap = new Map<string, Record<string, unknown>>();
  for (const eid of eventIds) {
    const snap = await getDoc(docRef("events", eid));
    if (snap.exists()) {
      const e = docToObj(snap);
      eventMap.set(eid, { titleEn: e.titleEn });
    }
  }
  const eventRegistrations = regs.map((r) => ({
    ...r,
    event: eventMap.get(r.eventId as string) ?? null,
  }));

  return NextResponse.json({
    ...user,
    passportKey,
    agentProfile,
    viewingRequests,
    eventRegistrations,
  });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  const body = await request.json();

  await updateDoc(docRef("users", userId), {
    ...body,
    updatedAt: serverTimestamp(),
  });

  const userSnap = await getDoc(docRef("users", userId));
  return NextResponse.json(docToObj(userSnap));
}
