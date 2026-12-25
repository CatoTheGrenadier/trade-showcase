import crypto from "crypto";
import path from "path";
import { getStore } from "@netlify/blobs";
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

function openBlobStore(name: string) {
  const siteID = process.env.NETLIFY_SITE_ID;
  const token = process.env.NETLIFY_AUTH_TOKEN;

  if (siteID && token) {
    return getStore({
      name,
      siteID,
      token,
      consistency: "strong",
    });
  }

  return getStore({
    name,
    consistency: "strong",
  });
}

function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(5).toString("hex")}`;
}

export class NetlifyBlobsStore implements IDataStore {
  private getDataBlobStore() {
    return openBlobStore(DATA_STORE_NAME);
  }

  private getUploadsBlobStore() {
    return openBlobStore(UPLOADS_STORE_NAME);
  }

  async getStorageBackend(): Promise<StorageBackendKind> {
    // Verify blobs store is actually callable in current runtime
    this.getDataBlobStore();
    return "netlify-blobs";
  }

  private async readDb(): Promise<DatabaseSchema> {
    const blobStore = this.getDataBlobStore();
    const existing = (await blobStore.get(DATA_KEY, {
      type: "json",
    })) as DatabaseSchema | null;

    if (existing && existing.siteInfo && Array.isArray(existing.products)) {
      return existing;
    }

    const seed = createSeedData();
    await blobStore.setJSON(DATA_KEY, seed);
    return seed;
  }

  private async writeDb(db: DatabaseSchema): Promise<void> {
    const blobStore = this.getDataBlobStore();
    await blobStore.setJSON(DATA_KEY, db);
  }

  async getDatabase(): Promise<DatabaseSchema> {
    return this.readDb();
  }

  async getSiteInfo(): Promise<SiteInfo> {
    const db = await this.readDb();
    return db.siteInfo;
  }

  async updateSiteInfo(patch: Partial<SiteInfo>): Promise<SiteInfo> {
    const db = await this.readDb();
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
    const db = await this.readDb();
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
    const db = await this.readDb();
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
    const db = await this.readDb();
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
    const db = await this.readDb();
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
    const db = await this.readDb();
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
    const db = await this.readDb();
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
    const db = await this.readDb();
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
    const db = await this.readDb();
    const idx = db.inquiries.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    db.inquiries[idx].status = status;
    await this.writeDb(db);
    return db.inquiries[idx];
  }

  async deleteInquiry(id: string): Promise<boolean> {
    const db = await this.readDb();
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
    const uploadsStore = this.getUploadsBlobStore();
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

    await uploadsStore.set(filename, arrayBuffer);
    return {
      filename,
      url: `/api/uploads/${filename}`,
    };
  }

  async readUploadedFile(filename: string): Promise<Buffer | null> {
    const cleanName = path.basename(filename);
    if (!cleanName || cleanName !== filename) return null;

    const uploadsStore = this.getUploadsBlobStore();
    const data = await uploadsStore.get(cleanName, { type: "arrayBuffer" });
    if (!data) return null;
    return Buffer.from(data);
  }
}
