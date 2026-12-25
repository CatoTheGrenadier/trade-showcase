import { store } from "@/lib/storage";
import { getServerLang } from "@/lib/i18n/server";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { ProductCatalogClient } from "@/components/public/ProductCatalogClient";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [lang, products] = await Promise.all([
    getServerLang(),
    store.getProducts(true),
  ]);
  const t = getPublicDict(lang);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          {t.products.eyebrow}
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.products.title}
        </h1>
        <p className="mt-3 text-base text-slate-600">{t.products.subtitle}</p>
      </div>

      <ProductCatalogClient products={products} />
    </div>
  );
}
