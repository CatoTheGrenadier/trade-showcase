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
    const titleEn = String(body?.title || "").trim();
    const titleZh = String(body?.titleZh || "").trim();
    if ((!titleEn && !titleZh) || !body?.imageUrl) {
      return NextResponse.json(
        { error: "标题和图片不能为空" },
        { status: 400 }
      );
    }
    const category: GalleryCategory = VALID_CATEGORIES.includes(body.category)
      ? body.category
      : "factory";

    const item = await store.createGalleryItem({
      title: titleEn || titleZh,
      titleZh: titleZh || undefined,
      category,
      imageUrl: String(body.imageUrl).trim(),
      description: String(body.description || body.descriptionZh || "").trim(),
      descriptionZh: body.descriptionZh
        ? String(body.descriptionZh).trim()
        : undefined,
    });
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: "创建相册项失败" }, { status: 400 });
  }
}
