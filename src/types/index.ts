export interface SiteStat {
  label: string;
  labelZh?: string;
  value: string;
}

export interface SiteAdvantage {
  title: string;
  titleZh?: string;
  description: string;
  descriptionZh?: string;
}

export interface SiteInfo {
  companyName: string;
  companyNameZh?: string;
  tagline: string;
  taglineZh?: string;
  logoUrl: string;
  heroTitle: string;
  heroTitleZh?: string;
  heroSubtitle: string;
  heroSubtitleZh?: string;
  heroImageUrl: string;
  aboutTitle: string;
  aboutTitleZh?: string;
  aboutDescription: string;
  aboutDescriptionZh?: string;
  stats: SiteStat[];
  advantages: SiteAdvantage[];
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  addressZh?: string;
  workingHours: string;
  workingHoursZh?: string;
}

export interface ProductSpec {
  label: string;
  labelZh?: string;
  value: string;
  valueZh?: string;
}

export interface Product {
  id: string;
  name: string;
  nameZh?: string;
  modelCode: string;
  category: string;
  categoryZh?: string;
  summary: string;
  summaryZh?: string;
  description: string;
  descriptionZh?: string;
  images: string[];
  highlights: string[];
  highlightsZh?: string[];
  specs: ProductSpec[];
  applications: string[];
  applicationsZh?: string[];
  pdfUrl?: string;
  moq?: string;
  moqZh?: string;
  leadTime?: string;
  leadTimeZh?: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export type GalleryCategory = "factory" | "equipment" | "certificate" | "case";

export interface GalleryItem {
  id: string;
  title: string;
  titleZh?: string;
  category: GalleryCategory;
  imageUrl: string;
  description: string;
  descriptionZh?: string;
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
