import { NextResponse } from "next/server";
import { col, docRef, queryToArray, docToObj, query, where, orderBy, getDoc, getDocs } from "@/lib/db";

export async function GET() {
  const profilesSnap = await getDocs(query(col("agentProfiles"), orderBy("createdAt", "desc")));
  const profiles = queryToArray(profilesSnap);

  const results = await Promise.all(
    profiles.map(async (profile) => {
      const userSnap = await getDoc(docRef("users", profile.userId as string));
      const user = userSnap.exists() ? docToObj(userSnap) : null;

      const [refSnap, commSnap] = await Promise.all([
        getDocs(query(col("referrals"), where("agentId", "==", profile.id))),
        getDocs(query(col("commissions"), where("agentProfileId", "==", profile.id))),
      ]);

      return {
        ...profile,
        user: user
          ? {
              fullName: user.fullName,
              phone: user.phone,
              email: user.email,
              status: user.status,
              createdAt: user.createdAt,
            }
          : null,
        referrals: queryToArray(refSnap),
        commissions: queryToArray(commSnap),
      };
    })
  );

  return NextResponse.json(results);
}
