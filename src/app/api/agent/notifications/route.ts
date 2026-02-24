import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db, col, docRef, queryToArray, query, where, orderBy, limit, getDocs, writeBatch } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "AGENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const snap = await getDocs(
    query(col("notifications"), where("userId", "==", session.user.id), orderBy("createdAt", "desc"), limit(20))
  );

  return NextResponse.json(queryToArray(snap));
}

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "AGENT") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { ids } = (await req.json()) as { ids: string[] };

  if (!ids || !Array.isArray(ids) || ids.length === 0) {
    return NextResponse.json({ error: "Missing ids" }, { status: 400 });
  }

  const batch = writeBatch(db);
  for (const id of ids) {
    batch.update(docRef("notifications", id), { isRead: true });
  }
  await batch.commit();

  return NextResponse.json({ ok: true });
}
