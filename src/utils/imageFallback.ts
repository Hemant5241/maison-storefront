import type { CategorySlug } from '../types';

export const FALLBACK_IMAGE_SRC = `${import.meta.env.BASE_URL}images/fallback-editorial.svg`;

export function resolveAssetPath(path: string): string {
  if (!path) {
    return FALLBACK_IMAGE_SRC;
  }
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const normalized = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${normalized}`;
}

export const CATEGORY_FALLBACK_ACCENTS: Record<
  CategorySlug,
  { bg: string; label: string }
> = {
  accessories: { bg: '#FCECE9', label: 'Accessories' },
  clothing: { bg: '#E9EEFA', label: 'Clothing' },
  jewellery: { bg: '#F3EFFB', label: 'Jewellery' },
  lifestyle: { bg: '#FDF8E1', label: 'Lifestyle' },
};
