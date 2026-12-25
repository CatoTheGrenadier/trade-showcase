import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import {
  DatabaseSchema,
  GalleryItem,
  Inquiry,
  InquiryStatus,
  Product,
  SiteInfo,
} from "@/types";
import { createSeedData } from "@/lib/seed";
import { IDataStore } from "./types";

const STORAGE_DIR = path.join(process.cwd(), "storage");
const DATA_FILE = path.join(STORAGE_DIR, "data.json");
const UPLOADS_DIR = path.join(STORAGE_DIR, "uploads");

let writeQueue: Promise<void> = Promise.resolve();

function serializeWrite<T>(fn: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(fn, fn);
  writeQueue = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}

async function ensureStorageReady(): Promise<void> {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    const seed = createSeedData();
    await fs.writeFile(DATA_FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

async function readDb(): Promise<DatabaseSchema> {
  await ensureStorageReady();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  return JSON.parse(raw) as DatabaseSchema;
}

async function writeDb(db: DatabaseSchema): Promise<void> {
  await ensureStorageReady();
  const tmpFile = `${DATA_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmpFile, DATA_FILE);
}

function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(5).toString("hex")}`;
}

export class LocalDataStore implements IDataStore {
  async getDatabase(): Promise<DatabaseSchema> {
    return readDb();
  }

  async getSiteInfo(): Promise<SiteInfo> {
    const db = await readDb();
    return db.siteInfo;
  }

  async updateSiteInfo(patch: Partial<SiteInfo>): Promise<SiteInfo> {
    return serializeWrite(async () => {
      const db = await readDb();
      db.siteInfo = { ...db.siteInfo, ...patch };
      await writeDb(db);
      return db.siteInfo;
    });
  }

  async getProducts(onlyPublished = false): Promise<Product[]> {
    const db = await readDb();
    const list = onlyPublished
      ? db.products.filter((p) => p.published)
      : db.products;
    return list;
  }

  async getProductById(id: string): Promise<Product | null> {
    const db = await readDb();
    return db.products.find((p) => p.id === id) || null;
  }

  async createProduct(
    input: Omit<Product, "id" | "createdAt" | "updatedAt">
  ): Promise<Product> {
    return serializeWrite(async () => {
      const db = await readDb();
      const now = new Date().toISOString();
      const product: Product = {
        ...input,
        id: generateId("prod"),
        createdAt: now,
        updatedAt: now,
      };
      db.products.unshift(product);
      await writeDb(db);
      return product;
    });
  }

  async updateProduct(
    id: string,
    patch: Partial<Omit<Product, "id" | "createdAt">>
  ): Promise<Product | null> {
    return serializeWrite(async () => {
      const db = await readDb();
      const idx = db.products.findIndex((p) => p.id === id);
      if (idx === -1) return null;
      db.products[idx] = {
        ...db.products[idx],
        ...patch,
        id,
        updatedAt: new Date().toISOString(),
      };
      await writeDb(db);
      return db.products[idx];
    });
  }

  async deleteProduct(id: string): Promise<boolean> {
    return serializeWrite(async () => {
      const db = await readDb();
      const before = db.products.length;
      db.products = db.products.filter((p) => p.id !== id);
      if (db.products.length === before) return false;
      await writeDb(db);
      return true;
    });
  }

  async getGallery(): Promise<GalleryItem[]> {
    const db = await readDb();
    return db.gallery;
  }

  async createGalleryItem(
    input: Omit<GalleryItem, "id" | "createdAt">
  ): Promise<GalleryItem> {
    return serializeWrite(async () => {
      const db = await readDb();
      const item: GalleryItem = {
        ...input,
        id: generateId("gal"),
        createdAt: new Date().toISOString(),
      };
      db.gallery.unshift(item);
      await writeDb(db);
      return item;
    });
  }

  async updateGalleryItem(
    id: string,
    patch: Partial<Omit<GalleryItem, "id" | "createdAt">>
  ): Promise<GalleryItem | null> {
    return serializeWrite(async () => {
      const db = await readDb();
      const idx = db.gallery.findIndex((g) => g.id === id);
      if (idx === -1) return null;
      db.gallery[idx] = {
        ...db.gallery[idx],
        ...patch,
        id,
      };
      await writeDb(db);
      return db.gallery[idx];
    });
  }

  async deleteGalleryItem(id: string): Promise<boolean> {
    return serializeWrite(async () => {
      const db = await readDb();
      const before = db.gallery.length;
      db.gallery = db.gallery.filter((g) => g.id !== id);
      if (db.gallery.length === before) return false;
      await writeDb(db);
      return true;
    });
  }

  async getInquiries(): Promise<Inquiry[]> {
    const db = await readDb();
    return db.inquiries;
  }

  async createInquiry(
    input: Omit<Inquiry, "id" | "status" | "createdAt">
  ): Promise<Inquiry> {
    return serializeWrite(async () => {
      const db = await readDb();
      const inquiry: Inquiry = {
        ...input,
        id: generateId("inq"),
        status: "new",
        createdAt: new Date().toISOString(),
      };
      db.inquiries.unshift(inquiry);
      await writeDb(db);
      return inquiry;
    });
  }

  async updateInquiryStatus(
    id: string,
    status: InquiryStatus
  ): Promise<Inquiry | null> {
    return serializeWrite(async () => {
      const db = await readDb();
      const idx = db.inquiries.findIndex((i) => i.id === id);
      if (idx === -1) return null;
      db.inquiries[idx].status = status;
      await writeDb(db);
      return db.inquiries[idx];
    });
  }

  async deleteInquiry(id: string): Promise<boolean> {
    return serializeWrite(async () => {
      const db = await readDb();
      const before = db.inquiries.length;
      db.inquiries = db.inquiries.filter((i) => i.id !== id);
      if (db.inquiries.length === before) return false;
      await writeDb(db);
      return true;
    });
  }

  async saveUploadedFile(
    originalName: string,
    buffer: Buffer
  ): Promise<{ filename: string; url: string }> {
    await ensureStorageReady();
    const ext = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".bin";
    const safeBase = path
      .basename(originalName, path.extname(originalName))
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "-")
      .slice(0, 32) || "file";
    const filename = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}-${safeBase}${ext}`;
    const fullPath = path.join(UPLOADS_DIR, filename);
    await fs.writeFile(fullPath, buffer);
    return {
      filename,
      url: `/api/uploads/${filename}`,
    };
  }

  async readUploadedFile(filename: string): Promise<Buffer | null> {
    const cleanName = path.basename(filename);
    if (!cleanName || cleanName !== filename) return null;
    const fullPath = path.join(UPLOADS_DIR, cleanName);
    try {
      return await fs.readFile(fullPath);
    } catch {
      return null;
    }
  }
}
