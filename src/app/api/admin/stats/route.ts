import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [totalUsers, totalUnits, unitsAvailable, totalViewings, totalEvents, totalReferrals, recentUsers] = await Promise.all([
    db.user.count(),
    db.unit.count(),
    db.unit.count({ where: { status: "AVAILABLE" } }),
    db.viewingRequest.count(),
    db.event.count(),
    db.referral.count(),
    db.user.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, fullName: true, role: true, status: true, createdAt: true } }),
  ]);

  return NextResponse.json({
    totalUsers,
    totalUnits,
    unitsAvailable,
    totalViewings,
    totalEvents,
    totalReferrals,
    recentUsers,
  });
}
