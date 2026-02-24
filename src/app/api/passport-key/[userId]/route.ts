import { NextRequest, NextResponse } from "next/server";
import { col, docRef, docToObj, query, where, limit, getDoc, getDocs } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    const pkSnap = await getDocs(
      query(col("passportKeys"), where("userId", "==", userId), limit(1))
    );
    if (pkSnap.empty) {
      return NextResponse.json({ error: "Passport key not found" }, { status: 404 });
    }

    const passportKey = docToObj(pkSnap.docs[0]);

    const userSnap = await getDoc(docRef("users", userId));
    const user = userSnap.exists() ? docToObj(userSnap) : null;

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const qrValue = `${baseUrl}/en/card/${passportKey.keyCode}`;

    return NextResponse.json({
      keyCode: passportKey.keyCode,
      fullName: user?.fullName ?? null,
      role: user?.role ?? null,
      issuedAt: passportKey.issuedAt,
      qrCodeDataUri: passportKey.qrCodeDataUri,
      qrValue,
    });
  } catch (error) {
    console.error("Passport key fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch passport key" }, { status: 500 });
  }
}
