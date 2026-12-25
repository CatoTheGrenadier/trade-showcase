import { store } from "@/lib/storage";
import { ProductCatalogClient } from "@/components/public/ProductCatalogClient";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await store.getProducts(true);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Product Catalog
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
          Industrial Products &amp; Custom Solutions
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Filter by product category or search by model code. Click any item to
          inspect full specifications, download spec sheets, or request a quote.
        </p>
      </div>

      <ProductCatalogClient products={products} />
    </div>
  );
}
