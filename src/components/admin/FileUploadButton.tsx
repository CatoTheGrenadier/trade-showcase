"use client";

import { useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getAdminDict } from "@/lib/i18n/dictionaries";

interface FileUploadButtonProps {
  accept?: string;
  label?: string;
  onUploaded: (url: string, filename: string) => void;
  className?: string;
}

export function FileUploadButton({
  accept = "image/*",
  label,
  onUploaded,
  className = "",
}: FileUploadButtonProps) {
  const { lang } = useLanguage();
  const t = getAdminDict(lang);
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t.upload.failed);
      }
      onUploaded(data.url, data.filename);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.upload.failed);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="inline-flex flex-col items-start">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className={`inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60 transition ${className}`}
      >
        {uploading ? (
          <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
        ) : (
          <Upload className="h-4 w-4 text-blue-600" />
        )}
        {uploading ? t.upload.uploading : label || t.upload.defaultLabel}
      </button>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
