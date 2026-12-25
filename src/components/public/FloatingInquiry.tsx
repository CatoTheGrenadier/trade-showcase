"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { SiteInfo } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";
import { QuoteModal } from "./QuoteModal";

export function FloatingInquiry({ siteInfo }: { siteInfo: SiteInfo }) {
  const { lang } = useLanguage();
  const t = getPublicDict(lang);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const companyName = pickText(lang, siteInfo.companyName, siteInfo.companyNameZh);
  const cleanWhatsapp = siteInfo.whatsapp.replace(/[^\d]/g, "");
  const whatsappHref = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        t.modal.floatingWhatsappPrefill(companyName)
      )}`
    : null;

  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 no-print">
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-600 transition"
            title="WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        )}
        <button
          onClick={() => setQuoteOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-700/30 hover:bg-emerald-800 transition"
        >
          <Send className="h-4 w-4" />
          <span>{t.nav.requestQuote}</span>
        </button>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
