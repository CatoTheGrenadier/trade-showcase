import type { Metadata } from "next";
import { getServerLang } from "@/lib/i18n/server";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "沭阳天庆机械设备有限公司 | SHUYANG TIANQING MACHINERY EQUIPMENTS",
  description:
    "专业生产 20L–250L 开口钢桶、食品级锥形钢桶及配套附件 · Professional manufacturer of 20L–250L open head & conical (tapered) steel drums.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getServerLang();

  return (
    <html lang={lang === "zh" ? "zh-CN" : "en"}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
