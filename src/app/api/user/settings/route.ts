import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { docRef, docToObj, getDoc, updateDoc, serverTimestamp } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userSnap = await getDoc(docRef("users", session.user.id));
  if (!userSnap.exists()) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const user = docToObj(userSnap);
  return NextResponse.json({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    countryCode: user.countryCode,
    preferredLocale: user.preferredLocale,
  });
}

export async function PATCH(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { fullName, email, preferredLocale } = body;

  const updateData: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (fullName) updateData.fullName = fullName;
  if (email !== undefined) updateData.email = email || null;
  if (preferredLocale) updateData.preferredLocale = preferredLocale;

  await updateDoc(docRef("users", session.user.id), updateData);

  const userSnap = await getDoc(docRef("users", session.user.id));
  return NextResponse.json(docToObj(userSnap));
}
