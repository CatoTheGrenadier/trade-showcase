import fs from "fs/promises";
import os from "os";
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
import { IDataStore, StorageBackendKind } from "./types";

const IS_SERVERLESS = Boolean(
  process.env.NETLIFY === "true" ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.VERCEL === "1"
);

const PROJECT_STORAGE_DIR = path.join(process.cwd(), "storage");
const TMP_STORAGE_DIR = path.join(os.tmpdir(), "trade-showcase-storage");

let resolvedStorageDir: string | null = null;
let useMemoryOnly = false;
let memoryDb: DatabaseSchema | null = null;
let cachedDiskDb: { data: DatabaseSchema; mtimeMs: number; file: string } | null =
  null;
let inflightLocalRead: Promise<DatabaseSchema> | null = null;
const memoryUploads = new Map<string, Buffer>();

let writeQueue: Promise<void> = Promise.resolve();

function serializeWrite<T>(fn: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(fn, fn);
  writeQueue = result.then(
    () => undefined,
    () => undefined
  );
  return result;
}

async function tryPrepareDir(dir: string): Promise<boolean> {
  try {
    const uploadsDir = path.join(dir, "uploads");
    const dataFile = path.join(dir, "data.json");
    await fs.mkdir(uploadsDir, { recursive: true });
    try {
      await fs.access(dataFile);
    } catch {
      const seed = createSeedData();
      await fs.writeFile(dataFile, JSON.stringify(seed, null, 2), "utf8");
    }
    return true;
  } catch {
    return false;
  }
}

async function ensureStorageReady(): Promise<{
  mode: "disk" | "memory";
  dataFile?: string;
  uploadsDir?: string;
}> {
  if (useMemoryOnly) {
    if (!memoryDb) memoryDb = createSeedData();
    return { mode: "memory" };
  }

  if (resolvedStorageDir) {
    return {
      mode: "disk",
      dataFile: path.join(resolvedStorageDir, "data.json"),
      uploadsDir: path.join(resolvedStorageDir, "uploads"),
    };
  }

  // In serverless runtimes (Netlify / AWS Lambda / Vercel), process.cwd() is read-only.
  const candidates = IS_SERVERLESS
    ? [TMP_STORAGE_DIR]
    : [PROJECT_STORAGE_DIR, TMP_STORAGE_DIR];

  for (const dir of candidates) {
    if (await tryPrepareDir(dir)) {
      resolvedStorageDir = dir;
      return {
        mode: "disk",
        dataFile: path.join(dir, "data.json"),
        uploadsDir: path.join(dir, "uploads"),
      };
    }
  }

  useMemoryOnly = true;
  memoryDb = createSeedData();
  return { mode: "memory" };
}

async function readDb(): Promise<DatabaseSchema> {
  if (inflightLocalRead) return inflightLocalRead;

  const promise = (async () => {
    try {
      const ctx = await ensureStorageReady();
      if (ctx.mode === "memory" || !ctx.dataFile) {
        if (!memoryDb) memoryDb = createSeedData();
        return memoryDb;
      }

      try {
        const stat = await fs.stat(ctx.dataFile);
        if (
          cachedDiskDb &&
          cachedDiskDb.file === ctx.dataFile &&
          cachedDiskDb.mtimeMs === stat.mtimeMs
        ) {
          return cachedDiskDb.data;
        }
        const raw = await fs.readFile(ctx.dataFile, "utf8");
        const parsed = JSON.parse(raw) as DatabaseSchema;
        cachedDiskDb = {
          data: parsed,
          mtimeMs: stat.mtimeMs,
          file: ctx.dataFile,
        };
        return parsed;
      } catch {
        const seed = createSeedData();
        try {
          await fs.writeFile(ctx.dataFile, JSON.stringify(seed, null, 2), "utf8");
          const stat = await fs.stat(ctx.dataFile);
          cachedDiskDb = {
            data: seed,
            mtimeMs: stat.mtimeMs,
            file: ctx.dataFile,
          };
        } catch {
          useMemoryOnly = true;
          memoryDb = seed;
        }
        return seed;
      }
    } finally {
      inflightLocalRead = null;
    }
  })();

  inflightLocalRead = promise;
  return promise;
}

async function writeDb(db: DatabaseSchema): Promise<void> {
  const ctx = await ensureStorageReady();
  if (ctx.mode === "memory" || !ctx.dataFile) {
    memoryDb = db;
    return;
  }

  const serialized = JSON.stringify(db, null, 2);
  try {
    const tmpFile = `${ctx.dataFile}.${Date.now()}.tmp`;
    await fs.writeFile(tmpFile, serialized, "utf8");
    try {
      await fs.rename(tmpFile, ctx.dataFile);
    } catch {
      await fs.writeFile(ctx.dataFile, serialized, "utf8");
      await fs.unlink(tmpFile).catch(() => undefined);
    }
    const stat = await fs.stat(ctx.dataFile);
    cachedDiskDb = { data: db, mtimeMs: stat.mtimeMs, file: ctx.dataFile };
  } catch {
    useMemoryOnly = true;
    memoryDb = db;
  }
}

function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(5).toString("hex")}`;
}

export class LocalDataStore implements IDataStore {
  async getStorageBackend(): Promise<StorageBackendKind> {
    const ctx = await ensureStorageReady();
    if (ctx.mode === "memory") return "memory";
    return resolvedStorageDir === PROJECT_STORAGE_DIR
      ? "local-disk"
      : "temp-disk";
  }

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
    return onlyPublished ? db.products.filter((p) => p.published) : db.products;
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
    const ctx = await ensureStorageReady();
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

    if (ctx.mode === "memory" || !ctx.uploadsDir) {
      memoryUploads.set(filename, buffer);
    } else {
      try {
        await fs.writeFile(path.join(ctx.uploadsDir, filename), buffer);
      } catch {
        memoryUploads.set(filename, buffer);
      }
    }

    return {
      filename,
      url: `/api/uploads/${filename}`,
    };
  }

  async readUploadedFile(filename: string): Promise<Buffer | null> {
    const cleanName = path.basename(filename);
    if (!cleanName || cleanName !== filename) return null;

    if (memoryUploads.has(cleanName)) {
      return memoryUploads.get(cleanName) || null;
    }

    const ctx = await ensureStorageReady();
    if (!ctx.uploadsDir) return null;
    try {
      return await fs.readFile(path.join(ctx.uploadsDir, cleanName));
    } catch {
      return null;
    }
  }
}
