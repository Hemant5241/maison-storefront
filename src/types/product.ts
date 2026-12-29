export type CategorySlug = 'accessories' | 'clothing' | 'jewellery' | 'lifestyle';

export interface ProductImage {
  src: string;
  alt: string;
  aspectRatio?: '3:4' | '4:5' | '1:1';
}

export interface ProductColor {
  name: string;
  hex: string;
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  details: string[];
  priceInr: number;
  compareAtPriceInr?: number;
  images: ProductImage[];
  category: CategorySlug;
  subcategory: string;
  colors: ProductColor[];
  sizes: string[];
  stockStatus: StockStatus;
  featured: boolean;
  newArrival: boolean;
  trending: boolean;
  badge?: string;
  tags: string[];
}

export type SortOption = 'featured' | 'newest' | 'price_asc' | 'price_desc' | 'name_asc';

export interface FilterState {
  query: string;
  categories: CategorySlug[];
  colors: string[];
  sizes: string[];
  minPriceInr: number | null;
  maxPriceInr: number | null;
  sort: SortOption;
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  accent: 'coral' | 'lavender' | 'cobalt' | 'butter';
  image: string;
  alt: string;
}
