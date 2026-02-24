import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import {
  col, newDocRef, docToObj, query, where, limit,
  getDocs, setDoc, updateDoc, getCountFromServer, serverTimestamp,
} from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { role, fullName, referralCode, pin } = body;

    if (!role || !fullName || !pin) {
      return NextResponse.json(
        { error: "Missing required fields: role, fullName, pin" },
        { status: 400 }
      );
    }

    if (!["BUYER", "AGENT"].includes(role)) {
      return NextResponse.json(
        { error: "Invalid role. Must be BUYER or AGENT" },
        { status: 400 }
      );
    }

    if (!/^\d{4}$/.test(pin)) {
      return NextResponse.json(
        { error: "PIN must be exactly 4 digits" },
        { status: 400 }
      );
    }

    const pinHash = await bcrypt.hash(pin, 10);
    const now = serverTimestamp();

    // Create user
    const userRef = newDocRef("users");
    await setDoc(userRef, {
      role,
      fullName,
      email: null,
      phone: null,
      countryCode: "+95",
      passportFileKey: null,
      preferredLocale: "en",
      status: "ACTIVE",
      referralCode: referralCode || null,
      createdAt: now,
      updatedAt: now,
    });
    const userId = userRef.id;

    // If registering as agent, create AgentProfile
    if (role === "AGENT") {
      const profileRef = newDocRef("agentProfiles");
      await setDoc(profileRef, {
        userId,
        tierLevel: "BRONZE",
        commissionRate: 0.02,
        totalReferrals: 0,
        totalEarnings: 0,
        bankDetails: null,
        createdAt: now,
        updatedAt: now,
      });
    }

    // Handle referral attribution
    if (referralCode) {
      const refSnap = await getDocs(
        query(col("referrals"), where("referralCode", "==", referralCode), limit(1))
      );
      if (!refSnap.empty) {
        const referral = docToObj(refSnap.docs[0]);
        if (!referral.referredUserId) {
          await updateDoc(refSnap.docs[0].ref, {
            referredUserId: userId,
            status: "QUALIFIED",
            updatedAt: now,
          });
        }
      }
    }

    // Generate Passport Key
    const countSnap = await getCountFromServer(col("users"));
    const userCount = countSnap.data().count;
    const keyCode = `CR-2026-${String(userCount).padStart(3, "0")}`;

    const pkRef = newDocRef("passportKeys");
    await setDoc(pkRef, {
      userId,
      keyCode,
      pinHash,
      qrCodeDataUri: null,
      issuedAt: now,
    });

    // Create audit log
    const auditRef = newDocRef("auditLogs");
    await setDoc(auditRef, {
      action: "USER_REGISTERED",
      entityType: "User",
      entityId: userId,
      adminUserId: null,
      userId,
      metadata: { role, referralCode: referralCode || null },
      createdAt: now,
    });

    return NextResponse.json({ success: true, userId, keyCode });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
