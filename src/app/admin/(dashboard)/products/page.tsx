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
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getAdminDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";
import { FileUploadButton } from "@/components/admin/FileUploadButton";

interface ProductFormState {
  id?: string;
  name: string;
  nameZh: string;
  modelCode: string;
  category: string;
  categoryZh: string;
  summary: string;
  summaryZh: string;
  description: string;
  descriptionZh: string;
  images: string[];
  highlights: string[];
  highlightsZh: string[];
  specs: ProductSpec[];
  applicationsText: string;
  applicationsZhText: string;
  pdfUrl: string;
  moq: string;
  moqZh: string;
  leadTime: string;
  leadTimeZh: string;
  featured: boolean;
  published: boolean;
}

function emptyForm(): ProductFormState {
  return {
    name: "",
    nameZh: "",
    modelCode: "",
    category: "Hydraulic Components",
    categoryZh: "液压核心部件",
    summary: "",
    summaryZh: "",
    description: "",
    descriptionZh: "",
    images: [],
    highlights: [""],
    highlightsZh: [""],
    specs: [{ label: "Material", labelZh: "材质", value: "", valueZh: "" }],
    applicationsText: "",
    applicationsZhText: "",
    pdfUrl: "",
    moq: "",
    moqZh: "",
    leadTime: "",
    leadTimeZh: "",
    featured: true,
    published: true,
  };
}

export default function AdminProductsPage() {
  const { lang } = useLanguage();
  const t = getAdminDict(lang);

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
      nameZh: p.nameZh || "",
      modelCode: p.modelCode,
      category: p.category,
      categoryZh: p.categoryZh || "",
      summary: p.summary,
      summaryZh: p.summaryZh || "",
      description: p.description,
      descriptionZh: p.descriptionZh || "",
      images: p.images.length ? [...p.images] : [],
      highlights: p.highlights.length ? [...p.highlights] : [""],
      highlightsZh:
        p.highlightsZh && p.highlightsZh.length ? [...p.highlightsZh] : [""],
      specs: p.specs.length
        ? p.specs.map((s) => ({
            label: s.label,
            labelZh: s.labelZh || "",
            value: s.value,
            valueZh: s.valueZh || "",
          }))
        : [{ label: "", labelZh: "", value: "", valueZh: "" }],
      applicationsText: p.applications.join(", "),
      applicationsZhText: (p.applicationsZh || []).join("，"),
      pdfUrl: p.pdfUrl || "",
      moq: p.moq || "",
      moqZh: p.moqZh || "",
      leadTime: p.leadTime || "",
      leadTimeZh: p.leadTimeZh || "",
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
        name: form.name.trim() || form.nameZh.trim(),
        nameZh: form.nameZh.trim(),
        modelCode: form.modelCode,
        category: form.category.trim() || form.categoryZh.trim(),
        categoryZh: form.categoryZh.trim(),
        summary: form.summary.trim() || form.summaryZh.trim(),
        summaryZh: form.summaryZh.trim(),
        description: form.description.trim() || form.descriptionZh.trim(),
        descriptionZh: form.descriptionZh.trim(),
        images: form.images,
        highlights: form.highlights.map((h) => h.trim()).filter(Boolean),
        highlightsZh: form.highlightsZh.map((h) => h.trim()).filter(Boolean),
        specs: form.specs
          .filter(
            (s) =>
              (s.label.trim() || (s.labelZh || "").trim()) &&
              (s.value.trim() || (s.valueZh || "").trim())
          )
          .map((s) => ({
            label: s.label.trim() || (s.labelZh || "").trim(),
            labelZh: (s.labelZh || "").trim(),
            value: s.value.trim() || (s.valueZh || "").trim(),
            valueZh: (s.valueZh || "").trim(),
          })),
        applications: form.applicationsText
          .split(/[,，\n]/)
          .map((s) => s.trim())
          .filter(Boolean),
        applicationsZh: form.applicationsZhText
          .split(/[,，\n]/)
          .map((s) => s.trim())
          .filter(Boolean),
        pdfUrl: form.pdfUrl,
        moq: form.moq.trim() || form.moqZh.trim(),
        moqZh: form.moqZh.trim(),
        leadTime: form.leadTime.trim() || form.leadTimeZh.trim(),
        leadTimeZh: form.leadTimeZh.trim(),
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
        alert(err.error || "Save failed");
        return;
      }

      setModalOpen(false);
      await loadProducts();
      showToast(form.id ? t.products.toastUpdated : t.products.toastCreated);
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
    const displayName = pickText(lang, p.name, p.nameZh);
    if (!confirm(t.products.confirmDelete(displayName))) return;
    const res = await fetch(`/api/products/${p.id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((x) => x.id !== p.id));
      showToast(t.products.toastDeleted);
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {t.products.title}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{t.products.subtitle}</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 shadow-sm transition"
        >
          <Plus className="h-4 w-4" />
          {t.products.addBtn}
        </button>
      </div>

      {toast && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
          {toast}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl bg-white p-12 text-center text-sm text-slate-500 border border-slate-200">
          {t.products.loading}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {products.map((p) => {
            const displayName = pickText(lang, p.name, p.nameZh);
            const displayCategory = pickText(lang, p.category, p.categoryZh);
            const displaySummary = pickText(lang, p.summary, p.summaryZh);
            return (
              <div
                key={p.id}
                className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center"
              >
                <img
                  src={p.images[0] || "/demo/product-cnc.svg"}
                  alt={displayName}
                  className="h-24 w-32 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-50"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-slate-900">
                      {displayName}
                    </span>
                    {p.modelCode && (
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                        {p.modelCode}
                      </span>
                    )}
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                      {displayCategory}
                    </span>
                    {!p.published && (
                      <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
                        {t.products.draftBadge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {displaySummary}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
                    <span>
                      {t.products.imagesCount} {p.images.length}
                    </span>
                    <span>
                      {t.products.highlightsCount}{" "}
                      {Math.max(p.highlights.length, p.highlightsZh?.length || 0)}
                    </span>
                    <span>
                      {t.products.specsCount} {p.specs.length}
                    </span>
                    {p.pdfUrl && (
                      <span className="text-blue-600">{t.products.hasPdf}</span>
                    )}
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
                  >
                    <Star className="h-3.5 w-3.5" />
                    {p.featured ? t.products.featured : t.products.setFeatured}
                  </button>
                  <button
                    onClick={() => toggleField(p, "published")}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    {p.published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />{" "}
                        {t.products.unpublish}
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> {t.products.publish}
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => openEdit(p)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {t.products.edit}
                  </button>
                  <button
                    onClick={() => handleDelete(p)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    title={t.products.delete}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white shrink-0">
              <h2 className="text-lg font-bold">
                {form.id ? t.products.modalEditTitle : t.products.modalCreateTitle}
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
              {/* Basic Bilingual Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.nameZh}
                  </label>
                  <input
                    required={!form.name.trim()}
                    value={form.nameZh}
                    onChange={(e) =>
                      setForm({ ...form, nameZh: e.target.value })
                    }
                    placeholder="例如：高压精密液压阀块"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.nameEn}
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. High-Pressure Hydraulic Manifold Block"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.categoryZh}
                  </label>
                  <input
                    value={form.categoryZh}
                    onChange={(e) =>
                      setForm({ ...form, categoryZh: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.categoryEn}
                  </label>
                  <input
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.modelCode}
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
                    {t.products.moqZh}
                  </label>
                  <input
                    value={form.moqZh}
                    onChange={(e) =>
                      setForm({ ...form, moqZh: e.target.value })
                    }
                    placeholder="例如：50 件起订"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.moqEn}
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
                    {t.products.leadTimeZh}
                  </label>
                  <input
                    value={form.leadTimeZh}
                    onChange={(e) =>
                      setForm({ ...form, leadTimeZh: e.target.value })
                    }
                    placeholder="例如：15–20 天"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.leadTimeEn}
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
                    {t.products.imagesLabel}
                  </label>
                  <FileUploadButton
                    label={t.products.uploadImage}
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
                    {t.products.noImages}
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
                            {t.products.coverBadge}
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
                              title={t.products.setCover}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.summaryZh}
                  </label>
                  <textarea
                    rows={2}
                    value={form.summaryZh}
                    onChange={(e) =>
                      setForm({ ...form, summaryZh: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.summaryEn}
                  </label>
                  <textarea
                    rows={2}
                    value={form.summary}
                    onChange={(e) =>
                      setForm({ ...form, summary: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.descZh}
                  </label>
                  <textarea
                    rows={3}
                    value={form.descriptionZh}
                    onChange={(e) =>
                      setForm({ ...form, descriptionZh: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.descEn}
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Highlights ZH & EN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      {t.products.highlightsZh}
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          highlightsZh: [...form.highlightsZh, ""],
                        })
                      }
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      {t.products.addHighlight}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {form.highlightsZh.map((item, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          value={item}
                          onChange={(e) => {
                            const next = [...form.highlightsZh];
                            next[idx] = e.target.value;
                            setForm({ ...form, highlightsZh: next });
                          }}
                          className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm({
                              ...form,
                              highlightsZh: form.highlightsZh.filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          className="rounded-lg border border-slate-200 px-2 text-slate-400 hover:text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      {t.products.highlightsEn}
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          highlights: [...form.highlights, ""],
                        })
                      }
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      {t.products.addHighlight}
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
                          className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-blue-600 focus:outline-none"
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
                          className="rounded-lg border border-slate-200 px-2 text-slate-400 hover:text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Specs */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700">
                    {t.products.specsLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        specs: [
                          ...form.specs,
                          { label: "", labelZh: "", value: "", valueZh: "" },
                        ],
                      })
                    }
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    {t.products.addSpec}
                  </button>
                </div>
                <div className="space-y-2">
                  {form.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 gap-2 rounded-xl bg-slate-50 p-2 border border-slate-200"
                    >
                      <input
                        value={spec.labelZh || ""}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], labelZh: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        placeholder={t.products.specLabelZh}
                        className="col-span-5 sm:col-span-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        value={spec.valueZh || ""}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], valueZh: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        placeholder={t.products.specValueZh}
                        className="col-span-6 sm:col-span-3 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        value={spec.label}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        placeholder={t.products.specLabelEn}
                        className="col-span-5 sm:col-span-3 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        value={spec.value}
                        onChange={(e) => {
                          const next = [...form.specs];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setForm({ ...form, specs: next });
                        }}
                        placeholder={t.products.specValueEn}
                        className="col-span-6 sm:col-span-3 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            specs: form.specs.filter((_, i) => i !== idx),
                          })
                        }
                        className="col-span-1 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-red-600"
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
                    {t.products.appsZh}
                  </label>
                  <input
                    value={form.applicationsZhText}
                    onChange={(e) =>
                      setForm({ ...form, applicationsZhText: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.appsEn}
                  </label>
                  <input
                    value={form.applicationsText}
                    onChange={(e) =>
                      setForm({ ...form, applicationsText: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.products.pdfLabel}
                  </label>
                  <div className="flex items-center gap-3">
                    <FileUploadButton
                      accept="application/pdf"
                      label={
                        form.pdfUrl
                          ? t.products.reuploadPdf
                          : t.products.uploadPdf
                      }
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
                        {t.products.viewPdf}
                      </a>
                    )}
                  </div>
                </div>
              </div>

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
                  {t.products.publishNow}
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
                  {t.products.featureHome}
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  {t.products.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  {saving ? t.products.saving : t.products.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
