import { NextRequest, NextResponse } from "next/server";
import { col, docRef, queryToArray, docToObj, query, orderBy, getDoc, getDocs, updateDoc, serverTimestamp } from "@/lib/db";

export async function GET() {
  const commissionsSnap = await getDocs(query(col("commissions"), orderBy("createdAt", "desc")));
  const commissions = queryToArray(commissionsSnap);

  const profileIds = [...new Set(commissions.map((c) => c.agentProfileId as string))];
  const referralIds = [...new Set(commissions.map((c) => c.referralId as string))];

  const profileMap = new Map<string, Record<string, unknown>>();
  for (const pid of profileIds) {
    const snap = await getDoc(docRef("agentProfiles", pid));
    if (snap.exists()) profileMap.set(pid, docToObj(snap));
  }

  const referralMap = new Map<string, Record<string, unknown>>();
  for (const rid of referralIds) {
    const snap = await getDoc(docRef("referrals", rid));
    if (snap.exists()) referralMap.set(rid, docToObj(snap));
  }

  const allUserIds = new Set<string>();
  for (const p of profileMap.values()) allUserIds.add(p.userId as string);
  for (const r of referralMap.values()) {
    if (r.referredUserId) allUserIds.add(r.referredUserId as string);
  }

  const userMap = new Map<string, Record<string, unknown>>();
  for (const uid of allUserIds) {
    const snap = await getDoc(docRef("users", uid));
    if (snap.exists()) userMap.set(uid, docToObj(snap));
  }

  const result = commissions.map((c) => {
    const profile = profileMap.get(c.agentProfileId as string);
    const agentUser = profile ? userMap.get(profile.userId as string) : null;
    const referral = referralMap.get(c.referralId as string);
    const referredUser = referral?.referredUserId ? userMap.get(referral.referredUserId as string) : null;

    return {
      ...c,
      agentProfile: profile
        ? { ...profile, user: agentUser ? { fullName: agentUser.fullName } : null }
        : null,
      referral: referral
        ? { ...referral, referredUser: referredUser ? { fullName: referredUser.fullName } : null }
        : null,
    };
  });

  return NextResponse.json(result);
}

export async function PATCH(request: NextRequest) {
  const { id, status } = await request.json();
  await updateDoc(docRef("commissions", id), {
    status,
    ...(status === "PAID" ? { paidAt: new Date().toISOString() } : {}),
    updatedAt: serverTimestamp(),
  });
  const commSnap = await getDoc(docRef("commissions", id));
  return NextResponse.json(docToObj(commSnap));
}
