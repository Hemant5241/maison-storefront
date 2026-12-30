import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { ProductFilters } from '../components/product/ProductFilters';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductSort } from '../components/product/ProductSort';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PRODUCTS } from '../data/products';
import { useProductFilters } from '../hooks/useProductFilters';

export function ShopPage() {
  const [filtersOpen, setFiltersOpen] = useState(true);
  const {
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
  } = useProductFilters();

  return (
    <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Shop All' }]}
      />

      <header className="mt-4 flex flex-col justify-between gap-4 border-b border-border pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            The Complete Archive
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-medium text-ink sm:text-5xl">
            {filters.query.trim()
              ? `Search: “${filters.query.trim()}”`
              : 'All Atelier Pieces'}
          </h1>
        </div>

        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2.5">
          <p
            data-testid="product-count"
            className="tabular-nums text-xs font-medium uppercase tracking-[0.14em] text-ink-muted"
          >
            {filteredProducts.length} of {PRODUCTS.length}{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>

          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-alabaster px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              {filtersOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {filtersOpen ? 'Hide Filters' : 'Filters'}
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <ProductSort value={filters.sort} onChange={setSort} />
          </div>
        </div>
      </header>

      {filtersOpen ? (
        <div className="mt-5">
          <ProductFilters
            filters={filters}
            activeFilterCount={activeFilterCount}
            onQueryChange={setQuery}
            onToggleCategory={toggleCategory}
            onToggleColor={toggleColor}
            onToggleSize={toggleSize}
            onMaxPriceChange={setMaxPrice}
            onReset={resetFilters}
          />
        </div>
      ) : null}

      <div className="mt-7">
        <ProductGrid
          products={filteredProducts}
          columns={4}
          onResetFilters={resetFilters}
        />
      </div>
    </div>
  );
}
