import { NextResponse } from "next/server";
import { col, docRef, queryToArray, docToObj, query, orderBy, getDoc, getDocs } from "@/lib/db";

export async function GET() {
  const referralsSnap = await getDocs(query(col("referrals"), orderBy("createdAt", "desc")));
  const referrals = queryToArray(referralsSnap);

  const agentProfileIds = [...new Set(referrals.map((r) => r.agentId as string))];
  const referredUserIds = referrals
    .map((r) => r.referredUserId as string | null)
    .filter(Boolean) as string[];

  const profileMap = new Map<string, Record<string, unknown>>();
  for (const pid of agentProfileIds) {
    const snap = await getDoc(docRef("agentProfiles", pid));
    if (snap.exists()) profileMap.set(pid, docToObj(snap));
  }

  const agentUserIds = [...new Set(
    [...profileMap.values()].map((p) => p.userId as string)
  )];
  const userMap = new Map<string, Record<string, unknown>>();
  for (const uid of [...new Set([...agentUserIds, ...referredUserIds])]) {
    const snap = await getDoc(docRef("users", uid));
    if (snap.exists()) userMap.set(uid, docToObj(snap));
  }

  const result = referrals.map((r) => {
    const profile = profileMap.get(r.agentId as string);
    const agentUser = profile ? userMap.get(profile.userId as string) : null;
    const referredUser = r.referredUserId ? userMap.get(r.referredUserId as string) : null;

    return {
      ...r,
      agent: profile
        ? { ...profile, user: agentUser ? { fullName: agentUser.fullName } : null }
        : null,
      referredUser: referredUser
        ? { fullName: referredUser.fullName, status: referredUser.status }
        : null,
    };
  });

  return NextResponse.json(result);
}
