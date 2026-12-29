import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { ProductFilters } from '../components/product/ProductFilters';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductSort } from '../components/product/ProductSort';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { PRODUCTS } from '../data/products';
import { useProductFilters } from '../hooks/useProductFilters';

export function ShopPage() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(true);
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
    <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Shop All' }]}
      />

      <header className="mt-5 flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
            The Complete Archive
          </p>
          <h1 className="mt-1.5 font-editorial text-4xl font-medium text-ink sm:text-5xl">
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
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-alabaster px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink md:hidden"
            >
              {mobileFiltersOpen ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <ProductSort value={filters.sort} onChange={setSort} />
          </div>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } md:col-span-4 md:block lg:col-span-3`}
        >
          <div className="md:sticky md:top-24">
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
        </div>

        <div className="md:col-span-8 lg:col-span-9">
          <ProductGrid
            products={filteredProducts}
            columns={3}
            onResetFilters={resetFilters}
          />
        </div>
      </div>
    </div>
  );
}
