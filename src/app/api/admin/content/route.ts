import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const blocks = await db.contentBlock.findMany({
    orderBy: [{ page: "asc" }, { sortOrder: "asc" }],
  });
  return NextResponse.json(blocks);
}
