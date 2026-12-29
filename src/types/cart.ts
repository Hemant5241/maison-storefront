import type { CategorySlug, ProductColor, ProductImage } from './product';

export type DeliveryOption = 'standard' | 'express' | 'atelier_pickup';

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  priceInr: number;
  image: ProductImage;
  category: CategorySlug;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
}

export interface AddToCartOptions {
  color?: ProductColor;
  size?: string;
  quantity?: number;
  openDrawer?: boolean;
}
