import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      fullName: true,
      email: true,
      phone: true,
      countryCode: true,
      preferredLocale: true,
    },
  });

  return NextResponse.json(user);
}

export async function PATCH(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { fullName, email, preferredLocale } = body;

  const user = await db.user.update({
    where: { id: session.user.id },
    data: {
      ...(fullName && { fullName }),
      ...(email !== undefined && { email: email || null }),
      ...(preferredLocale && { preferredLocale }),
    },
  });

  return NextResponse.json(user);
}
