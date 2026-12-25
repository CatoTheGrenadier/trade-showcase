import { notFound } from "next/navigation";
import { store } from "@/lib/storage";
import { ProductDetailClient } from "@/components/public/ProductDetailClient";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, siteInfo] = await Promise.all([
    store.getProductById(id),
    store.getSiteInfo(),
  ]);

  if (!product || !product.published) {
    notFound();
  }

  return <ProductDetailClient product={product} siteInfo={siteInfo} />;
}
