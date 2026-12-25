import { store } from "@/lib/storage";
import { getServerLang } from "@/lib/i18n/server";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";
import { FactoryGalleryClient } from "@/components/public/FactoryGalleryClient";

export const dynamic = "force-dynamic";

export default async function FactoryPage() {
  const [lang, siteInfo, gallery] = await Promise.all([
    getServerLang(),
    store.getSiteInfo(),
    store.getGallery(),
  ]);
  const t = getPublicDict(lang);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          {t.factory.eyebrow}
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
          {pickText(lang, siteInfo.aboutTitle, siteInfo.aboutTitleZh)}
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          {pickText(lang, siteInfo.aboutDescription, siteInfo.aboutDescriptionZh)}
        </p>
      </div>

      <FactoryGalleryClient items={gallery} />
    </div>
  );
}
