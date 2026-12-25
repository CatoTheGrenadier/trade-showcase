"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  MessageCircle,
  Send,
  ZoomIn,
  X,
  Clock,
  Layers,
  Building2,
} from "lucide-react";
import { Product, SiteInfo } from "@/types";
import { QuoteModal } from "./QuoteModal";

export function ProductDetailClient({
  product,
  siteInfo,
}: {
  product: Product;
  siteInfo: SiteInfo;
}) {
  const images =
    product.images.length > 0 ? product.images : ["/demo/product-cnc.svg"];
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const cleanWhatsapp = siteInfo.whatsapp.replace(/[^\d]/g, "");
  const whatsappHref = cleanWhatsapp
    ? `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
        `Hi ${siteInfo.companyName}, I am interested in "${product.name}"${
          product.modelCode ? ` (Model: ${product.modelCode})` : ""
        }. Could you share the quotation, MOQ, and lead time?`
      )}`
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center justify-between no-print">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Products
        </Link>
        <span className="text-xs font-medium text-slate-400">
          {product.category}
        </span>
      </div>

      {/* Print-only Spec Header */}
      <div className="hidden print:flex items-center justify-between border-b-2 border-slate-900 pb-4 mb-6">
        <div>
          <h2 className="text-xl font-bold">{siteInfo.companyName}</h2>
          <p className="text-xs text-slate-600">
            {siteInfo.email} · {siteInfo.phone}
          </p>
        </div>
        <div className="text-right text-xs text-slate-500">
          <p className="font-semibold text-slate-900">TECHNICAL SPEC SHEET</p>
          <p>{product.modelCode || product.id}</p>
        </div>
      </div>

      {/* Top Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div
            onClick={() => setLightboxOpen(true)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white cursor-zoom-in shadow-sm"
          >
            <img
              src={images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 right-3 rounded-lg bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-white opacity-90 group-hover:opacity-100 flex items-center gap-1.5 no-print">
              <ZoomIn className="h-3.5 w-3.5" />
              Click to enlarge
            </div>
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 no-print">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[4/3] overflow-hidden rounded-xl border-2 transition ${
                    activeImage === idx
                      ? "border-blue-600 ring-2 ring-blue-600/20"
                      : "border-slate-200 hover:border-slate-400"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Highlights & Inquiry CTAs */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
              {product.category}
            </span>
            {product.modelCode && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Model: {product.modelCode}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {product.name}
          </h1>

          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {product.summary}
          </p>

          {(product.moq || product.leadTime) && (
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              {product.moq && (
                <div className="flex items-start gap-2.5">
                  <Layers className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      MOQ
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {product.moq}
                    </p>
                  </div>
                </div>
              )}
              {product.leadTime && (
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Lead Time
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {product.leadTime}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3-5 Core Selling Points */}
          {product.highlights.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Key Selling Points
              </h2>
              <ul className="mt-3 space-y-2.5">
                {product.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3 no-print">
            <button
              onClick={() => setQuoteOpen(true)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 transition"
            >
              <Send className="h-4 w-4" />
              Request Quote
            </button>

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Now
              </a>
            )}

            {product.pdfUrl ? (
              <a
                href={product.pdfUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <Download className="h-4 w-4 text-blue-600" />
                Download PDF
              </a>
            ) : (
              <button
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <FileText className="h-4 w-4 text-blue-600" />
                Export Spec PDF
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Description, Specifications & Applications */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          {product.specs.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm print-break-inside-avoid">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
                <h2 className="text-base font-bold text-slate-900">
                  Technical Specifications
                </h2>
                <button
                  onClick={() =>
                    product.pdfUrl
                      ? window.open(product.pdfUrl, "_blank")
                      : window.print()
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 no-print"
                >
                  <Download className="h-3.5 w-3.5" />
                  Save Spec Sheet (PDF)
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {product.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-6 py-3.5 text-sm odd:bg-white even:bg-slate-50/50"
                  >
                    <dt className="font-semibold text-slate-600">
                      {spec.label}
                    </dt>
                    <dd className="sm:col-span-2 text-slate-900 font-medium">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </div>
            </section>
          )}

          {product.description && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print-break-inside-avoid">
              <h2 className="text-base font-bold text-slate-900">
                Product Overview
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </section>
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
          {product.applications.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print-break-inside-avoid">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-blue-600" />
                Application Scenarios
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.applications.map((app, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm no-print">
            <h3 className="text-base font-bold">
              Need Custom Drawings or OEM Pricing?
            </h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Share your target quantity or technical drawings. Our engineers
              will respond within 12 hours with factory-direct pricing and
              sample timelines.
            </p>
            <button
              onClick={() => setQuoteOpen(true)}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
            >
              <Send className="h-4 w-4" />
              Inquire About {product.modelCode || "This Product"}
            </button>
          </section>
        </div>
      </div>

      {/* Image Lightbox */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm no-print"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close Preview"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={images[activeImage]}
            alt={product.name}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        productId={product.id}
        productName={product.name}
      />
    </div>
  );
}
