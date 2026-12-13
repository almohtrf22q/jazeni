export type Language = 'ar' | 'en';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface MenuCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  group: 'food' | 'beverages' | 'desserts' | 'services';
  complianceNotice?: BilingualText;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameAr: string;
  nameEn: string;
  price: number;
  image?: string;
  customVisual?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  isTobacco?: boolean;
}

export interface MenuData {
  currency: BilingualText;
  taxNotice: BilingualText;
  pdfMenuUrl: string;
  categories: MenuCategory[];
  items: MenuItem[];
}

export interface OfferItem {
  id: string;
  image: string;
  tagAr: string;
  tagEn: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  ctaAr: string;
  ctaEn: string;
  href: string;
}

export interface OffersData {
  visible: boolean;
  items: OfferItem[];
}

export interface SiteConfig {
  brand: {
    nameEn: string;
    nameAr: string;
    hotelEn: string;
    hotelAr: string;
    cityEn: string;
    cityAr: string;
  };
  location: {
    googleMapsUrl: string;
    embedQuery: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
  };
  social: {
    instagram: string;
    facebook: string;
    tiktok: string;
    snapchat: string;
  };
  analytics: {
    ga4MeasurementId: string;
    metaPixelId: string;
  };
}

export type GalleryCategory =
  | 'all'
  | 'buffet'
  | 'coffee'
  | 'juices'
  | 'desserts'
  | 'seating'
  | 'hotel';

export interface GalleryItem {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  titleAr: string;
  titleEn: string;
  altAr: string;
  altEn: string;
  aspectClass: string;
}
