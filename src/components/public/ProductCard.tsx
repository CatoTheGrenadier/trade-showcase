"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Product } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickList, pickText } from "@/lib/i18n/types";

export function ProductCard({ product }: { product: Product }) {
  const { lang } = useLanguage();
  const t = getPublicDict(lang);

  const cover = product.images[0] || "/demo/product-cnc.svg";
  const name = pickText(lang, product.name, product.nameZh);
  const category = pickText(lang, product.category, product.categoryZh);
  const summary = pickText(lang, product.summary, product.summaryZh);
  const highlights = pickList(lang, product.highlights, product.highlightsZh);

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-emerald-400 transition duration-200"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white border-b border-slate-100 p-3">
        <img
          src={cover}
          alt={name}
          className="h-full w-full object-contain group-hover:scale-105 transition duration-300"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="rounded-md bg-emerald-800/90 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {category}
          </span>
          {product.modelCode && (
            <span className="rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-emerald-800 shadow-sm border border-emerald-100">
              {product.modelCode}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition line-clamp-2">
          {name}
        </h3>
        <p className="mt-2 text-sm text-slate-600 line-clamp-2">{summary}</p>

        {highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
            {highlights.slice(0, 2).map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-600"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between text-sm font-semibold text-emerald-700">
          <span>{t.products.viewSpecs}</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
        </div>
      </div>
    </Link>
  );
}
