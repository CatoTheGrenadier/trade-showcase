import crypto from "crypto";
import path from "path";
import {
  DatabaseSchema,
  GalleryItem,
  Inquiry,
  InquiryStatus,
  Product,
  SiteInfo,
} from "@/types";
import { createSeedData } from "@/lib/seed";
import { IDataStore, StorageBackendKind } from "./types";

const DATA_STORE_NAME = "trade-showcase-data";
const UPLOADS_STORE_NAME = "trade-showcase-uploads";
const DATA_KEY = "data.json";
const SIGNED_URL_ACCEPT = "application/json;type=signed-url";
const DB_CACHE_TTL_MS = 60_000;

interface CachedDb {
  data: DatabaseSchema;
  expiresAt: number;
}

interface BlobsRuntimeContext {
  siteID?: string;
  token?: string;
  edgeURL?: string;
  uncachedEdgeURL?: string;
  apiURL?: string;
  region?: string;
}

function readBlobsContext(): BlobsRuntimeContext | null {
  const g = globalThis as unknown as { netlifyBlobsContext?: unknown };
  const raw = g.netlifyBlobsContext || process.env.NETLIFY_BLOBS_CONTEXT;

  let ctx: BlobsRuntimeContext = {};
  if (typeof raw === "string" && raw.trim()) {
    try {
      const decoded = Buffer.from(raw, "base64").toString("utf8");
      ctx = JSON.parse(decoded) as BlobsRuntimeContext;
    } catch {
      ctx = {};
    }
  }

  const siteID = ctx.siteID || process.env.NETLIFY_SITE_ID;
  const token = ctx.token || process.env.NETLIFY_AUTH_TOKEN;

  if (!siteID || !token) {
    return null;
  }

  return {
    siteID,
    token,
    edgeURL: ctx.edgeURL,
    uncachedEdgeURL: ctx.uncachedEdgeURL,
    apiURL: ctx.apiURL,
    region: ctx.region,
  };
}

async function resolveBlobRequest(
  ctx: BlobsRuntimeContext,
  storeName: string,
  key: string,
  method: "GET" | "PUT"
): Promise<{ url: string; headers: Record<string, string> }> {
  let urlPath = `/${ctx.siteID}/site:${storeName}/${encodeURIComponent(key)}`;
  if (ctx.region) {
    urlPath = `/region:${ctx.region}${urlPath}`;
  }

  // Edge access (automatically injected inside Netlify runtime)
  const edgeBase = ctx.uncachedEdgeURL || ctx.edgeURL;
  if (edgeBase) {
    const url = new URL(urlPath, edgeBase).toString();
    const headers: Record<string, string> = {
      authorization: `Bearer ${ctx.token}`,
    };
    if (method === "PUT") {
      headers["cache-control"] = "max-age=0, stale-while-revalidate=60";
    }
    return { url, headers };
  }

  // Fallback to Netlify Blobs REST signed-URL API (when using manual siteID + token)
  const apiUrl = new URL(
    `/api/v1/blobs${urlPath}`,
    ctx.apiURL || "https://api.netlify.com"
  );
  if (ctx.region) {
    apiUrl.searchParams.set("region", ctx.region);
  }

  const signedRes = await fetch(apiUrl.toString(), {
    method,
    headers: {
      authorization: `Bearer ${ctx.token}`,
      accept: SIGNED_URL_ACCEPT,
    },
    cache: "no-store",
  });

  if (!signedRes.ok) {
    throw new Error(`Netlify Blobs signed URL error: ${signedRes.status}`);
  }

  const signedJson = (await signedRes.json()) as { url?: string };
  if (!signedJson.url) {
    throw new Error("Netlify Blobs signed URL missing");
  }

  return {
    url: signedJson.url,
    headers:
      method === "PUT"
        ? { "cache-control": "max-age=0, stale-while-revalidate=60" }
        : {},
  };
}

async function blobGet(
  ctx: BlobsRuntimeContext,
  storeName: string,
  key: string
): Promise<Response | null> {
  const { url, headers } = await resolveBlobRequest(ctx, storeName, key, "GET");
  const res = await fetch(url, {
    method: "GET",
    headers,
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Netlify Blobs GET ${storeName}/${key} failed: ${res.status}`);
  }
  return res;
}

async function blobPut(
  ctx: BlobsRuntimeContext,
  storeName: string,
  key: string,
  body: string | ArrayBuffer,
  contentType: string
): Promise<void> {
  const { url, headers } = await resolveBlobRequest(ctx, storeName, key, "PUT");
  const res = await fetch(url, {
    method: "PUT",
    headers: {
      ...headers,
      "content-type": contentType,
    },
    body,
  });
  if (!res.ok) {
    throw new Error(`Netlify Blobs PUT ${storeName}/${key} failed: ${res.status}`);
  }
}

function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(5).toString("hex")}`;
}

export class NetlifyBlobsStore implements IDataStore {
  private cachedDb: CachedDb | null = null;
  private inflightRead: Promise<DatabaseSchema> | null = null;

  isAvailable(): boolean {
    return readBlobsContext() !== null;
  }

  private requireContext(): BlobsRuntimeContext {
    const ctx = readBlobsContext();
    if (!ctx) {
      throw new Error("Netlify Blobs runtime context not configured");
    }
    return ctx;
  }

  async getStorageBackend(): Promise<StorageBackendKind> {
    this.requireContext();
    return "netlify-blobs";
  }

  private async readDb(forceFresh = false): Promise<DatabaseSchema> {
    if (!forceFresh && this.cachedDb && Date.now() < this.cachedDb.expiresAt) {
      return this.cachedDb.data;
    }

    if (!forceFresh && this.inflightRead) {
      return this.inflightRead;
    }

    const promise = (async () => {
      try {
        const ctx = this.requireContext();
        const res = await blobGet(ctx, DATA_STORE_NAME, DATA_KEY);
        if (res) {
          const parsed = (await res.json()) as DatabaseSchema;
          if (parsed && parsed.siteInfo && Array.isArray(parsed.products)) {
            this.cachedDb = {
              data: parsed,
              expiresAt: Date.now() + DB_CACHE_TTL_MS,
            };
            return parsed;
          }
        }

        const seed = createSeedData();
        await this.writeDb(seed);
        return seed;
      } finally {
        this.inflightRead = null;
      }
    })();

    this.inflightRead = promise;
    return promise;
  }

  private async writeDb(db: DatabaseSchema): Promise<void> {
    const ctx = this.requireContext();
    await blobPut(
      ctx,
      DATA_STORE_NAME,
      DATA_KEY,
      JSON.stringify(db),
      "application/json; charset=utf-8"
    );
    this.cachedDb = {
      data: db,
      expiresAt: Date.now() + DB_CACHE_TTL_MS,
    };
  }

  async getDatabase(): Promise<DatabaseSchema> {
    return this.readDb();
  }

  async getSiteInfo(): Promise<SiteInfo> {
    const db = await this.readDb();
    return db.siteInfo;
  }

  async updateSiteInfo(patch: Partial<SiteInfo>): Promise<SiteInfo> {
    const db = await this.readDb(true);
    db.siteInfo = { ...db.siteInfo, ...patch };
    await this.writeDb(db);
    return db.siteInfo;
  }

  async getProducts(onlyPublished = false): Promise<Product[]> {
    const db = await this.readDb();
    return onlyPublished ? db.products.filter((p) => p.published) : db.products;
  }

  async getProductById(id: string): Promise<Product | null> {
    const db = await this.readDb();
    return db.products.find((p) => p.id === id) || null;
  }

  async createProduct(
    input: Omit<Product, "id" | "createdAt" | "updatedAt">
  ): Promise<Product> {
    const db = await this.readDb(true);
    const now = new Date().toISOString();
    const product: Product = {
      ...input,
      id: generateId("prod"),
      createdAt: now,
      updatedAt: now,
    };
    db.products.unshift(product);
    await this.writeDb(db);
    return product;
  }

  async updateProduct(
    id: string,
    patch: Partial<Omit<Product, "id" | "createdAt">>
  ): Promise<Product | null> {
    const db = await this.readDb(true);
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    db.products[idx] = {
      ...db.products[idx],
      ...patch,
      id,
      updatedAt: new Date().toISOString(),
    };
    await this.writeDb(db);
    return db.products[idx];
  }

  async deleteProduct(id: string): Promise<boolean> {
    const db = await this.readDb(true);
    const before = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    if (db.products.length === before) return false;
    await this.writeDb(db);
    return true;
  }

  async getGallery(): Promise<GalleryItem[]> {
    const db = await this.readDb();
    return db.gallery;
  }

  async createGalleryItem(
    input: Omit<GalleryItem, "id" | "createdAt">
  ): Promise<GalleryItem> {
    const db = await this.readDb(true);
    const item: GalleryItem = {
      ...input,
      id: generateId("gal"),
      createdAt: new Date().toISOString(),
    };
    db.gallery.unshift(item);
    await this.writeDb(db);
    return item;
  }

  async updateGalleryItem(
    id: string,
    patch: Partial<Omit<GalleryItem, "id" | "createdAt">>
  ): Promise<GalleryItem | null> {
    const db = await this.readDb(true);
    const idx = db.gallery.findIndex((g) => g.id === id);
    if (idx === -1) return null;
    db.gallery[idx] = {
      ...db.gallery[idx],
      ...patch,
      id,
    };
    await this.writeDb(db);
    return db.gallery[idx];
  }

  async deleteGalleryItem(id: string): Promise<boolean> {
    const db = await this.readDb(true);
    const before = db.gallery.length;
    db.gallery = db.gallery.filter((g) => g.id !== id);
    if (db.gallery.length === before) return false;
    await this.writeDb(db);
    return true;
  }

  async getInquiries(): Promise<Inquiry[]> {
    const db = await this.readDb();
    return db.inquiries;
  }

  async createInquiry(
    input: Omit<Inquiry, "id" | "status" | "createdAt">
  ): Promise<Inquiry> {
    const db = await this.readDb(true);
    const inquiry: Inquiry = {
      ...input,
      id: generateId("inq"),
      status: "new",
      createdAt: new Date().toISOString(),
    };
    db.inquiries.unshift(inquiry);
    await this.writeDb(db);
    return inquiry;
  }

  async updateInquiryStatus(
    id: string,
    status: InquiryStatus
  ): Promise<Inquiry | null> {
    const db = await this.readDb(true);
    const idx = db.inquiries.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    db.inquiries[idx].status = status;
    await this.writeDb(db);
    return db.inquiries[idx];
  }

  async deleteInquiry(id: string): Promise<boolean> {
    const db = await this.readDb(true);
    const before = db.inquiries.length;
    db.inquiries = db.inquiries.filter((i) => i.id !== id);
    if (db.inquiries.length === before) return false;
    await this.writeDb(db);
    return true;
  }

  async saveUploadedFile(
    originalName: string,
    buffer: Buffer
  ): Promise<{ filename: string; url: string }> {
    const ctx = this.requireContext();
    const ext =
      path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, "") ||
      ".bin";
    const safeBase =
      path
        .basename(originalName, path.extname(originalName))
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "-")
        .slice(0, 32) || "file";
    const filename = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}-${safeBase}${ext}`;

    const arrayBuffer = buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength
    ) as ArrayBuffer;

    await blobPut(
      ctx,
      UPLOADS_STORE_NAME,
      filename,
      arrayBuffer,
      "application/octet-stream"
    );

    return {
      filename,
      url: `/api/uploads/${filename}`,
    };
  }

  async readUploadedFile(filename: string): Promise<Buffer | null> {
    const cleanName = path.basename(filename);
    if (!cleanName || cleanName !== filename) return null;

    const ctx = this.requireContext();
    const res = await blobGet(ctx, UPLOADS_STORE_NAME, cleanName);
    if (!res) return null;
    const ab = await res.arrayBuffer();
    return Buffer.from(ab);
  }
}
