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
    const nameEn = String(body?.name || "").trim();
    const nameZh = String(body?.nameZh || "").trim();
    if (!nameEn && !nameZh) {
      return NextResponse.json(
        { error: "产品名称不能为空（请至少填写中文或英文名称）" },
        { status: 400 }
      );
    }

    const created = await store.createProduct({
      name: nameEn || nameZh,
      nameZh: nameZh || undefined,
      modelCode: String(body.modelCode || "").trim(),
      category: String(body.category || body.categoryZh || "General").trim(),
      categoryZh: body.categoryZh ? String(body.categoryZh).trim() : undefined,
      summary: String(body.summary || body.summaryZh || "").trim(),
      summaryZh: body.summaryZh ? String(body.summaryZh).trim() : undefined,
      description: String(body.description || body.descriptionZh || "").trim(),
      descriptionZh: body.descriptionZh
        ? String(body.descriptionZh).trim()
        : undefined,
      images: Array.isArray(body.images) ? body.images.filter(Boolean) : [],
      highlights: Array.isArray(body.highlights)
        ? body.highlights.map((x: string) => String(x).trim()).filter(Boolean)
        : [],
      highlightsZh: Array.isArray(body.highlightsZh)
        ? body.highlightsZh.map((x: string) => String(x).trim()).filter(Boolean)
        : undefined,
      specs: Array.isArray(body.specs)
        ? body.specs
            .filter(
              (s: {
                label?: string;
                labelZh?: string;
                value?: string;
                valueZh?: string;
              }) => (s?.label || s?.labelZh) && (s?.value || s?.valueZh)
            )
            .map(
              (s: {
                label?: string;
                labelZh?: string;
                value?: string;
                valueZh?: string;
              }) => ({
                label: String(s.label || s.labelZh || "").trim(),
                labelZh: s.labelZh ? String(s.labelZh).trim() : undefined,
                value: String(s.value || s.valueZh || "").trim(),
                valueZh: s.valueZh ? String(s.valueZh).trim() : undefined,
              })
            )
        : [],
      applications: Array.isArray(body.applications)
        ? body.applications.map((x: string) => String(x).trim()).filter(Boolean)
        : [],
      applicationsZh: Array.isArray(body.applicationsZh)
        ? body.applicationsZh
            .map((x: string) => String(x).trim())
            .filter(Boolean)
        : undefined,
      pdfUrl: body.pdfUrl ? String(body.pdfUrl).trim() : "",
      moq: body.moq ? String(body.moq).trim() : "",
      moqZh: body.moqZh ? String(body.moqZh).trim() : undefined,
      leadTime: body.leadTime ? String(body.leadTime).trim() : "",
      leadTimeZh: body.leadTimeZh ? String(body.leadTimeZh).trim() : undefined,
      featured: Boolean(body.featured),
      published: body.published !== false,
    });
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ error: "创建产品失败" }, { status: 400 });
  }
}
