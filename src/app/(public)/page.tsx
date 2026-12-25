import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  CheckCircle2,
  Factory,
  MessageCircle,
  Mail,
} from "lucide-react";
import { store } from "@/lib/storage";
import { getServerLang } from "@/lib/i18n/server";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";
import { ProductCard } from "@/components/public/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [lang, siteInfo, products, gallery] = await Promise.all([
    getServerLang(),
    store.getSiteInfo(),
    store.getProducts(true),
    store.getGallery(),
  ]);

  const t = getPublicDict(lang);
  const companyName = pickText(lang, siteInfo.companyName, siteInfo.companyNameZh);
  const tagline = pickText(lang, siteInfo.tagline, siteInfo.taglineZh);
  const heroTitle = pickText(lang, siteInfo.heroTitle, siteInfo.heroTitleZh);
  const heroSubtitle = pickText(
    lang,
    siteInfo.heroSubtitle,
    siteInfo.heroSubtitleZh
  );
  const aboutTitle = pickText(lang, siteInfo.aboutTitle, siteInfo.aboutTitleZh);
  const aboutDesc = pickText(
    lang,
    siteInfo.aboutDescription,
    siteInfo.aboutDescriptionZh
  );

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);
  const highlightGallery = gallery.slice(0, 4);
  const cleanWhatsapp = siteInfo.whatsapp.replace(/[^\d]/g, "");

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0">
          <img
            src={siteInfo.heroImageUrl || "/assets/photos/factory-aerial.jpg"}
            alt={companyName}
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-slate-950/88 to-emerald-950/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-200">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              {tagline}
            </div>
            <h1 className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              {heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-500 transition"
              >
                {t.home.exploreCatalog}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition"
              >
                {t.home.requestFactoryQuote}
              </Link>
            </div>
          </div>

          {siteInfo.stats.length > 0 && (
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-emerald-800/60 pt-8">
              {siteInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-emerald-800/50 bg-slate-950/65 px-5 py-4 backdrop-blur-sm"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-slate-200">
                    {pickText(lang, stat.label, stat.labelZh)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              {t.home.catalogEyebrow}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.home.featuredTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              {t.home.featuredDesc}
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
          >
            {t.home.viewAll} ({products.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Factory & Trust Endorsement Section */}
      <section className="bg-white border-y border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
                <Factory className="h-4 w-4" />
                {t.home.verifiedManufacturer}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
                {aboutTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {aboutDesc}
              </p>

              {siteInfo.advantages.length > 0 && (
                <div className="mt-6 space-y-4">
                  {siteInfo.advantages.map((adv, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {pickText(lang, adv.title, adv.titleZh)}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                          {pickText(lang, adv.description, adv.descriptionZh)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <Link
                  href="/factory"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 transition"
                >
                  <Award className="h-4 w-4 text-emerald-300" />
                  {t.home.tourFactory}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlightGallery.map((item) => {
                const title = pickText(lang, item.title, item.titleZh);
                const desc = pickText(lang, item.description, item.descriptionZh);
                return (
                  <Link
                    key={item.id}
                    href="/factory"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm hover:shadow-md transition"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                      <img
                        src={item.imageUrl}
                        alt={title}
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="text-sm font-bold text-slate-900 line-clamp-1">
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                        {desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 p-8 sm:p-12 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {t.home.ctaTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-100/90">
                {t.home.ctaDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-emerald-950 hover:bg-emerald-50 transition shadow-lg"
              >
                <Mail className="h-4 w-4" />
                {t.home.sendInquiry}
              </Link>
              {cleanWhatsapp && (
                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-emerald-400 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.home.chatWhatsapp}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
