import { NextRequest, NextResponse } from "next/server";
import { col, docToObj, queryToArray, query, where, orderBy, limit, getDocs } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (slug) {
    const snap = await getDocs(
      query(col("units"), where("slug", "==", slug), limit(1))
    );
    if (snap.empty) {
      return NextResponse.json({ error: "Unit not found" }, { status: 404 });
    }
    const unit = docToObj(snap.docs[0]);
    return NextResponse.json({
      id: unit.id,
      titleEn: unit.titleEn,
      slug: unit.slug,
      unitNumber: unit.unitNumber,
      status: unit.status,
    });
  }

  // Return all non-hidden units
  const snap = await getDocs(
    query(col("units"), where("status", "in", ["AVAILABLE", "RESERVED", "SOLD"]), orderBy("sortOrder", "asc"))
  );
  return NextResponse.json(queryToArray(snap));
}
