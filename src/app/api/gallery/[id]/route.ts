import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权操作" }, { status: 401 });
  }
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await store.updateGalleryItem(id, body);
    if (!updated) {
      return NextResponse.json({ error: "未找到该相册项" }, { status: 404 });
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
  const ok = await store.deleteGalleryItem(id);
  if (!ok) {
    return NextResponse.json({ error: "未找到该相册项" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
