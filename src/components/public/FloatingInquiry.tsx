"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { SiteInfo } from "@/types";
import { QuoteModal } from "./QuoteModal";

export function FloatingInquiry({ siteInfo }: { siteInfo: SiteInfo }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const cleanWhatsapp = siteInfo.whatsapp.replace(/[^\d]/g, "");
  const whatsappHref = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        `Hello ${siteInfo.companyName}, I found your online catalog and would like to inquire about your products.`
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
            title="Chat on WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        )}
        <button
          onClick={() => setQuoteOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition"
        >
          <Send className="h-4 w-4" />
          <span>Request Quote</span>
        </button>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
