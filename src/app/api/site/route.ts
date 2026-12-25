import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";

export async function GET() {
  const siteInfo = await store.getSiteInfo();
  return NextResponse.json(siteInfo);
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权操作" }, { status: 401 });
  }
  try {
    const patch = await req.json();
    const updated = await store.updateSiteInfo(patch);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "保存失败" }, { status: 400 });
  }
}
