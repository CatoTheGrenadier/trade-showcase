"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface LanguageSwitcherProps {
  variant?: "light" | "dark";
  className?: string;
}

export function LanguageSwitcher({
  variant = "light",
  className = "",
}: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  const containerCls =
    variant === "dark"
      ? "bg-slate-800 border-slate-700 text-slate-300"
      : "bg-slate-100 border-slate-200 text-slate-600";

  const activeCls =
    variant === "dark"
      ? "bg-blue-600 text-white shadow-sm"
      : "bg-white text-slate-900 shadow-sm";

  const inactiveCls =
    variant === "dark" ? "hover:text-white" : "hover:text-slate-900";

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-lg border p-0.5 text-xs font-semibold ${containerCls} ${className}`}
      role="group"
      aria-label="Language Switcher"
    >
      <Globe className="h-3.5 w-3.5 ml-1.5 mr-0.5 opacity-70 shrink-0" />
      <button
        type="button"
        onClick={() => setLang("zh")}
        className={`rounded-md px-2 py-1 transition ${
          lang === "zh" ? activeCls : inactiveCls
        }`}
      >
        中文
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-md px-2 py-1 transition ${
          lang === "en" ? activeCls : inactiveCls
        }`}
      >
        EN
      </button>
    </div>
  );
}
