"use client";

import { useEffect, useState } from "react";
import { Save, Loader2, CheckCircle2, X } from "lucide-react";
import { SiteInfo } from "@/types";
import { FileUploadButton } from "@/components/admin/FileUploadButton";

export default function AdminSettingsPage() {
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
        正在加载网站配置...
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            公司与联系方式设置
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            修改公司名称、Logo、首页横幅图、工厂简介以及邮箱/电话/WhatsApp 联系方式。
          </p>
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
          {saving ? "保存中..." : "保存全部设置"}
        </button>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          设置已保存！刷新前台展示站即可立即看到最新内容。
        </div>
      )}

      {/* Brand & Hero */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          1. 品牌与首页大横幅 (Hero)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              公司英文名称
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
              副标题 / 资质标语
            </label>
            <input
              value={info.tagline}
              onChange={(e) => setInfo({ ...info, tagline: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              公司 Logo（可选）
            </label>
            <div className="flex items-center gap-3">
              <FileUploadButton
                label="上传 Logo"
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
              首页首屏背景大图
            </label>
            <div className="flex items-center gap-3">
              <FileUploadButton
                label="上传背景图"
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
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            首页大标题 (Hero Title)
          </label>
          <input
            value={info.heroTitle}
            onChange={(e) => setInfo({ ...info, heroTitle: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            首页介绍文案 (Hero Subtitle)
          </label>
          <textarea
            rows={3}
            value={info.heroSubtitle}
            onChange={(e) => setInfo({ ...info, heroSubtitle: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
      </section>

      {/* Contact Info */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          2. 外贸联系方式（将同步至顶部、页脚、悬浮按钮与电子名片）
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              联系邮箱 (Email)
            </label>
            <input
              value={info.email}
              onChange={(e) => setInfo({ ...info, email: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              联系电话 (Phone)
            </label>
            <input
              value={info.phone}
              onChange={(e) => setInfo({ ...info, phone: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              WhatsApp 号码（带国际区号纯数字，如 8613800138000）
            </label>
            <input
              value={info.whatsapp}
              onChange={(e) => setInfo({ ...info, whatsapp: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              工作时间
            </label>
            <input
              value={info.workingHours}
              onChange={(e) =>
                setInfo({ ...info, workingHours: e.target.value })
              }
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              工厂地址 (Factory Address)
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
        <h2 className="text-base font-bold text-slate-900">
          3. 工厂实力介绍与核心数据指标
        </h2>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            工厂板块标题
          </label>
          <input
            value={info.aboutTitle}
            onChange={(e) => setInfo({ ...info, aboutTitle: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            工厂详细介绍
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

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">
            首页 4 项关键实力数据
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {info.stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex gap-2 rounded-xl bg-slate-50 p-2.5 border border-slate-200"
              >
                <input
                  value={stat.value}
                  onChange={(e) => {
                    const next = [...info.stats];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setInfo({ ...info, stats: next });
                  }}
                  placeholder="数字 (如 18+)"
                  className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-bold"
                />
                <input
                  value={stat.label}
                  onChange={(e) => {
                    const next = [...info.stats];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setInfo({ ...info, stats: next });
                  }}
                  placeholder="英文说明"
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </form>
  );
}
