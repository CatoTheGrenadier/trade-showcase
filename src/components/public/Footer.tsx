"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, Factory } from "lucide-react";
import { SiteInfo } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";

export function Footer({ siteInfo }: { siteInfo: SiteInfo }) {
  const { lang } = useLanguage();
  const t = getPublicDict(lang);

  const companyName = pickText(lang, siteInfo.companyName, siteInfo.companyNameZh);
  const tagline = pickText(lang, siteInfo.tagline, siteInfo.taglineZh);
  const address = pickText(lang, siteInfo.address, siteInfo.addressZh);
  const workingHours = pickText(
    lang,
    siteInfo.workingHours,
    siteInfo.workingHoursZh
  );
  const cleanWhatsapp = siteInfo.whatsapp.replace(/[^\d]/g, "");

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
                <Factory className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold">{companyName}</span>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              {tagline} — {t.footer.descSuffix}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickNav}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-400 transition">
                  {t.footer.home}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-sky-400 transition">
                  {t.footer.catalog}
                </Link>
              </li>
              <li>
                <Link href="/factory" className="hover:text-sky-400 transition">
                  {t.footer.factory}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition">
                  {t.footer.contact}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-slate-500 hover:text-sky-400 transition"
                >
                  {t.footer.admin}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.directContact}
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="hover:text-white transition break-all"
                >
                  {siteInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href={`tel:${siteInfo.phone}`}
                  className="hover:text-white transition"
                >
                  {siteInfo.phone}
                </a>
              </li>
              {cleanWhatsapp && (
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-emerald-300 transition"
                  >
                    WhatsApp: +{cleanWhatsapp}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-400">{address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {companyName}. {t.footer.rights}
          </p>
          <p>{workingHours}</p>
        </div>
      </div>
    </footer>
  );
}
