import { store } from "@/lib/storage";
import { ContactClient } from "@/components/public/ContactClient";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const siteInfo = await store.getSiteInfo();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Contact &amp; Digital Business Card
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
          Get in Touch with Our Export Team
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Reach us via email, phone, WhatsApp, or submit an online quote request
          below. You can also save our company contact directly to your phone.
        </p>
      </div>

      <ContactClient siteInfo={siteInfo} />
    </div>
  );
}
