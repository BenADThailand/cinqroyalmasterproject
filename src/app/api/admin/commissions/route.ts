import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const commissions = await db.commission.findMany({
    include: {
      agentProfile: { include: { user: { select: { fullName: true } } } },
      referral: { include: { referredUser: { select: { fullName: true } } } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(commissions);
}

export async function PATCH(request: NextRequest) {
  const { id, status } = await request.json();
  const commission = await db.commission.update({
    where: { id },
    data: { status, ...(status === "PAID" ? { paidAt: new Date() } : {}) },
  });
  return NextResponse.json(commission);
}
