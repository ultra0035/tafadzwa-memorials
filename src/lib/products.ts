import productsData from "../data/products.json";
import settingsData from "../data/settings.json";

export type Category =
  | "single"
  | "double"
  | "glass-front"
  | "headstone-only"
  | "children";

export interface Product {
  code: string;
  name: string;
  slug: string;
  category: Category;
  priceUsd: number | null;
  materials: string[];
  cementSlabOption: boolean;
  cementSlabPriceUsd: number | null;
  description: string;
  images: string[];
  active: boolean;
  sortOrder: number;
}

export interface SiteSettings {
  businessName: string;
  promise: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  facebookName: string;
  openingHours: string;
  currency: string;
  fromPriceUsd: number | null;
  deliveryDays: number | null;
  depositPercentage: number | null;
  checkoutEnabled: boolean;
}

export function getActiveProducts(): Product[] {
  return (productsData as Product[])
    .filter((p) => p.active)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getProductBySlug(slug: string): Product | undefined {
  return getActiveProducts().find((p) => p.slug === slug);
}

export function getSettings(): SiteSettings {
  return settingsData as SiteSettings;
}

export function formatPrice(priceUsd: number | null, currency = "USD"): string {
  if (priceUsd == null) return "Price on request";
  return `${currency} ${priceUsd.toLocaleString("en-US")}`;
}
