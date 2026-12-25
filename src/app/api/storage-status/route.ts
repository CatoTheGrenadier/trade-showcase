import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权访问" }, { status: 401 });
  }
  const backend = await store.getStorageBackend();
  return NextResponse.json({ backend });
}
