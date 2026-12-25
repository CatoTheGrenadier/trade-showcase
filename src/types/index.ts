export interface SiteStat {
  label: string;
  value: string;
}

export interface SiteAdvantage {
  title: string;
  description: string;
}

export interface SiteInfo {
  companyName: string;
  tagline: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  aboutTitle: string;
  aboutDescription: string;
  stats: SiteStat[];
  advantages: SiteAdvantage[];
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  workingHours: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  modelCode: string;
  category: string;
  summary: string;
  description: string;
  images: string[];
  highlights: string[];
  specs: ProductSpec[];
  applications: string[];
  pdfUrl?: string;
  moq?: string;
  leadTime?: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export type GalleryCategory = "factory" | "equipment" | "certificate" | "case";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  description: string;
  createdAt: string;
}

export type InquiryStatus = "new" | "contacted" | "archived";

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  country?: string;
  productId?: string;
  productName?: string;
  quantity?: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface DatabaseSchema {
  siteInfo: SiteInfo;
  products: Product[];
  gallery: GalleryItem[];
  inquiries: Inquiry[];
}
