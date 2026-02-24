import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    const passportKey = await db.passportKey.findUnique({
      where: { userId },
      include: {
        user: {
          select: { fullName: true, role: true },
        },
      },
    });

    if (!passportKey) {
      return NextResponse.json(
        { error: "Passport key not found" },
        { status: 404 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const qrValue = `${baseUrl}/en/card/${passportKey.keyCode}`;

    return NextResponse.json({
      keyCode: passportKey.keyCode,
      fullName: passportKey.user.fullName,
      role: passportKey.user.role,
      issuedAt: passportKey.issuedAt,
      qrCodeDataUri: passportKey.qrCodeDataUri,
      qrValue,
    });
  } catch (error) {
    console.error("Passport key fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch passport key" },
      { status: 500 }
    );
  }
}
