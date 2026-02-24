import { NextResponse } from "next/server";
import { col, queryToArray, query, where, orderBy, limit, getDocs, getCountFromServer } from "@/lib/db";

export async function GET() {
  const [
    usersCount,
    unitsCount,
    unitsAvailableCount,
    viewingsCount,
    eventsCount,
    referralsCount,
    recentUsersSnap,
  ] = await Promise.all([
    getCountFromServer(col("users")),
    getCountFromServer(col("units")),
    getCountFromServer(query(col("units"), where("status", "==", "AVAILABLE"))),
    getCountFromServer(col("viewingRequests")),
    getCountFromServer(col("events")),
    getCountFromServer(col("referrals")),
    getDocs(query(col("users"), orderBy("createdAt", "desc"), limit(5))),
  ]);

  const recentUsers = queryToArray(recentUsersSnap).map((u) => ({
    id: u.id,
    fullName: u.fullName,
    role: u.role,
    status: u.status,
    createdAt: u.createdAt,
  }));

  return NextResponse.json({
    totalUsers: usersCount.data().count,
    totalUnits: unitsCount.data().count,
    unitsAvailable: unitsAvailableCount.data().count,
    totalViewings: viewingsCount.data().count,
    totalEvents: eventsCount.data().count,
    totalReferrals: referralsCount.data().count,
    recentUsers,
  });
}
