import {
  DatabaseSchema,
  GalleryItem,
  Inquiry,
  InquiryStatus,
  Product,
  SiteInfo,
} from "@/types";

export type StorageBackendKind =
  | "netlify-blobs"
  | "local-disk"
  | "temp-disk"
  | "memory";

/**
 * 存储抽象接口：
 * - 在 Netlify 云端自动使用 netlify-blobs-store.ts（Netlify Blobs 强一致持久化存储）
 * - 在本机开发自动使用 local-store.ts（项目目录 storage/data.json + storage/uploads/）
 */
export interface IDataStore {
  getStorageBackend(): Promise<StorageBackendKind>;
  getDatabase(): Promise<DatabaseSchema>;
  getSiteInfo(): Promise<SiteInfo>;
  updateSiteInfo(patch: Partial<SiteInfo>): Promise<SiteInfo>;

  getProducts(onlyPublished?: boolean): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
  createProduct(
    input: Omit<Product, "id" | "createdAt" | "updatedAt">
  ): Promise<Product>;
  updateProduct(
    id: string,
    patch: Partial<Omit<Product, "id" | "createdAt">>
  ): Promise<Product | null>;
  deleteProduct(id: string): Promise<boolean>;

  getGallery(): Promise<GalleryItem[]>;
  createGalleryItem(
    input: Omit<GalleryItem, "id" | "createdAt">
  ): Promise<GalleryItem>;
  updateGalleryItem(
    id: string,
    patch: Partial<Omit<GalleryItem, "id" | "createdAt">>
  ): Promise<GalleryItem | null>;
  deleteGalleryItem(id: string): Promise<boolean>;

  getInquiries(): Promise<Inquiry[]>;
  createInquiry(
    input: Omit<Inquiry, "id" | "status" | "createdAt">
  ): Promise<Inquiry>;
  updateInquiryStatus(id: string, status: InquiryStatus): Promise<Inquiry | null>;
  deleteInquiry(id: string): Promise<boolean>;

  saveUploadedFile(
    filename: string,
    buffer: Buffer
  ): Promise<{ filename: string; url: string }>;
  readUploadedFile(filename: string): Promise<Buffer | null>;
}
