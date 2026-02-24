import { NextResponse } from "next/server";
import { col, queryToArray, query, where, orderBy, getDocs } from "@/lib/db";

export async function GET() {
  const unitsSnap = await getDocs(query(col("units"), orderBy("sortOrder", "asc")));
  const units = queryToArray(unitsSnap);

  const viewingSnap = await getDocs(query(col("viewingRequests"), where("status", "==", "PENDING")));
  const viewings = queryToArray(viewingSnap);

  const viewingsByUnit = new Map<string, typeof viewings>();
  for (const v of viewings) {
    const unitId = v.unitId as string;
    if (!viewingsByUnit.has(unitId)) viewingsByUnit.set(unitId, []);
    viewingsByUnit.get(unitId)!.push(v);
  }

  const result = units.map((unit) => ({
    ...unit,
    viewingRequests: viewingsByUnit.get(unit.id) ?? [],
  }));

  return NextResponse.json(result);
}
