"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Copy,
  Check,
  Contact2,
  Send,
  CheckCircle2,
  Loader2,
  Clock,
} from "lucide-react";
import { SiteInfo } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getPublicDict } from "@/lib/i18n/dictionaries";
import { pickText } from "@/lib/i18n/types";

export function ContactClient({ siteInfo }: { siteInfo: SiteInfo }) {
  const { lang } = useLanguage();
  const t = getPublicDict(lang);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const companyName = pickText(lang, siteInfo.companyName, siteInfo.companyNameZh);
  const address = pickText(lang, siteInfo.address, siteInfo.addressZh);
  const workingHours = pickText(
    lang,
    siteInfo.workingHours,
    siteInfo.workingHoursZh
  );
  const cleanWhatsapp = siteInfo.whatsapp.replace(/[^\d]/g, "");

  async function handleCopy(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore
    }
  }

  function handleDownloadVCard() {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${companyName}`,
      `ORG:${companyName}`,
      `TEL;TYPE=WORK,VOICE:${siteInfo.phone}`,
      `EMAIL;TYPE=PREF,INTERNET:${siteInfo.email}`,
      `ADR;TYPE=WORK:;;${address};;;;`,
      `NOTE:WhatsApp: +${cleanWhatsapp}`,
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${siteInfo.companyName
      .replace(/[^a-z0-9]/gi, "-")
      .toLowerCase()}-contact.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, phone, country, message }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send inquiry.");
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setCountry("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              {t.contact.directContact}
            </h2>
            <button
              onClick={handleDownloadVCard}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition shrink-0"
            >
              <Contact2 className="h-3.5 w-3.5" />
              {t.contact.saveVcard}
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <div className="flex items-start gap-3 min-w-0">
                <Mail className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    {t.contact.email}
                  </p>
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-600 break-all"
                  >
                    {siteInfo.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy("email", siteInfo.email)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-white hover:text-slate-700"
              >
                {copiedKey === "email" ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    {t.contact.phone}
                  </p>
                  <a
                    href={`tel:${siteInfo.phone}`}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-600"
                  >
                    {siteInfo.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy("phone", siteInfo.phone)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-white hover:text-slate-700"
              >
                {copiedKey === "phone" ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {cleanWhatsapp && (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 p-3.5 border border-emerald-200/80">
                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase text-emerald-700">
                      {t.contact.whatsappLabel}
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      +{cleanWhatsapp}
                    </p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition"
                >
                  {t.contact.chat}
                </a>
              </div>
            )}

            <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <MapPin className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  {t.contact.address}
                </p>
                <p className="text-sm font-medium text-slate-800">{address}</p>
              </div>
            </div>

            {workingHours && (
              <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <Clock className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    {t.contact.workingHours}
                  </p>
                  <p className="text-sm font-medium text-slate-800">
                    {workingHours}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            {t.contact.formTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {t.contact.formSubtitle}
          </p>

          {submitted ? (
            <div className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                {t.contact.successTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {t.contact.successDesc}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {t.contact.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    {t.contact.fullName}
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.fullNamePh}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    {t.contact.workEmail}
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.workEmailPh}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    {t.contact.company}
                  </label>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.contact.companyPh}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    {t.contact.phoneField}
                  </label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.phonePh}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    {t.contact.country}
                  </label>
                  <input
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={t.contact.countryPh}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  {t.contact.message}
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePh}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 transition shadow-sm"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {submitting ? t.contact.submitting : t.contact.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
