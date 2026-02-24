import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { unitId, videoId, action, videoTime } = body as {
    unitId: string;
    videoId: string;
    action: string;
    videoTime: number;
  };

  if (!unitId || !videoId || !action) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!["PLAY", "PAUSE", "ENDED"].includes(action)) {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  // Create watch log entry
  await db.videoWatchLog.create({
    data: {
      userId: session.user.id,
      unitId,
      videoId,
      action,
      videoTime: videoTime ?? 0,
    },
  });

  // On PLAY action, notify the introducer (once per user+unit+day)
  if (action === "PLAY") {
    await notifyAgent(session.user.id, unitId, videoId);
  }

  return NextResponse.json({ ok: true });
}

async function notifyAgent(userId: string, unitId: string, videoId: string) {
  // Find the user and their referral code
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { fullName: true, referralCode: true },
  });

  if (!user?.referralCode) return;

  // Find the referral by code → introducer profile → introducer user
  const referral = await db.referral.findUnique({
    where: { referralCode: user.referralCode },
    include: {
      agent: {
        select: { userId: true },
      },
    },
  });

  if (!referral) return;

  const agentUserId = referral.agent.userId;

  // Check if we already notified today for this user+unit
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const existing = await db.notification.findFirst({
    where: {
      userId: agentUserId,
      type: "VIDEO_WATCHED",
      createdAt: { gte: startOfDay },
      metadata: { contains: `"watcherUserId":"${userId}"` },
    },
  });

  if (existing) return;

  // Get unit info for the notification message
  const unit = await db.unit.findUnique({
    where: { id: unitId },
    select: { titleEn: true, unitNumber: true },
  });

  const unitTitle = unit?.titleEn ?? "a residence";
  const unitNumber = unit?.unitNumber ?? 0;

  await db.notification.create({
    data: {
      userId: agentUserId,
      type: "VIDEO_WATCHED",
      title: `${user.fullName} started watching ${unitTitle}`,
      message: `Your referred client is viewing the micro-documentary for Residence ${unitNumber}.`,
      metadata: JSON.stringify({
        watcherUserId: userId,
        watcherName: user.fullName,
        unitId,
        unitNumber,
        videoId,
      }),
    },
  });
}
