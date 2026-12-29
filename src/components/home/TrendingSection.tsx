import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { ButtonLink } from '../ui/Button';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

export function TrendingSection() {
  const trending = PRODUCTS.filter((product) => product.trending).slice(0, 4);

  return (
    <section
      aria-labelledby="trending-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-18 lg:px-10"
    >
      <RevealOnScroll className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cobalt">
            Most Coveted Now
          </p>
          <h2
            id="trending-heading"
            className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl"
          >
            Trending Collections
          </h2>
        </div>

        <ButtonLink
          to="/shop"
          variant="outline"
          size="sm"
          rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Browse Full Catalog
        </ButtonLink>
      </RevealOnScroll>

      <StaggerGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {trending.map((product) => (
          <StaggerItem key={product.id}>
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
