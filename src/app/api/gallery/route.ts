import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";
import { GalleryCategory } from "@/types";

const VALID_CATEGORIES: GalleryCategory[] = [
  "factory",
  "equipment",
  "certificate",
  "case",
];

export async function GET() {
  const gallery = await store.getGallery();
  return NextResponse.json(gallery);
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权操作" }, { status: 401 });
  }
  try {
    const body = await req.json();
    if (!body?.title || !body?.imageUrl) {
      return NextResponse.json(
        { error: "标题和图片不能为空" },
        { status: 400 }
      );
    }
    const category: GalleryCategory = VALID_CATEGORIES.includes(body.category)
      ? body.category
      : "factory";

    const item = await store.createGalleryItem({
      title: String(body.title).trim(),
      category,
      imageUrl: String(body.imageUrl).trim(),
      description: String(body.description || "").trim(),
    });
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: "创建相册项失败" }, { status: 400 });
  }
}
