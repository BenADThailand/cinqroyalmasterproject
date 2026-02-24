import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (slug) {
    const unit = await db.unit.findUnique({
      where: { slug },
      select: { id: true, titleEn: true, slug: true, unitNumber: true, status: true },
    });

    if (!unit) {
      return NextResponse.json({ error: "Unit not found" }, { status: 404 });
    }

    return NextResponse.json(unit);
  }

  // Return all non-hidden units
  const units = await db.unit.findMany({
    where: { status: { not: "HIDDEN" } },
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json(units);
}
