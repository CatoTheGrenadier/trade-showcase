import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";
import { InquiryStatus } from "@/types";

const VALID_STATUSES: InquiryStatus[] = ["new", "contacted", "archived"];

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权操作" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const body = await req.json();
    if (!VALID_STATUSES.includes(body?.status)) {
      return NextResponse.json({ error: "无效状态" }, { status: 400 });
    }
    const updated = await store.updateInquiryStatus(id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "未找到该询盘" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "更新失败" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权操作" }, { status: 401 });
  }
  const { id } = await params;
  const ok = await store.deleteInquiry(id);
  if (!ok) {
    return NextResponse.json({ error: "未找到该询盘" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
