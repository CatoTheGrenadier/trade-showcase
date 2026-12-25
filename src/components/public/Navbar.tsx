"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Factory, Menu, X, Send, ShieldCheck } from "lucide-react";
import { SiteInfo } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";
import { QuoteModal } from "./QuoteModal";

export function Navbar({ siteInfo }: { siteInfo: SiteInfo }) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = getPublicDict(lang);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const companyName = pickText(lang, siteInfo.companyName, siteInfo.companyNameZh);
  const tagline = pickText(lang, siteInfo.tagline, siteInfo.taglineZh);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.products },
    { href: "/factory", label: t.nav.factory },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 h-16">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            {siteInfo.logoUrl ? (
              <img
                src={siteInfo.logoUrl}
                alt={companyName}
                className="h-9 w-9 rounded-lg object-contain border border-slate-200 bg-white p-0.5 shrink-0"
              />
            ) : (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white shadow-sm">
                <Factory className="h-5 w-5" />
              </div>
            )}
            <div className="truncate">
              <span className="block text-base font-bold tracking-tight text-slate-900 truncate">
                {companyName}
              </span>
              <span className="hidden xl:block text-[11px] font-medium text-slate-500 truncate">
                {tagline}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 shrink-0">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition ${
                    active
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher variant="light" />
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition whitespace-nowrap"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
              {t.nav.admin}
            </Link>
            <button
              onClick={() => setQuoteOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 transition shadow-sm whitespace-nowrap"
            >
              <Send className="h-4 w-4" />
              {t.nav.requestQuote}
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher variant="light" />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setQuoteOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Send className="h-4 w-4" />
                {t.nav.requestQuote}
              </button>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600"
              >
                <ShieldCheck className="h-4 w-4" />
                {t.nav.admin}
              </Link>
            </div>
          </div>
        )}
      </header>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
