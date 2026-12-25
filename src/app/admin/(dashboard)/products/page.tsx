"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Star,
  X,
  Save,
  FileText,
  ArrowUp,
} from "lucide-react";
import { Product, ProductSpec } from "@/types";
import { FileUploadButton } from "@/components/admin/FileUploadButton";

interface ProductFormState {
  id?: string;
  name: string;
  modelCode: string;
  category: string;
  summary: string;
  description: string;
  images: string[];
  highlights: string[];
  specs: ProductSpec[];
  applicationsText: string;
  pdfUrl: string;
  moq: string;
  leadTime: string;
  featured: boolean;
  published: boolean;
}

function emptyForm(): ProductFormState {
  return {
    name: "",
    modelCode: "",
    category: "Hydraulic Components",
    summary: "",
    description: "",
    images: [],
    highlights: [""],
    specs: [{ label: "Material", value: "" }],
    applicationsText: "",
    pdfUrl: "",
    moq: "",
    leadTime: "",
    featured: true,
    published: true,
  };
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ProductFormState>(emptyForm());
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  async function loadProducts() {
    setLoading(true);
    try {
      const res = await fetch("/api/products?all=true");
      if (res.ok) setProducts(await res.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  function openCreate() {
    setForm(emptyForm());
    setModalOpen(true);
  }

  function openEdit(p: Product) {
    setForm({
      id: p.id,
      name: p.name,
      modelCode: p.modelCode,
      category: p.category,
      summary: p.summary,
      description: p.description,
      images: p.images.length ? [...p.images] : [],
      highlights: p.highlights.length ? [...p.highlights] : [""],
      specs: p.specs.length ? p.specs.map((s) => ({ ...s })) : [{ label: "", value: "" }],
      applicationsText: p.applications.join(", "),
      pdfUrl: p.pdfUrl || "",
      moq: p.moq || "",
      leadTime: p.leadTime || "",
      featured: p.featured,
      published: p.published,
    });
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        modelCode: form.modelCode,
        category: form.category,
        summary: form.summary,
        description: form.description,
        images: form.images,
        highlights: form.highlights.map((h) => h.trim()).filter(Boolean),
        specs: form.specs.filter((s) => s.label.trim() && s.value.trim()),
        applications: form.applicationsText
          .split(/[,，\n]/)
          .map((s) => s.trim())
          .filter(Boolean),
        pdfUrl: form.pdfUrl,
        moq: form.moq,
        leadTime: form.leadTime,
        featured: form.featured,
        published: form.published,
      };

      const url = form.id ? `/api/products/${form.id}` : "/api/products";
      const method = form.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "保存失败");
        return;
      }

      setModalOpen(false);
      await loadProducts();
      showToast(form.id ? "产品信息已更新，前台实时生效！" : "新产品已添加成功！");
    } finally {
      setSaving(false);
    }
  }

  async function toggleField(p: Product, field: "published" | "featured") {
    const res = await fetch(`/api/products/${p.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !p[field] }),
    });
    if (res.ok) {
      const updated = await res.json();
      setProducts((prev) => prev.map((x) => (x.id === p.id ? updated : x)));
    }
  }

  async function handleDelete(p: Product) {
    if (!confirm(`确定删除产品「${p.name}」吗？`)) return;
    const res = await fetch(`/api/products/${p.id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((x) => x.id !== p.id));
      showToast("产品已删除");
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">产品管理</h1>
          <p className="text-sm text-slate-500 mt-1">
            管理外贸展示站的所有产品、高清图片、核心卖点、技术参数表与 PDF 规格书。
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 shadow-sm transition"
        >
          <Plus className="h-4 w-4" />
          新增产品
        </button>
      </div>

      {toast && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
          {toast}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl bg-white p-12 text-center text-sm text-slate-500 border border-slate-200">
          加载产品列表中...
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center"
            >
              <img
                src={p.images[0] || "/demo/product-cnc.svg"}
                alt={p.name}
                className="h-24 w-32 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-50"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-slate-900">
                    {p.name}
                  </span>
                  {p.modelCode && (
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                      {p.modelCode}
                    </span>
                  )}
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                    {p.category}
                  </span>
                  {!p.published && (
                    <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
                      已下架
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                  {p.summary}
                </p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
                  <span>图片 {p.images.length} 张</span>
                  <span>卖点 {p.highlights.length} 条</span>
                  <span>参数 {p.specs.length} 项</span>
                  {p.pdfUrl && <span className="text-blue-600">已附 PDF</span>}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleField(p, "featured")}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                    p.featured
                      ? "bg-amber-50 border-amber-200 text-amber-700"
                      : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                  }`}
                  title="是否在首页精选区展示"
                >
                  <Star className="h-3.5 w-3.5" />
                  {p.featured ? "首页精选" : "设为精选"}
                </button>
                <button
                  onClick={() => toggleField(p, "published")}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  {p.published ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> 下架
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> 上架
                    </>
                  )}
                </button>
                <button
                  onClick={() => openEdit(p)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  编辑
                </button>
                <button
                  onClick={() => handleDelete(p)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  title="删除"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white shrink-0">
              <h2 className="text-lg font-bold">
                {form.id ? "编辑产品信息" : "新增外贸产品"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-300 hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="flex-1 overflow-y-auto p-6 space-y-6"
            >
              {/* Basic Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    产品名称（建议填英文，供海外客户查看）*
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. High-Pressure Hydraulic Manifold Block"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    型号编码 (Model Code)
                  </label>
                  <input
                    value={form.modelCode}
                    onChange={(e) =>
                      setForm({ ...form, modelCode: e.target.value })
                    }
                    placeholder="e.g. AP-HM420"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    产品分类 (Category)
                  </label>
                  <input
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    placeholder="e.g. Industrial Valves"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    起订量 (MOQ)
                  </label>
                  <input
                    value={form.moq}
                    onChange={(e) => setForm({ ...form, moq: e.target.value })}
                    placeholder="e.g. 50 Pieces"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    常规交期 (Lead Time)
                  </label>
                  <input
                    value={form.leadTime}
                    onChange={(e) =>
                      setForm({ ...form, leadTime: e.target.value })
                    }
                    placeholder="e.g. 15–20 Days"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Images */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700">
                    产品高清图片（第一张将作为列表封面图）
                  </label>
                  <FileUploadButton
                    label="上传产品图"
                    onUploaded={(url) =>
                      setForm((prev) => ({
                        ...prev,
                        images: [...prev.images, url],
                      }))
                    }
                  />
                </div>
                {form.images.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs text-slate-400">
                    暂未上传图片，点击右上角「上传产品图」添加本地照片
                  </p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {form.images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative group rounded-xl border border-slate-200 overflow-hidden bg-slate-50"
                      >
                        <img
                          src={img}
                          alt=""
                          className="aspect-[4/3] w-full object-cover"
                        />
                        {idx === 0 && (
                          <span className="absolute top-1.5 left-1.5 rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                            封面
                          </span>
                        )}
                        <div className="absolute top-1.5 right-1.5 flex gap-1">
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setForm((prev) => {
                                  const next = [...prev.images];
                                  const [picked] = next.splice(idx, 1);
                                  next.unshift(picked);
                                  return { ...prev, images: next };
                                })
                              }
                              className="rounded bg-slate-900/80 p-1 text-white hover:bg-blue-600"
                              title="设为封面"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                images: prev.images.filter((_, i) => i !== idx),
                              }))
                            }
                            className="rounded bg-red-600/90 p-1 text-white hover:bg-red-700"
                            title="移除图片"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Summary & Description */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    一句话简介 (Summary)
                  </label>
                  <textarea
                    rows={2}
                    value={form.summary}
                    onChange={(e) =>
                      setForm({ ...form, summary: e.target.value })
                    }
                    placeholder="展示在产品列表卡片和详情页标题下方..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    详细说明 (Overview)
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="产品工艺、材质、质检标准等详细介绍..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Highlights */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700">
                    核心卖点（建议 3~5 条）
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, highlights: [...form.highlights, ""] })
                    }
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    + 添加一条卖点
                  </button>
                </div>
                <div className="space-y-2">
                  {form.highlights.map((item, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        value={item}
                        onChange={(e) => {
                          const next = [...form.highlights];
                          next[idx] = e.target.value;
                          setForm({ ...form, highlights: next });
                        }}
                        placeholder={`卖点 ${idx + 1}`}
                        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            highlights: form.highlights.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="rounded-lg border border-slate-200 px-2.5 text-slate-400 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specs */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700">
                    技术参数表 (Specifications)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        specs: [...form.specs, { label: "", value: "" }],
                      })
                    }
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    + 添加参数行
                  </button>
                </div>
                <div className="space-y-2">
                  {form.specs.map((spec, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2">
                      <input
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        placeholder="参数名 (如 Material)"
                        className="col-span-5 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                      />
                      <input
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        placeholder="参数值 (如 SS316L)"
                        className="col-span-6 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            specs: form.specs.filter((_, i) => i !== idx),
                          })
                        }
                        className="col-span-1 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications & PDF */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    应用场景（用逗号分隔）
                  </label>
                  <input
                    value={form.applicationsText}
                    onChange={(e) =>
                      setForm({ ...form, applicationsText: e.target.value })
                    }
                    placeholder="Construction, Robotics, Marine"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    产品 PDF 规格书（可选，不传也可前台一键打印导出）
                  </label>
                  <div className="flex items-center gap-2">
                    <FileUploadButton
                      accept="application/pdf"
                      label={form.pdfUrl ? "重新上传 PDF" : "上传 PDF 文件"}
                      onUploaded={(url) => setForm({ ...form, pdfUrl: url })}
                    />
                    {form.pdfUrl && (
                      <a
                        href={form.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                      >
                        <FileText className="h-4 w-4" />
                        查看已传 PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-100">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) =>
                      setForm({ ...form, published: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  立即在前台发布展示
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  推荐到首页精选产品区
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  {saving ? "保存中..." : "保存产品"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
