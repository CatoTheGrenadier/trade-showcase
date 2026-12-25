"use client";

import { useMemo, useState } from "react";
import { Search, PackageOpen } from "lucide-react";
import { Product } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";
import { ProductCard } from "./ProductCard";

export function ProductCatalogClient({ products }: { products: Product[] }) {
  const { lang } = useLanguage();
  const t = getPublicDict(lang);

  const [selectedCategory, setSelectedCategory] = useState("__ALL__");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of products) {
      const key = p.category || p.categoryZh || "";
      if (key && !map.has(key)) {
        map.set(key, pickText(lang, p.category, p.categoryZh));
      }
    }
    return [
      { key: "__ALL__", label: t.products.allCategories },
      ...Array.from(map.entries()).map(([key, label]) => ({ key, label })),
    ];
  }, [products, lang, t.products.allCategories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catKey = p.category || p.categoryZh || "";
      const matchCat =
        selectedCategory === "__ALL__" || catKey === selectedCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.nameZh || "").toLowerCase().includes(q) ||
        p.modelCode.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.summaryZh || "").toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.categoryZh || "").toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, selectedCategory, query]);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                selectedCategory === cat.key
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.products.searchPlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-4 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">
          <PackageOpen className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-base font-semibold text-slate-700">
            {t.products.noMatchesTitle}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {t.products.noMatchesDesc}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
