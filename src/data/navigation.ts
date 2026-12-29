import type { CategorySlug } from '../types';

export interface PrimaryNavLink {
  label: string;
  to: string;
  isShopTrigger?: boolean;
}

export interface MegaMenuCategoryItem {
  slug: CategorySlug;
  label: string;
  tagline: string;
  description: string;
  accent: 'coral' | 'cobalt' | 'lavender' | 'butter';
  to: string;
  subLinks: { label: string; to: string }[];
}

export interface MegaMenuHighlight {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  to: string;
}

export interface SearchSuggestion {
  label: string;
  description: string;
  to: string;
  tag: string;
}

export interface FooterLinkItem {
  label: string;
  to: string;
  external?: boolean;
  isMailto?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export const ANNOUNCEMENT_ITEMS: string[] = [
  'Complimentary delivery across India on orders ₹5,000 and above',
  'Mumbai & Delhi Atelier Pickup available',
  'MAISON — Luxury, with a little more life.',
];

export const PRIMARY_NAV_LINKS: PrimaryNavLink[] = [
  { label: 'Shop', to: '/shop', isShopTrigger: true },
  { label: 'Accessories', to: '/category/accessories' },
  { label: 'Clothing', to: '/category/clothing' },
  { label: 'Jewellery', to: '/category/jewellery' },
  { label: 'Lifestyle', to: '/category/lifestyle' },
  { label: 'About', to: '/about' },
];

export const MEGA_MENU_CATEGORIES: MegaMenuCategoryItem[] = [
  {
    slug: 'accessories',
    label: 'Accessories',
    tagline: 'Sculpted Leather & Silk',
    description:
      'Architectural totes, hand-rolled silk scarves, and tactile travel pieces.',
    accent: 'coral',
    to: '/category/accessories',
    subLinks: [
      { label: 'All Accessories', to: '/category/accessories' },
      { label: 'Leather Totes & Bags', to: '/shop?category=accessories&q=tote' },
      { label: 'Silk Scarves', to: '/shop?category=accessories&q=silk' },
    ],
  },
  {
    slug: 'clothing',
    label: 'Clothing',
    tagline: 'Fluid Tailoring',
    description:
      'Relaxed linen suiting, handloom silk shirts, and sun-washed resort layers.',
    accent: 'cobalt',
    to: '/category/clothing',
    subLinks: [
      { label: 'All Clothing', to: '/category/clothing' },
      { label: 'Tailored Outerwear', to: '/shop?category=clothing&q=trench' },
      { label: 'Linen & Silk Separates', to: '/shop?category=clothing&q=linen' },
    ],
  },
  {
    slug: 'jewellery',
    label: 'Jewellery',
    tagline: 'Heirloom Form',
    description:
      '18k gold vermeil cuffs, baroque pearl drops, and hand-cast signet rings.',
    accent: 'lavender',
    to: '/category/jewellery',
    subLinks: [
      { label: 'All Jewellery', to: '/category/jewellery' },
      { label: 'Sculptural Rings', to: '/shop?category=jewellery&q=ring' },
      { label: 'Earrings & Cuffs', to: '/shop?category=jewellery&q=earring' },
    ],
  },
  {
    slug: 'lifestyle',
    label: 'Lifestyle',
    tagline: 'Objects for Living',
    description:
      'Wheel-thrown stoneware, botanical candles, and vibrant table textiles.',
    accent: 'butter',
    to: '/category/lifestyle',
    subLinks: [
      { label: 'All Lifestyle', to: '/category/lifestyle' },
      { label: 'Ceramic Vessels', to: '/shop?category=lifestyle&q=ceramic' },
      { label: 'Home & Fragrance', to: '/shop?category=lifestyle&q=candle' },
    ],
  },
];

export const MEGA_MENU_HIGHLIGHTS: MegaMenuHighlight[] = [
  {
    eyebrow: 'Seasonal Edit',
    title: 'New Arrivals — Sunlit Atelier',
    description:
      'Color-forward silhouettes in Mulberry silk, cobalt linen, and brushed vermeil.',
    ctaLabel: 'Explore New Arrivals',
    to: '/shop?sort=newest',
  },
  {
    eyebrow: 'Atelier Philosophy',
    title: 'Luxury, with a little more life.',
    description:
      'Crafted in limited runs across our Mumbai and New Delhi studios.',
    ctaLabel: 'Read Our Story',
    to: '/about',
  },
];

export const SEARCH_SUGGESTIONS: SearchSuggestion[] = [
  {
    label: 'All Pieces',
    description: 'Browse the complete MAISON collection',
    to: '/shop',
    tag: 'Catalog',
  },
  {
    label: 'Accessories',
    description: 'Leather bags, silk scarves, and sunglasses',
    to: '/category/accessories',
    tag: 'Category',
  },
  {
    label: 'Clothing',
    description: 'Tailored coats, silk shirts, and linen trousers',
    to: '/category/clothing',
    tag: 'Category',
  },
  {
    label: 'Jewellery',
    description: '18k vermeil rings, cuffs, and pearl earrings',
    to: '/category/jewellery',
    tag: 'Category',
  },
  {
    label: 'Lifestyle',
    description: 'Hand-thrown ceramics, candles, and home textiles',
    to: '/category/lifestyle',
    tag: 'Category',
  },
  {
    label: 'New Arrivals',
    description: 'Latest seasonal releases from the atelier',
    to: '/shop?sort=newest',
    tag: 'Edit',
  },
  {
    label: 'Silk Trench',
    description: 'Search for tailored silk and outerwear',
    to: '/shop?q=silk',
    tag: 'Query',
  },
  {
    label: 'Sculptural Ring',
    description: 'Search for rings and brass objects',
    to: '/shop?q=ring',
    tag: 'Query',
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Shop',
    links: [
      { label: 'All Pieces', to: '/shop' },
      { label: 'New Arrivals', to: '/shop?sort=newest' },
      { label: 'Accessories', to: '/category/accessories' },
      { label: 'Clothing', to: '/category/clothing' },
      { label: 'Jewellery', to: '/category/jewellery' },
      { label: 'Lifestyle', to: '/category/lifestyle' },
    ],
  },
  {
    title: 'Customer Service',
    links: [
      { label: 'Shipping & Delivery', to: '/about#shipping' },
      { label: 'Returns & Exchanges', to: '/about#returns' },
      { label: 'Garment & Object Care', to: '/about#care' },
      { label: 'Frequently Asked Questions', to: '/about#faq' },
      { label: 'Contact Concierge', to: '/about#contact' },
    ],
  },
  {
    title: 'About & Connect',
    links: [
      { label: 'Our Story & Craft', to: '/about' },
      { label: 'Mumbai & Delhi Ateliers', to: '/about#contact' },
      {
        label: 'concierge@maison-atelier.example',
        to: 'mailto:concierge@maison-atelier.example',
        isMailto: true,
      },
      { label: 'Journal & Social', to: '/about#social' },
      {
        label: 'Instagram (@maison.atelier)',
        to: 'https://www.instagram.com/',
        external: true,
      },
      {
        label: 'Pinterest Archive',
        to: 'https://www.pinterest.com/',
        external: true,
      },
    ],
  },
];
