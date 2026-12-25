"use client";

import { useEffect, useState } from "react";
import { Save, Loader2, CheckCircle2, X } from "lucide-react";
import { SiteInfo } from "@/types";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getAdminDict } from "@/lib/i18n/dictionaries";
import { FileUploadButton } from "@/components/admin/FileUploadButton";

export default function AdminSettingsPage() {
  const { lang } = useLanguage();
  const t = getAdminDict(lang);

  const [info, setInfo] = useState<SiteInfo | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    fetch("/api/site")
      .then((res) => res.json())
      .then((data) => setInfo(data));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!info) return;
    setSaving(true);
    setSavedNotice(false);
    try {
      const res = await fetch("/api/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(info),
      });
      if (res.ok) {
        setInfo(await res.json());
        setSavedNotice(true);
        setTimeout(() => setSavedNotice(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  }

  if (!info) {
    return (
      <div className="p-12 text-center text-sm text-slate-500">
        {t.settings.loading}
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {t.settings.title}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{t.settings.subtitle}</p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 shadow-sm transition"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? t.settings.saving : t.settings.saveAll}
        </button>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          {t.settings.savedNotice}
        </div>
      )}

      {/* Brand & Hero */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">{t.settings.sec1}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.companyNameZh}
            </label>
            <input
              value={info.companyNameZh || ""}
              onChange={(e) =>
                setInfo({ ...info, companyNameZh: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.companyNameEn}
            </label>
            <input
              value={info.companyName}
              onChange={(e) =>
                setInfo({ ...info, companyName: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.taglineZh}
            </label>
            <input
              value={info.taglineZh || ""}
              onChange={(e) => setInfo({ ...info, taglineZh: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.taglineEn}
            </label>
            <input
              value={info.tagline}
              onChange={(e) => setInfo({ ...info, tagline: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.logo}
            </label>
            <div className="flex items-center gap-3">
              <FileUploadButton
                label={t.settings.uploadLogo}
                onUploaded={(url) => setInfo({ ...info, logoUrl: url })}
              />
              {info.logoUrl && (
                <div className="relative">
                  <img
                    src={info.logoUrl}
                    alt="Logo"
                    className="h-10 w-10 rounded-lg object-contain border border-slate-200 bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setInfo({ ...info, logoUrl: "" })}
                    className="absolute -top-1.5 -right-1.5 rounded-full bg-red-600 p-0.5 text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.heroImg}
            </label>
            <div className="flex items-center gap-3">
              <FileUploadButton
                label={t.settings.uploadHero}
                onUploaded={(url) => setInfo({ ...info, heroImageUrl: url })}
              />
              {info.heroImageUrl && (
                <img
                  src={info.heroImageUrl}
                  alt="Hero"
                  className="h-10 w-16 rounded-lg object-cover border border-slate-200"
                />
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.heroTitleZh}
            </label>
            <input
              value={info.heroTitleZh || ""}
              onChange={(e) =>
                setInfo({ ...info, heroTitleZh: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.heroTitleEn}
            </label>
            <input
              value={info.heroTitle}
              onChange={(e) => setInfo({ ...info, heroTitle: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.heroSubZh}
            </label>
            <textarea
              rows={3}
              value={info.heroSubtitleZh || ""}
              onChange={(e) =>
                setInfo({ ...info, heroSubtitleZh: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.heroSubEn}
            </label>
            <textarea
              rows={3}
              value={info.heroSubtitle}
              onChange={(e) =>
                setInfo({ ...info, heroSubtitle: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">{t.settings.sec2}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.email}
            </label>
            <input
              value={info.email}
              onChange={(e) => setInfo({ ...info, email: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.phone}
            </label>
            <input
              value={info.phone}
              onChange={(e) => setInfo({ ...info, phone: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.whatsapp}
            </label>
            <input
              value={info.whatsapp}
              onChange={(e) => setInfo({ ...info, whatsapp: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.workingHoursZh}
            </label>
            <input
              value={info.workingHoursZh || ""}
              onChange={(e) =>
                setInfo({ ...info, workingHoursZh: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.workingHoursEn}
            </label>
            <input
              value={info.workingHours}
              onChange={(e) =>
                setInfo({ ...info, workingHours: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.addressZh}
            </label>
            <input
              value={info.addressZh || ""}
              onChange={(e) => setInfo({ ...info, addressZh: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.addressEn}
            </label>
            <input
              value={info.address}
              onChange={(e) => setInfo({ ...info, address: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* About & Stats */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">{t.settings.sec3}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.aboutTitleZh}
            </label>
            <input
              value={info.aboutTitleZh || ""}
              onChange={(e) =>
                setInfo({ ...info, aboutTitleZh: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.aboutTitleEn}
            </label>
            <input
              value={info.aboutTitle}
              onChange={(e) => setInfo({ ...info, aboutTitle: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.aboutDescZh}
            </label>
            <textarea
              rows={4}
              value={info.aboutDescriptionZh || ""}
              onChange={(e) =>
                setInfo({ ...info, aboutDescriptionZh: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {t.settings.aboutDescEn}
            </label>
            <textarea
              rows={4}
              value={info.aboutDescription}
              onChange={(e) =>
                setInfo({ ...info, aboutDescription: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">
            {t.settings.statsLabel}
          </label>
          <div className="space-y-2.5">
            {info.stats.map((stat, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 rounded-xl bg-slate-50 p-2.5 border border-slate-200"
              >
                <input
                  value={stat.value}
                  onChange={(e) => {
                    const next = [...info.stats];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setInfo({ ...info, stats: next });
                  }}
                  placeholder={t.settings.statValuePh}
                  className="sm:col-span-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-bold"
                />
                <input
                  value={stat.labelZh || ""}
                  onChange={(e) => {
                    const next = [...info.stats];
                    next[idx] = { ...next[idx], labelZh: e.target.value };
                    setInfo({ ...info, stats: next });
                  }}
                  placeholder={t.settings.statZhPh}
                  className="sm:col-span-5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                />
                <input
                  value={stat.label}
                  onChange={(e) => {
                    const next = [...info.stats];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setInfo({ ...info, stats: next });
                  }}
                  placeholder={t.settings.statEnPh}
                  className="sm:col-span-5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </form>
  );
}
