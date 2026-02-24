import { NextResponse } from "next/server";
import { col, queryToArray, query, orderBy, getDocs } from "@/lib/db";

export async function GET() {
  const snap = await getDocs(
    query(col("contentBlocks"), orderBy("page", "asc"), orderBy("sortOrder", "asc"))
  );
  return NextResponse.json(queryToArray(snap));
}
