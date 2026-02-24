import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  col, docRef, newDocRef, docToObj, query, where, limit,
  getDoc, getDocs, setDoc, serverTimestamp,
} from "@/lib/db";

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

  const logRef = newDocRef("videoWatchLogs");
  await setDoc(logRef, {
    userId: session.user.id,
    unitId,
    videoId,
    action,
    videoTime: videoTime ?? 0,
    createdAt: serverTimestamp(),
  });

  if (action === "PLAY") {
    await notifyAgent(session.user.id, unitId, videoId);
  }

  return NextResponse.json({ ok: true });
}

async function notifyAgent(userId: string, unitId: string, videoId: string) {
  const userSnap = await getDoc(docRef("users", userId));
  if (!userSnap.exists()) return;

  const user = docToObj(userSnap);
  if (!user.referralCode) return;

  const refSnap = await getDocs(
    query(col("referrals"), where("referralCode", "==", user.referralCode), limit(1))
  );
  if (refSnap.empty) return;

  const referral = docToObj(refSnap.docs[0]);

  const agentProfileSnap = await getDoc(docRef("agentProfiles", referral.agentId as string));
  if (!agentProfileSnap.exists()) return;

  const agentProfile = docToObj(agentProfileSnap);
  const agentUserId = agentProfile.userId as string;

  // Check if we already notified today for this user+unit
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const existingSnap = await getDocs(
    query(
      col("notifications"),
      where("userId", "==", agentUserId),
      where("type", "==", "VIDEO_WATCHED"),
      where("metadata.watcherUserId", "==", userId),
      where("createdAt", ">=", startOfDay.toISOString()),
      limit(1)
    )
  );

  if (!existingSnap.empty) return;

  const unitSnap = await getDoc(docRef("units", unitId));
  const unit = unitSnap.exists() ? docToObj(unitSnap) : null;

  const unitTitle = (unit?.titleEn as string) ?? "a residence";
  const unitNumber = (unit?.unitNumber as number) ?? 0;

  const notifRef = newDocRef("notifications");
  await setDoc(notifRef, {
    userId: agentUserId,
    type: "VIDEO_WATCHED",
    title: `${user.fullName} started watching ${unitTitle}`,
    message: `Your referred client is viewing the micro-documentary for Residence ${unitNumber}.`,
    actionUrl: null,
    isRead: false,
    metadata: {
      watcherUserId: userId,
      watcherName: user.fullName,
      unitId,
      unitNumber,
      videoId,
    },
    createdAt: serverTimestamp(),
  });
}
