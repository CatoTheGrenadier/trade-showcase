import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, Factory } from "lucide-react";
import { SiteInfo } from "@/types";

export function Footer({ siteInfo }: { siteInfo: SiteInfo }) {
  const cleanWhatsapp = siteInfo.whatsapp.replace(/[^\d]/g, "");

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Factory className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold">{siteInfo.companyName}</span>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              {siteInfo.tagline}. Factory-direct supply with transparent quality
              inspection and global logistics support.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-sky-400 transition">
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link href="/factory" className="hover:text-sky-400 transition">
                  Factory, Equipment &amp; Certificates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition">
                  Contact &amp; Request Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-slate-500 hover:text-sky-400 transition"
                >
                  Admin Management (管理后台)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Direct Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteInfo.email}`}
                  className="hover:text-white transition break-all"
                >
                  {siteInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <a
                  href={`tel:${siteInfo.phone}`}
                  className="hover:text-white transition"
                >
                  {siteInfo.phone}
                </a>
              </li>
              {cleanWhatsapp && (
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-emerald-300 transition"
                  >
                    WhatsApp: +{cleanWhatsapp}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="text-slate-400">{siteInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteInfo.companyName}. All rights
            reserved.
          </p>
          <p>{siteInfo.workingHours}</p>
        </div>
      </div>
    </footer>
  );
}
