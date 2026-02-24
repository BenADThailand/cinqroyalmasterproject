import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      passportKey: true,
      agentProfile: { include: { referrals: true, commissions: true } },
      viewingRequests: { include: { unit: { select: { titleEn: true, slug: true } } } },
      eventRegistrations: { include: { event: { select: { titleEn: true } } } },
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json(user);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  const body = await request.json();

  const user = await db.user.update({
    where: { id: userId },
    data: body,
  });

  return NextResponse.json(user);
}
