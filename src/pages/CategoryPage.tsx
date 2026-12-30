import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProductFilters } from '../components/product/ProductFilters';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductSort } from '../components/product/ProductSort';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ButtonLink } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { getCategoryBySlug } from '../data/categories';
import { useProductFilters } from '../hooks/useProductFilters';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug);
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
  } = useProductFilters({ fixedCategory: category?.slug });

  if (!category) {
    return (
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-16 text-center sm:px-6 lg:px-10">
        <Badge variant="coral" size="sm">
          Collection Not Found
        </Badge>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-ink">
          We could not find that collection.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted">
          Explore our complete MAISON catalog or return to the storefront to
          discover Accessories, Clothing, Jewellery, and Lifestyle.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/shop" variant="primary" size="md">
            Browse All Pieces
          </ButtonLink>
          <ButtonLink to="/" variant="secondary" size="md">
            Return Home
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-6 sm:px-6 sm:py-10 lg:px-10">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: category.name },
        ]}
      />

      {/* Editorial Category Banner */}
      <section className="mt-4 grid grid-cols-1 items-center gap-5 border border-border bg-alabaster p-5 sm:p-7 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Badge variant={category.accent} size="sm">
            {category.tagline}
          </Badge>
          <h1 className="mt-2.5 font-editorial text-4xl font-medium text-ink sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {category.description}
          </p>
        </div>
        <div className="lg:col-span-4">
          <div className="mx-auto max-w-[220px] border border-border bg-cream p-1.5 lg:ml-auto lg:mr-0">
            <EditorialImage
              src={category.image}
              alt={category.alt}
              category={category.slug}
              aspectRatio="4:3"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <div className="mt-6 flex min-w-0 flex-wrap items-center justify-between gap-2.5 border-b border-border pb-4">
        <p
          data-testid="product-count"
          className="tabular-nums text-xs font-medium uppercase tracking-[0.14em] text-ink-muted"
        >
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'piece' : 'pieces'} in{' '}
          {category.name}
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

      {filtersOpen ? (
        <div className="mt-5">
          <ProductFilters
            filters={filters}
            activeFilterCount={activeFilterCount}
            hideCategoryFilter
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
