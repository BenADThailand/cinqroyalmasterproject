import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const referrals = await db.referral.findMany({
    include: {
      agent: { include: { user: { select: { fullName: true } } } },
      referredUser: { select: { fullName: true, status: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(referrals);
}
