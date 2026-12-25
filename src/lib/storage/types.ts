import {
  DatabaseSchema,
  GalleryItem,
  Inquiry,
  InquiryStatus,
  Product,
  SiteInfo,
} from "@/types";

/**
 * 存储抽象接口：
 * 当前由 local-store.ts 实现（本地 JSON + storage/uploads/）。
 * 未来切换至国内云服务（如腾讯云 CloudBase / 阿里云 OSS）或海外服务（Supabase / Cloudflare R2）时，
 * 只需实现此接口并在 index.ts 替换导出即可，前后台页面无需改动。
 */
export interface IDataStore {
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
