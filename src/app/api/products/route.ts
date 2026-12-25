import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { store } from "@/lib/storage";

export async function GET(req: NextRequest) {
  const includeDraft = req.nextUrl.searchParams.get("all") === "true";
  const authed = includeDraft ? await isAdminAuthenticated() : false;
  const products = await store.getProducts(!(includeDraft && authed));
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权操作" }, { status: 401 });
  }
  try {
    const body = await req.json();
    if (!body?.name || typeof body.name !== "string") {
      return NextResponse.json({ error: "产品名称不能为空" }, { status: 400 });
    }
    const created = await store.createProduct({
      name: body.name.trim(),
      modelCode: String(body.modelCode || "").trim(),
      category: String(body.category || "General").trim(),
      summary: String(body.summary || "").trim(),
      description: String(body.description || "").trim(),
      images: Array.isArray(body.images) ? body.images.filter(Boolean) : [],
      highlights: Array.isArray(body.highlights)
        ? body.highlights.map((x: string) => String(x).trim()).filter(Boolean)
        : [],
      specs: Array.isArray(body.specs)
        ? body.specs
            .filter((s: { label?: string; value?: string }) => s?.label && s?.value)
            .map((s: { label: string; value: string }) => ({
              label: String(s.label).trim(),
              value: String(s.value).trim(),
            }))
        : [],
      applications: Array.isArray(body.applications)
        ? body.applications.map((x: string) => String(x).trim()).filter(Boolean)
        : [],
      pdfUrl: body.pdfUrl ? String(body.pdfUrl).trim() : "",
      moq: body.moq ? String(body.moq).trim() : "",
      leadTime: body.leadTime ? String(body.leadTime).trim() : "",
      featured: Boolean(body.featured),
      published: body.published !== false,
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ error: "创建产品失败" }, { status: 400 });
  }
}
