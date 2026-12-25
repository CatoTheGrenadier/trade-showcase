"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, X } from "lucide-react";
import { GalleryCategory, GalleryItem } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getAdminDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";
import { FileUploadButton } from "@/components/admin/FileUploadButton";

const CATEGORY_KEYS: GalleryCategory[] = [
  "factory",
  "equipment",
  "certificate",
  "case",
];

export default function AdminGalleryPage() {
  const { lang } = useLanguage();
  const t = getAdminDict(lang);

  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [titleZh, setTitleZh] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<GalleryCategory>("factory");
  const [imageUrl, setImageUrl] = useState("");
  const [descriptionZh, setDescriptionZh] = useState("");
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
      alert(t.gallery.alertNoImage);
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim() || titleZh.trim(),
          titleZh: titleZh.trim(),
          category,
          imageUrl,
          description: description.trim() || descriptionZh.trim(),
          descriptionZh: descriptionZh.trim(),
        }),
      });
      if (res.ok) {
        const created = await res.json();
        setItems((prev) => [created, ...prev]);
        setTitle("");
        setTitleZh("");
        setImageUrl("");
        setDescription("");
        setDescriptionZh("");
        showToast(t.gallery.toastAdded);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: GalleryItem) {
    const displayTitle = pickText(lang, item.title, item.titleZh);
    if (!confirm(t.gallery.confirmDelete(displayTitle))) return;
    const res = await fetch(`/api/gallery/${item.id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== item.id));
      showToast(t.gallery.toastDeleted);
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t.gallery.title}</h1>
        <p className="text-sm text-slate-500 mt-1">{t.gallery.subtitle}</p>
      </div>

      {toast && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
          {toast}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4"
      >
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Plus className="h-4 w-4 text-blue-600" />
          {t.gallery.addTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.gallery.titleZh}
            </label>
            <input
              required={!title.trim()}
              value={titleZh}
              onChange={(e) => setTitleZh(e.target.value)}
              placeholder="例如：五轴 CNC 自动化车间"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.gallery.titleEn}
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 5-Axis CNC Automated Workshop"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.gallery.category}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-blue-600 focus:outline-none"
            >
              {CATEGORY_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t.gallery.categories[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.gallery.uploadLabel}
            </label>
            <div className="flex items-center gap-3">
              <FileUploadButton
                label={imageUrl ? t.gallery.replaceImage : t.gallery.chooseImage}
                onUploaded={(url) => setImageUrl(url)}
              />
              {imageUrl && (
                <div className="relative">
                  <img
                    src={imageUrl}
                    alt="preview"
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

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.gallery.descZh}
            </label>
            <input
              value={descriptionZh}
              onChange={(e) => setDescriptionZh(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.gallery.descEn}
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition"
        >
          <Save className="h-4 w-4" />
          {saving ? t.gallery.saving : t.gallery.submit}
        </button>
      </form>

      {loading ? (
        <div className="p-10 text-center text-sm text-slate-500">
          {t.gallery.loading}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => {
            const displayTitle = pickText(lang, item.title, item.titleZh);
            const displayDesc = pickText(
              lang,
              item.description,
              item.descriptionZh
            );
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={displayTitle}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white">
                    {t.gallery.categories[item.category]}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-sm font-bold text-slate-900">
                    {displayTitle}
                  </h3>
                  {displayDesc && (
                    <p className="mt-1 text-xs text-slate-500 flex-1">
                      {displayDesc}
                    </p>
                  )}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => handleDelete(item)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {t.gallery.delete}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
