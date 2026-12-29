import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import type { CategorySlug, FilterState, Product, SortOption } from '../types';

const VALID_CATEGORIES = new Set<CategorySlug>([
  'accessories',
  'clothing',
  'jewellery',
  'lifestyle',
]);

const VALID_SORTS = new Set<SortOption>([
  'featured',
  'newest',
  'price_asc',
  'price_desc',
  'name_asc',
]);

export const MAX_CATALOG_PRICE_INR = 30000;
export const MIN_CATALOG_PRICE_INR = 2000;

function parseListParam(raw: string | null): string[] {
  if (!raw) {
    return [];
  }
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parsePriceParam(raw: string | null): number | null {
  if (!raw) {
    return null;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }
  return parsed;
}

export interface UseProductFiltersOptions {
  fixedCategory?: CategorySlug;
}

export function useProductFilters(options?: UseProductFiltersOptions) {
  const fixedCategory = options?.fixedCategory;
  const [searchParams, setSearchParams] = useSearchParams();
  const urlSearchString = searchParams.toString();
  const [pendingOverride, setPendingOverride] = useState<{
    baseUrl: string;
    nextSearch: string;
  } | null>(null);

  const effectiveSearchString =
    pendingOverride && pendingOverride.baseUrl === urlSearchString
      ? pendingOverride.nextSearch
      : urlSearchString;

  const filters = useMemo<FilterState>(() => {
    const params = new URLSearchParams(effectiveSearchString);
    const query = params.get('q') ?? '';
    const rawCats = parseListParam(params.get('category')).filter(
      (cat): cat is CategorySlug => VALID_CATEGORIES.has(cat as CategorySlug),
    );
    const categories = fixedCategory ? [fixedCategory] : rawCats;
    const colors = parseListParam(params.get('color'));
    const sizes = parseListParam(params.get('size'));
    const minPriceInr = parsePriceParam(params.get('minPrice'));
    const maxPriceInr = parsePriceParam(params.get('maxPrice'));
    const rawSort = params.get('sort');
    const sort: SortOption = VALID_SORTS.has(rawSort as SortOption)
      ? (rawSort as SortOption)
      : 'featured';

    return {
      query,
      categories,
      colors,
      sizes,
      minPriceInr,
      maxPriceInr,
      sort,
    };
  }, [fixedCategory, effectiveSearchString]);

  const updateParams = useCallback(
    (updater: (next: URLSearchParams) => void) => {
      const next = new URLSearchParams(effectiveSearchString);
      updater(next);
      const nextSearch = next.toString();
      setPendingOverride({ baseUrl: urlSearchString, nextSearch });
      setSearchParams(next, { replace: true });
    },
    [effectiveSearchString, setSearchParams, urlSearchString],
  );

  const setQuery = useCallback(
    (query: string) => {
      updateParams((next) => {
        if (query.trim()) {
          next.set('q', query);
        } else {
          next.delete('q');
        }
      });
    },
    [updateParams],
  );

  const toggleCategory = useCallback(
    (slug: CategorySlug) => {
      if (fixedCategory) {
        return;
      }
      updateParams((next) => {
        const current = parseListParam(next.get('category')).filter(
          (item): item is CategorySlug =>
            VALID_CATEGORIES.has(item as CategorySlug),
        );
        const updated = current.includes(slug)
          ? current.filter((item) => item !== slug)
          : [...current, slug];
        if (updated.length > 0) {
          next.set('category', updated.join(','));
        } else {
          next.delete('category');
        }
      });
    },
    [fixedCategory, updateParams],
  );

  const toggleColor = useCallback(
    (colorName: string) => {
      updateParams((next) => {
        const current = parseListParam(next.get('color'));
        const exists = current.some(
          (c) => c.toLowerCase() === colorName.toLowerCase(),
        );
        const updated = exists
          ? current.filter((c) => c.toLowerCase() !== colorName.toLowerCase())
          : [...current, colorName];
        if (updated.length > 0) {
          next.set('color', updated.join(','));
        } else {
          next.delete('color');
        }
      });
    },
    [updateParams],
  );

  const toggleSize = useCallback(
    (size: string) => {
      updateParams((next) => {
        const current = parseListParam(next.get('size'));
        const updated = current.includes(size)
          ? current.filter((s) => s !== size)
          : [...current, size];
        if (updated.length > 0) {
          next.set('size', updated.join(','));
        } else {
          next.delete('size');
        }
      });
    },
    [updateParams],
  );

  const setMaxPrice = useCallback(
    (maxPriceInr: number | null) => {
      updateParams((next) => {
        if (maxPriceInr === null || maxPriceInr >= MAX_CATALOG_PRICE_INR) {
          next.delete('maxPrice');
        } else {
          next.set('maxPrice', String(maxPriceInr));
        }
      });
    },
    [updateParams],
  );

  const setSort = useCallback(
    (sort: SortOption) => {
      updateParams((next) => {
        if (sort === 'featured') {
          next.delete('sort');
        } else {
          next.set('sort', sort);
        }
      });
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    setPendingOverride({ baseUrl: urlSearchString, nextSearch: '' });
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams, urlSearchString]);

  const filteredProducts = useMemo<Product[]>(() => {
    const q = filters.query.trim().toLowerCase();
    const colorSet = new Set(filters.colors.map((c) => c.toLowerCase()));
    const sizeSet = new Set(filters.sizes);

    const matched = PRODUCTS.filter((product) => {
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(product.category)
      ) {
        return false;
      }

      if (colorSet.size > 0) {
        const hasColor = product.colors.some((c) =>
          colorSet.has(c.name.toLowerCase()),
        );
        if (!hasColor) {
          return false;
        }
      }

      if (sizeSet.size > 0) {
        const hasSize = product.sizes.some((s) => sizeSet.has(s));
        if (!hasSize) {
          return false;
        }
      }

      if (
        filters.minPriceInr !== null &&
        product.priceInr < filters.minPriceInr
      ) {
        return false;
      }

      if (
        filters.maxPriceInr !== null &&
        product.priceInr > filters.maxPriceInr
      ) {
        return false;
      }

      if (q) {
        const haystack = [
          product.name,
          product.shortDescription,
          product.description,
          product.category,
          product.subcategory,
          ...product.tags,
          ...product.colors.map((c) => c.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...matched];
    switch (filters.sort) {
      case 'price_asc':
        sorted.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case 'name_asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.query.trim()) count += 1;
    if (!fixedCategory) count += filters.categories.length;
    count += filters.colors.length;
    count += filters.sizes.length;
    if (filters.minPriceInr !== null || filters.maxPriceInr !== null) count += 1;
    return count;
  }, [filters, fixedCategory]);

  return {
    filters,
    filteredProducts,
    activeFilterCount,
    setQuery,
    toggleCategory,
    toggleColor,
    toggleSize,
    setMaxPrice,
    setSort,
    resetFilters,
  };
}
