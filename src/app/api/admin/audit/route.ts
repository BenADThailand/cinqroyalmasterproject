import { NextResponse } from "next/server";
import { col, docRef, queryToArray, docToObj, query, orderBy, limit, getDoc, getDocs } from "@/lib/db";

export async function GET() {
  const logsSnap = await getDocs(
    query(col("auditLogs"), orderBy("createdAt", "desc"), limit(100))
  );
  const logs = queryToArray(logsSnap);

  const adminIds = new Set<string>();
  const userIds = new Set<string>();
  for (const log of logs) {
    if (log.adminUserId) adminIds.add(log.adminUserId as string);
    if (log.userId) userIds.add(log.userId as string);
  }

  const adminMap = new Map<string, string>();
  for (const id of adminIds) {
    const snap = await getDoc(docRef("adminUsers", id));
    if (snap.exists()) adminMap.set(id, docToObj(snap).fullName as string);
  }

  const userMap = new Map<string, string>();
  for (const id of userIds) {
    const snap = await getDoc(docRef("users", id));
    if (snap.exists()) userMap.set(id, docToObj(snap).fullName as string);
  }

  const result = logs.map((log) => ({
    ...log,
    adminUser: log.adminUserId
      ? { fullName: adminMap.get(log.adminUserId as string) ?? null }
      : null,
    user: log.userId
      ? { fullName: userMap.get(log.userId as string) ?? null }
      : null,
  }));

  return NextResponse.json(result);
}
