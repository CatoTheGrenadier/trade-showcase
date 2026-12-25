import { store } from "@/lib/storage";
import { getServerLang } from "@/lib/i18n/server";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { ContactClient } from "@/components/public/ContactClient";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [lang, siteInfo] = await Promise.all([
    getServerLang(),
    store.getSiteInfo(),
  ]);
  const t = getPublicDict(lang);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          {t.contact.eyebrow}
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.contact.title}
        </h1>
        <p className="mt-3 text-base text-slate-600">{t.contact.subtitle}</p>
      </div>

      <ContactClient siteInfo={siteInfo} />
    </div>
  );
}
