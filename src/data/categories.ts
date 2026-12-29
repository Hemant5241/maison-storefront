import type { CategoryMeta, CategorySlug } from '../types';

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'Tactile Companions',
    description:
      'Full-grain Italian & Indian calfskin leather totes, hand-rolled Mulberry silk foulards, and sculpted acetate frames.',
    accent: 'coral',
    image: '/images/categories/accessories.jpg',
    alt: 'Coral pebbled calfskin tote bag, tortoiseshell sunglasses, and silk scarf on warm plaster plinth',
  },
  {
    slug: 'clothing',
    name: 'Clothing',
    tagline: 'Fluid Tailoring',
    description:
      'Luminous Mulberry silk trenches, breathable linen-silk suiting, and sunlit silhouettes draped in our Mumbai atelier.',
    accent: 'lavender',
    image: '/images/categories/clothing.jpg',
    alt: 'Editorial model wearing a lavender Mulberry silk trench coat over ivory pleated trousers',
  },
  {
    slug: 'jewellery',
    name: 'Jewellery',
    tagline: 'Sculptural Vermeil',
    description:
      '18k gold vermeil cuffs, hammered signet rings, and organic baroque freshwater pearls cast in small artisanal runs.',
    accent: 'cobalt',
    image: '/images/categories/jewellery.jpg',
    alt: 'Sculptural 18k brushed gold cuff bracelet, baroque pearl earrings, and signet ring on travertine',
  },
  {
    slug: 'lifestyle',
    name: 'Lifestyle',
    tagline: 'Objects for Living',
    description:
      'Wheel-thrown cobalt stoneware vessels, pure Indian beeswax candles, and unbleached organic flax table linens.',
    accent: 'butter',
    image: '/images/categories/lifestyle.jpg',
    alt: 'Cobalt glazed stoneware vase with botanicals and fluted beeswax candle on cream linen',
  },
];

export function getCategoryBySlug(slug?: string): CategoryMeta | undefined {
  if (!slug) {
    return undefined;
  }
  return CATEGORIES.find((cat) => cat.slug === (slug as CategorySlug));
}
