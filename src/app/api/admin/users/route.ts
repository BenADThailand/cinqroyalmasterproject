import { NextResponse } from "next/server";
import { col, queryToArray, docToObj, query, orderBy, getDocs } from "@/lib/db";

export async function GET() {
  const usersSnap = await getDocs(query(col("users"), orderBy("createdAt", "desc")));
  const users = queryToArray(usersSnap);

  // Fetch passport keys for all users
  const pkSnap = await getDocs(col("passportKeys"));
  const pkByUser = new Map<string, string>();
  for (const d of pkSnap.docs) {
    const pk = docToObj(d);
    pkByUser.set(pk.userId as string, pk.keyCode as string);
  }

  const result = users.map((user) => ({
    ...user,
    passportKey: pkByUser.has(user.id) ? { keyCode: pkByUser.get(user.id) } : null,
  }));

  return NextResponse.json(result);
}
