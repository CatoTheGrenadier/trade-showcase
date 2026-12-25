"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  Images,
  Inbox,
  CheckCircle2,
  Trash2,
  Mail,
  Clock,
  RefreshCw,
} from "lucide-react";
import { Inquiry, InquiryStatus } from "@/types";

const STATUS_BADGE: Record<InquiryStatus, { label: string; cls: string }> = {
  new: { label: "待跟进", cls: "bg-amber-100 text-amber-800 border-amber-200" },
  contacted: {
    label: "已联系",
    cls: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  archived: {
    label: "已归档",
    cls: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

export default function AdminDashboardPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [productCount, setProductCount] = useState(0);
  const [galleryCount, setGalleryCount] = useState(0);
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    setLoading(true);
    try {
      const [inqRes, prodRes, galRes] = await Promise.all([
        fetch("/api/inquiries"),
        fetch("/api/products?all=true"),
        fetch("/api/gallery"),
      ]);
      if (inqRes.ok) setInquiries(await inqRes.json());
      if (prodRes.ok) {
        const prods = await prodRes.json();
        setProductCount(prods.length);
      }
      if (galRes.ok) {
        const gals = await galRes.json();
        setGalleryCount(gals.length);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function updateStatus(id: string, status: InquiryStatus) {
    const res = await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    }
  }

  async function deleteInquiry(id: string) {
    if (!confirm("确认删除这条询盘记录？删除后不可恢复。")) return;
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  }

  const newCount = inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">总览与客户询盘箱</h1>
          <p className="text-sm text-slate-500 mt-1">
            查看海外买家在前台提交的询盘留言，所有修改均保存在本地 storage/data.json 中。
          </p>
        </div>
        <button
          onClick={loadAll}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          刷新数据
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/admin/products"
          className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm hover:border-blue-400 transition flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-semibold text-slate-500">已录入产品数</p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              {productCount}
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Package className="h-6 w-6" />
          </div>
        </Link>

        <Link
          href="/admin/gallery"
          className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm hover:border-blue-400 transition flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-semibold text-slate-500">
              工厂与资质图片数
            </p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              {galleryCount}
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Images className="h-6 w-6" />
          </div>
        </Link>

        <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">待跟进询盘</p>
            <p className="mt-1 text-3xl font-extrabold text-amber-600">
              {newCount}
              <span className="ml-2 text-sm font-medium text-slate-400">
                / 共 {inquiries.length} 条
              </span>
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Inbox className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Inquiries List */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">最新客户询盘</h2>
          <span className="text-xs text-slate-500">按提交时间倒序排列</span>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            正在加载询盘记录...
          </div>
        ) : inquiries.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">
            暂无客户询盘记录。你可以前往前台点击 Request Quote 提交一条测试询盘。
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {inquiries.map((inq) => {
              const badge = STATUS_BADGE[inq.status] || STATUS_BADGE.new;
              return (
                <div key={inq.id} className="p-6 hover:bg-slate-50/60 transition">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-bold text-slate-900">
                          {inq.name}
                        </span>
                        {inq.company && (
                          <span className="text-sm text-slate-600">
                            · {inq.company}
                          </span>
                        )}
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                        <a
                          href={`mailto:${inq.email}`}
                          className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          {inq.email}
                        </a>
                        {inq.phone && <span>电话/WhatsApp: {inq.phone}</span>}
                        {inq.country && <span>国家/地区: {inq.country}</span>}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {new Date(inq.createdAt).toLocaleString("zh-CN")}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {inq.status !== "contacted" && (
                        <button
                          onClick={() => updateStatus(inq.id, "contacted")}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          标记已联系
                        </button>
                      )}
                      {inq.status !== "archived" && (
                        <button
                          onClick={() => updateStatus(inq.id, "archived")}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                        >
                          归档
                        </button>
                      )}
                      <button
                        onClick={() => deleteInquiry(inq.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="删除询盘"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {(inq.productName || inq.quantity) && (
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      {inq.productName && (
                        <span className="rounded-md bg-blue-50 px-2.5 py-1 font-medium text-blue-700">
                          意向产品：{inq.productName}
                        </span>
                      )}
                      {inq.quantity && (
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                          预估数量：{inq.quantity}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-3 rounded-xl bg-slate-50 border border-slate-200/70 p-3.5 text-sm text-slate-700 whitespace-pre-line">
                    {inq.message}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
