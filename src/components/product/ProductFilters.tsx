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
    <aside
      aria-label="Product filters"
      className="border border-border bg-alabaster p-5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-ink" aria-hidden="true" />
          <h2 className="font-editorial text-xl font-medium text-ink">
            Refine Edit
          </h2>
          {activeFilterCount > 0 ? (
            <span className="rounded-full bg-cobalt px-2 py-0.5 text-[11px] font-medium text-ivory">
              {activeFilterCount}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          data-testid="filter-reset-btn"
          onClick={onReset}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-ink-muted underline decoration-border underline-offset-4 transition-colors hover:text-ink"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Inline Search */}
      <div className="mt-5">
        <label
          htmlFor={searchId}
          className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted"
        >
          Keyword
        </label>
        <div className="mt-2 flex items-center gap-2 border border-border bg-ivory px-3 py-2 focus-within:border-ink">
          <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          <input
            id={searchId}
            type="search"
            value={filters.query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Silk, pearl, tote…"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none"
          />
        </div>
      </div>

      {/* Categories */}
      {!hideCategoryFilter ? (
        <fieldset className="mt-6 border-t border-border pt-5">
          <legend className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            Category
          </legend>
          <div className="mt-3 space-y-2">
            {CATEGORIES.map((category) => {
              const checked = filters.categories.includes(category.slug);
              return (
                <label
                  key={category.slug}
                  className="flex cursor-pointer items-center justify-between gap-2 text-sm text-ink"
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      data-testid={`filter-category-${category.slug}`}
                      checked={checked}
                      onChange={() => onToggleCategory(category.slug)}
                      className="h-4 w-4 accent-ink"
                    />
                    <span className={checked ? 'font-medium' : ''}>
                      {category.name}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {/* Colors */}
      <fieldset className="mt-6 border-t border-border pt-5">
        <legend className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          Palette
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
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
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
                  active
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-border bg-ivory text-ink hover:border-ink/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border border-ink/25"
                  style={{ backgroundColor: color.hex }}
                />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Sizes */}
      <fieldset className="mt-6 border-t border-border pt-5">
        <legend className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          Size
        </legend>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ALL_SIZES.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                data-testid={`filter-size-${size}`}
                aria-pressed={active}
                onClick={() => onToggleSize(size)}
                className={`min-h-8 min-w-9 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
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
      </fieldset>

      {/* Price Ceiling */}
      <div className="mt-6 border-t border-border pt-5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={rangeId}
            className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted"
          >
            Max Price
          </label>
          <span className="tabular-nums text-xs font-semibold text-ink">
            {currentMaxPrice >= MAX_CATALOG_PRICE_INR
              ? 'All Prices'
              : `Up to ${formatInr(currentMaxPrice)}`}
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
          className="mt-3 w-full cursor-pointer accent-cobalt"
        />

        <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums text-ink-muted">
          <span>{formatInr(MIN_CATALOG_PRICE_INR)}</span>
          <span>{formatInr(MAX_CATALOG_PRICE_INR)}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {[5000, 10000, 20000].map((preset) => {
            const active = filters.maxPriceInr === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => onMaxPriceChange(active ? null : preset)}
                className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] tabular-nums transition-colors ${
                  active
                    ? 'border-cobalt bg-cobalt text-ivory'
                    : 'border-border bg-ivory text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                &le; {formatInr(preset)}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
