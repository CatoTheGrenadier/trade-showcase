"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";
import { GalleryCategory, GalleryItem } from "@/types";
import { FileUploadButton } from "@/components/admin/FileUploadButton";

const CATEGORY_MAP: Record<GalleryCategory, string> = {
  factory: "工厂车间",
  equipment: "生产设备",
  certificate: "认证证书 (CE/ISO)",
  case: "合作案例",
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<GalleryCategory>("factory");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  async function loadGallery() {
    setLoading(true);
    try {
      const res = await fetch("/api/gallery");
      if (res.ok) setItems(await res.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGallery();
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!imageUrl) {
      alert("请先上传一张图片");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category, imageUrl, description }),
      });
      if (res.ok) {
        const created = await res.json();
        setItems((prev) => [created, ...prev]);
        setTitle("");
        setImageUrl("");
        setDescription("");
        showToast("相册图片已添加，前台实时可见！");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: GalleryItem) {
    if (!confirm(`确定删除「${item.title}」吗？`)) return;
    const res = await fetch(`/api/gallery/${item.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      showToast("已删除该相册项");
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">工厂与资质相册</h1>
        <p className="text-sm text-slate-500 mt-1">
          上传工厂实拍、核心设备、ISO/CE 认证证书与出口案例图，增强海外客户信任感。
        </p>
      </div>

      {toast && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
          {toast}
        </div>
      )}

      {/* Upload Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Plus className="h-4 w-4 text-blue-600" />
          添加新的工厂 / 资质图片
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              图片标题（建议英文）*
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. ISO 9001 Certificate / CNC Workshop"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              所属分类
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-blue-600 focus:outline-none"
            >
              {(Object.keys(CATEGORY_MAP) as GalleryCategory[]).map((key) => (
                <option key={key} value={key}>
                  {CATEGORY_MAP[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              上传图片 *
            </label>
            <div className="flex items-center gap-3">
              <FileUploadButton
                label={imageUrl ? "更换图片" : "选择本地图片"}
                onUploaded={(url) => setImageUrl(url)}
              />
              {imageUrl && (
                <div className="relative">
                  <img
                    src={imageUrl}
                    alt="预览"
                    className="h-10 w-14 rounded-lg object-cover border border-slate-200"
                  />
                  <button
                    type="button"
                    onClick={() => setImageUrl("")}
                    className="absolute -top-1.5 -right-1.5 rounded-full bg-red-600 p-0.5 text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            图片简要说明（可选）
          </label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="一句话补充设备产能、认证机构或合作背景..."
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition"
        >
          <Save className="h-4 w-4" />
          {saving ? "保存中..." : "添加到相册"}
        </button>
      </form>

      {/* Gallery Grid */}
      {loading ? (
        <div className="p-10 text-center text-sm text-slate-500">
          正在加载相册...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-md bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white">
                  {CATEGORY_MAP[item.category]}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-sm font-bold text-slate-900">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-1 text-xs text-slate-500 flex-1">
                    {item.description}
                  </p>
                )}
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => handleDelete(item)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    删除
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
