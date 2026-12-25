import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";

const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15 MB
const ALLOWED_MIME_PREFIXES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
];

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权上传" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "未检测到上传文件" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "文件体积不能超过 15MB" },
        { status: 400 }
      );
    }

    if (
      file.type &&
      !ALLOWED_MIME_PREFIXES.some((mime) => file.type.startsWith(mime))
    ) {
      return NextResponse.json(
        { error: "仅支持常见图片格式 (JPG/PNG/WebP/SVG) 或 PDF 文件" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const saved = await store.saveUploadedFile(file.name, buffer);

    return NextResponse.json(saved, { status: 201 });
  } catch {
    return NextResponse.json({ error: "文件上传失败" }, { status: 500 });
  }
}
