import { NextRequest, NextResponse } from "next/server";
import { docRef, docToObj, getDoc, updateDoc, serverTimestamp } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ unitId: string }> }
) {
  const { unitId } = await params;
  const unitSnap = await getDoc(docRef("units", unitId));
  if (!unitSnap.exists()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(docToObj(unitSnap));
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ unitId: string }> }
) {
  const { unitId } = await params;
  const body = await request.json();
  await updateDoc(docRef("units", unitId), {
    ...body,
    updatedAt: serverTimestamp(),
  });
  const unitSnap = await getDoc(docRef("units", unitId));
  return NextResponse.json(docToObj(unitSnap));
}
