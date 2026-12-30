import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useId } from 'react';
import { CATEGORIES } from '../../data/categories';
import { getAllFilterColors, getAllFilterSizes } from '../../data/products';
import {
  MAX_CATALOG_PRICE_INR,
  MIN_CATALOG_PRICE_INR,
} from '../../hooks/useProductFilters';
import type { CategorySlug, FilterState } from '../../types';
import { formatInr } from '../../utils/currency';

export interface ProductFiltersProps {
  filters: FilterState;
  activeFilterCount: number;
  hideCategoryFilter?: boolean;
  onQueryChange: (query: string) => void;
  onToggleCategory: (slug: CategorySlug) => void;
  onToggleColor: (colorName: string) => void;
  onToggleSize: (size: string) => void;
  onMaxPriceChange: (maxPriceInr: number | null) => void;
  onReset: () => void;
}

const ALL_COLORS = getAllFilterColors();
const ALL_SIZES = getAllFilterSizes();

export function ProductFilters({
  filters,
  activeFilterCount,
  hideCategoryFilter = false,
  onQueryChange,
  onToggleCategory,
  onToggleColor,
  onToggleSize,
  onMaxPriceChange,
  onReset,
}: ProductFiltersProps) {
  const searchId = useId();
  const rangeId = useId();
  const currentMaxPrice = filters.maxPriceInr ?? MAX_CATALOG_PRICE_INR;

  return (
    <section
      aria-label="Product filters"
      className="border border-ink/15 bg-alabaster p-3.5 sm:p-5"
    >
      {/* Top Studio Bar: Search + Category Pills + Reset */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Compact Keyword Search */}
          <div className="flex h-9 w-full min-w-0 items-center gap-2 rounded-full border border-border bg-ivory px-3.5 focus-within:border-ink sm:w-56">
            <Search
              className="h-3.5 w-3.5 shrink-0 text-ink-muted"
              aria-hidden="true"
            />
            <label htmlFor={searchId} className="visually-hidden">
              Search pieces by keyword
            </label>
            <input
              id={searchId}
              type="search"
              value={filters.query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search silk, pearl, tote…"
              className="min-w-0 flex-1 bg-transparent text-xs text-ink placeholder:text-ink-muted/70 focus:outline-none"
            />
          </div>

          {/* Editorial Category Pills */}
          {!hideCategoryFilter ? (
            <div
              role="group"
              aria-label="Categories"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CATEGORIES.map((category) => {
                const active = filters.categories.includes(category.slug);
                return (
                  <button
                    key={category.slug}
                    type="button"
                    data-testid={`filter-category-${category.slug}`}
                    aria-pressed={active}
                    onClick={() => onToggleCategory(category.slug)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                      active
                        ? 'border-ink bg-ink text-ivory'
                        : 'border-border bg-ivory text-ink hover:border-ink/50'
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Active Counter + Reset */}
        <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-2.5 lg:border-t-0 lg:pt-0">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            <SlidersHorizontal className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            <span>Studio Filters</span>
            {activeFilterCount > 0 ? (
              <span className="rounded-full bg-cobalt px-2 py-0.5 text-[10px] font-semibold text-ivory">
                {activeFilterCount}
              </span>
            ) : null}
          </span>

          <button
            type="button"
            data-testid="filter-reset-btn"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-cream/60 px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-cream"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Bottom Studio Strip: Palette · Size · Max Price */}
      <div className="mt-3.5 grid grid-cols-1 gap-3.5 border-t border-border pt-3.5 md:grid-cols-12 md:items-center">
        {/* Palette */}
        <div className="md:col-span-5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Palette
            </span>
            {ALL_COLORS.map((color) => {
              const active = filters.colors.some(
                (c) => c.toLowerCase() === color.name.toLowerCase(),
              );
              return (
                <button
                  key={color.name}
                  type="button"
                  data-testid={`filter-color-${color.name}`}
                  aria-pressed={active}
                  onClick={() => onToggleColor(color.name)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                    active
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-border bg-ivory text-ink hover:border-ink/50'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink/25"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Size */}
        <div className="md:col-span-4">
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Size
            </span>
            {ALL_SIZES.map((size) => {
              const active = filters.sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  data-testid={`filter-size-${size}`}
                  aria-pressed={active}
                  onClick={() => onToggleSize(size)}
                  className={`min-h-7 min-w-8 cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                    active
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-border bg-ivory text-ink hover:border-ink/50'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Max Price Slider */}
        <div className="md:col-span-3">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <label
              htmlFor={rangeId}
              className="font-semibold uppercase tracking-[0.16em] text-ink-muted"
            >
              Price
            </label>
            <span className="tabular-nums font-semibold text-ink">
              {currentMaxPrice >= MAX_CATALOG_PRICE_INR
                ? 'All Prices'
                : `≤ ${formatInr(currentMaxPrice)}`}
            </span>
          </div>
          <input
            id={rangeId}
            data-testid="filter-price-range"
            type="range"
            min={MIN_CATALOG_PRICE_INR}
            max={MAX_CATALOG_PRICE_INR}
            step={500}
            value={currentMaxPrice}
            onChange={(event) => {
              const val = Number.parseInt(event.target.value, 10);
              onMaxPriceChange(val >= MAX_CATALOG_PRICE_INR ? null : val);
            }}
            className="mt-1.5 w-full cursor-pointer accent-cobalt"
          />
        </div>
      </div>
    </section>
  );
}
