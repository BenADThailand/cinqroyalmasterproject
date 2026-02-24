import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  col, docRef, newDocRef, docToObj, queryToArray, query, where, orderBy, limit,
  getDoc, getDocs, setDoc, serverTimestamp,
} from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "AGENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const profileSnap = await getDocs(
    query(col("agentProfiles"), where("userId", "==", session.user.id), limit(1))
  );
  if (profileSnap.empty) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const profile = docToObj(profileSnap.docs[0]);

  const referralsSnap = await getDocs(
    query(col("referrals"), where("agentId", "==", profile.id), orderBy("createdAt", "desc"))
  );
  const referrals = queryToArray(referralsSnap);

  // Resolve referred users
  const userIds = referrals
    .map((r) => r.referredUserId as string | null)
    .filter(Boolean) as string[];
  const userMap = new Map<string, Record<string, unknown>>();
  for (const uid of [...new Set(userIds)]) {
    const snap = await getDoc(docRef("users", uid));
    if (snap.exists()) {
      const u = docToObj(snap);
      userMap.set(uid, { fullName: u.fullName, status: u.status, createdAt: u.createdAt });
    }
  }

  const result = referrals.map((r) => ({
    ...r,
    referredUser: r.referredUserId ? (userMap.get(r.referredUserId as string) ?? null) : null,
  }));

  return NextResponse.json(result);
}

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "AGENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const profileSnap = await getDocs(
    query(col("agentProfiles"), where("userId", "==", session.user.id), limit(1))
  );
  if (profileSnap.empty) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const profile = docToObj(profileSnap.docs[0]);
  const code = `CR-REF-${Date.now().toString(36).toUpperCase()}`;
  const now = serverTimestamp();

  const ref = newDocRef("referrals");
  await setDoc(ref, {
    agentId: profile.id,
    referredUserId: null,
    referralCode: code,
    status: "PENDING",
    createdAt: now,
    updatedAt: now,
  });

  const refSnap = await getDoc(ref);
  return NextResponse.json(docToObj(refSnap));
}
