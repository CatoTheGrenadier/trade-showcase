import { store } from "@/lib/storage";
import { FactoryGalleryClient } from "@/components/public/FactoryGalleryClient";

export const dynamic = "force-dynamic";

export default async function FactoryPage() {
  const [siteInfo, gallery] = await Promise.all([
    store.getSiteInfo(),
    store.getGallery(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Factory Strength &amp; Trust Signals
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
          {siteInfo.aboutTitle}
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          {siteInfo.aboutDescription}
        </p>
      </div>

      <FactoryGalleryClient items={gallery} />
    </div>
  );
}
