import {
  DatabaseSchema,
  GalleryItem,
  Inquiry,
  InquiryStatus,
  Product,
  SiteInfo,
} from "@/types";
import { LocalDataStore } from "./local-store";
import { NetlifyBlobsStore } from "./netlify-blobs-store";
import { IDataStore, StorageBackendKind } from "./types";

function shouldTryNetlifyBlobs(): boolean {
  const g = globalThis as unknown as { netlifyBlobsContext?: unknown };
  return Boolean(
    g.netlifyBlobsContext ||
      process.env.NETLIFY_BLOBS_CONTEXT ||
      process.env.NETLIFY === "true" ||
      (process.env.NETLIFY_SITE_ID && process.env.NETLIFY_AUTH_TOKEN)
  );
}

function isMissingBlobsEnvError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const name = (err as { name?: string }).name || "";
  const message = (err as { message?: string }).message || "";
  return (
    name === "MissingBlobsEnvironmentError" ||
    message.includes("has not been configured to use Netlify Blobs")
  );
}

class AdaptiveDataStore implements IDataStore {
  private readonly blobs = new NetlifyBlobsStore();
  private readonly local = new LocalDataStore();

  private async run<T>(fn: (s: IDataStore) => Promise<T>): Promise<T> {
    if (shouldTryNetlifyBlobs()) {
      try {
        return await fn(this.blobs);
      } catch (err) {
        if (isMissingBlobsEnvError(err)) {
          return fn(this.local);
        }
        throw err;
      }
    }
    return fn(this.local);
  }

  getStorageBackend(): Promise<StorageBackendKind> {
    return this.run((s) => s.getStorageBackend());
  }

  getDatabase(): Promise<DatabaseSchema> {
    return this.run((s) => s.getDatabase());
  }

  getSiteInfo(): Promise<SiteInfo> {
    return this.run((s) => s.getSiteInfo());
  }

  updateSiteInfo(patch: Partial<SiteInfo>): Promise<SiteInfo> {
    return this.run((s) => s.updateSiteInfo(patch));
  }

  getProducts(onlyPublished?: boolean): Promise<Product[]> {
    return this.run((s) => s.getProducts(onlyPublished));
  }

  getProductById(id: string): Promise<Product | null> {
    return this.run((s) => s.getProductById(id));
  }

  createProduct(
    input: Omit<Product, "id" | "createdAt" | "updatedAt">
  ): Promise<Product> {
    return this.run((s) => s.createProduct(input));
  }

  updateProduct(
    id: string,
    patch: Partial<Omit<Product, "id" | "createdAt">>
  ): Promise<Product | null> {
    return this.run((s) => s.updateProduct(id, patch));
  }

  deleteProduct(id: string): Promise<boolean> {
    return this.run((s) => s.deleteProduct(id));
  }

  getGallery(): Promise<GalleryItem[]> {
    return this.run((s) => s.getGallery());
  }

  createGalleryItem(
    input: Omit<GalleryItem, "id" | "createdAt">
  ): Promise<GalleryItem> {
    return this.run((s) => s.createGalleryItem(input));
  }

  updateGalleryItem(
    id: string,
    patch: Partial<Omit<GalleryItem, "id" | "createdAt">>
  ): Promise<GalleryItem | null> {
    return this.run((s) => s.updateGalleryItem(id, patch));
  }

  deleteGalleryItem(id: string): Promise<boolean> {
    return this.run((s) => s.deleteGalleryItem(id));
  }

  getInquiries(): Promise<Inquiry[]> {
    return this.run((s) => s.getInquiries());
  }

  createInquiry(
    input: Omit<Inquiry, "id" | "status" | "createdAt">
  ): Promise<Inquiry> {
    return this.run((s) => s.createInquiry(input));
  }

  updateInquiryStatus(id: string, status: InquiryStatus): Promise<Inquiry | null> {
    return this.run((s) => s.updateInquiryStatus(id, status));
  }

  deleteInquiry(id: string): Promise<boolean> {
    return this.run((s) => s.deleteInquiry(id));
  }

  saveUploadedFile(
    filename: string,
    buffer: Buffer
  ): Promise<{ filename: string; url: string }> {
    return this.run((s) => s.saveUploadedFile(filename, buffer));
  }

  readUploadedFile(filename: string): Promise<Buffer | null> {
    return this.run((s) => s.readUploadedFile(filename));
  }
}

const globalForStore = globalThis as unknown as { __tradeStore?: IDataStore };

export const store: IDataStore =
  globalForStore.__tradeStore ?? new AdaptiveDataStore();

if (process.env.NODE_ENV !== "production") {
  globalForStore.__tradeStore = store;
}
