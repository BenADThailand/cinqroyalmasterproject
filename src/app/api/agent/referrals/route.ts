import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "AGENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const profile = await db.agentProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!profile) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const referrals = await db.referral.findMany({
    where: { agentId: profile.id },
    include: { referredUser: { select: { fullName: true, status: true, createdAt: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(referrals);
}

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "AGENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const profile = await db.agentProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!profile) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Generate unique referral code
  const code = `CR-REF-${Date.now().toString(36).toUpperCase()}`;

  const referral = await db.referral.create({
    data: {
      agentId: profile.id,
      referralCode: code,
      status: "PENDING",
    },
  });

  return NextResponse.json(referral);
}
