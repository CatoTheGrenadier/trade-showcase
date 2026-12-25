"use client";

import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { GalleryCategory, GalleryItem } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";

const TAB_KEYS: Array<"all" | GalleryCategory> = [
  "all",
  "factory",
  "equipment",
  "certificate",
  "case",
];

export function FactoryGalleryClient({ items }: { items: GalleryItem[] }) {
  const { lang } = useLanguage();
  const t = getPublicDict(lang);

  const [activeTab, setActiveTab] = useState<"all" | GalleryCategory>("all");
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const filtered =
    activeTab === "all"
      ? items
      : items.filter((item) => item.category === activeTab);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {TAB_KEYS.map((key) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeTab === key
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t.factory.tabs[key]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => {
          const title = pickText(lang, item.title, item.titleZh);
          const desc = pickText(lang, item.description, item.descriptionZh);
          return (
            <div
              key={item.id}
              onClick={() => setPreviewItem(item)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 rounded-md bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {t.factory.tabs[item.category]}
                </span>
                <span className="absolute bottom-3 right-3 rounded-full bg-white/90 p-2 text-slate-700 opacity-0 group-hover:opacity-100 transition shadow">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-slate-900">{title}</h3>
                {desc && (
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {desc}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {previewItem && (
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl bg-slate-900 overflow-hidden shadow-2xl border border-slate-700"
          >
            <button
              onClick={() => setPreviewItem(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/80"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={previewItem.imageUrl}
                alt={pickText(lang, previewItem.title, previewItem.titleZh)}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 text-white">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                {t.factory.tabs[previewItem.category]}
              </span>
              <h4 className="mt-1 text-lg font-bold">
                {pickText(lang, previewItem.title, previewItem.titleZh)}
              </h4>
              {pickText(
                lang,
                previewItem.description,
                previewItem.descriptionZh
              ) && (
                <p className="mt-1 text-sm text-slate-300">
                  {pickText(
                    lang,
                    previewItem.description,
                    previewItem.descriptionZh
                  )}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
