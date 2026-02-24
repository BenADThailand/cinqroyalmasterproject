import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const profiles = await db.agentProfile.findMany({
    include: {
      user: {
        select: {
          fullName: true,
          phone: true,
          email: true,
          status: true,
          createdAt: true,
        },
      },
      referrals: true,
      commissions: true,
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(profiles);
}
