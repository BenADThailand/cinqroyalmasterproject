import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const units = await db.unit.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      viewingRequests: { where: { status: "PENDING" } },
    },
  });
  return NextResponse.json(units);
}
