"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Images,
  Settings,
  ExternalLink,
  LogOut,
  Factory,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { getAdminDict } from "@/lib/i18n/dictionaries";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang } = useLanguage();
  const t = getAdminDict(lang);

  const navItems = [
    { href: "/admin", label: t.nav.dashboard, icon: LayoutDashboard },
    { href: "/admin/products", label: t.nav.products, icon: Package },
    { href: "/admin/gallery", label: t.nav.gallery, icon: Images },
    { href: "/admin/settings", label: t.nav.settings, icon: Settings },
  ];

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      <aside className="w-full lg:w-64 bg-slate-900 text-slate-200 flex flex-col shrink-0">
        <div className="flex items-center justify-between px-5 h-16 border-b border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Factory className="h-4 w-4" />
            </div>
            <div className="truncate">
              <p className="text-sm font-bold text-white leading-tight truncate">
                {t.brandTitle}
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                {t.brandSub}
              </p>
            </div>
          </div>
          <LanguageSwitcher variant="dark" className="lg:hidden" />
        </div>

        <nav className="flex-1 p-3 flex flex-row lg:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 flex flex-wrap lg:flex-col gap-2">
          <div className="hidden lg:flex justify-center pb-1">
            <LanguageSwitcher variant="dark" className="w-full justify-center" />
          </div>
          <Link
            href="/"
            target="_blank"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-800 px-3.5 py-2.5 text-xs font-medium text-sky-300 hover:bg-slate-700 transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {t.nav.viewSite}
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-red-300 transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            {t.nav.logout}
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
