import { store } from "@/lib/storage";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { FloatingInquiry } from "@/components/public/FloatingInquiry";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteInfo = await store.getSiteInfo();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar siteInfo={siteInfo} />
      <main className="flex-1">{children}</main>
      <Footer siteInfo={siteInfo} />
      <FloatingInquiry siteInfo={siteInfo} />
    </div>
  );
}
