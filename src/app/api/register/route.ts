import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { role, fullName, referralCode, pin } = body;

    // Validate required fields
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

    // Validate PIN is exactly 4 digits
    if (!/^\d{4}$/.test(pin)) {
      return NextResponse.json(
        { error: "PIN must be exactly 4 digits" },
        { status: 400 }
      );
    }

    // Hash PIN
    const pinHash = await bcrypt.hash(pin, 10);

    // Create user
    const user = await db.user.create({
      data: {
        role,
        fullName,
        referralCode: referralCode || null,
        status: "ACTIVE",
      },
    });

    // If registering as agent, create AgentProfile
    if (role === "AGENT") {
      await db.agentProfile.create({
        data: {
          userId: user.id,
          tierLevel: "BRONZE",
          commissionRate: 0.02,
        },
      });
    }

    // Handle referral attribution
    if (referralCode) {
      const referral = await db.referral.findUnique({
        where: { referralCode },
      });
      if (referral && !referral.referredUserId) {
        await db.referral.update({
          where: { id: referral.id },
          data: {
            referredUserId: user.id,
            status: "QUALIFIED",
          },
        });
      }
    }

    // Generate Passport Key
    const userCount = await db.user.count();
    const keyCode = `CR-2026-${String(userCount).padStart(3, "0")}`;

    await db.passportKey.create({
      data: {
        userId: user.id,
        keyCode,
        pinHash,
      },
    });

    // Create audit log
    await db.auditLog.create({
      data: {
        action: "USER_REGISTERED",
        entityType: "User",
        entityId: user.id,
        userId: user.id,
        metadata: JSON.stringify({ role, referralCode: referralCode || null }),
      },
    });

    return NextResponse.json({
      success: true,
      userId: user.id,
      keyCode,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}
