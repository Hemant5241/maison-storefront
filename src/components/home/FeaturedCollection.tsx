import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { RevealOnScroll } from '../ui/MotionPrimitives';

export function FeaturedCollection() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 3);

  return (
    <section
      aria-labelledby="featured-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-18 lg:px-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Asymmetric Sticky Editorial Feature Card */}
        <RevealOnScroll className="border border-border bg-cobalt-soft p-6 sm:p-8 lg:col-span-4 lg:sticky lg:top-28">
          <Badge variant="cobalt" size="sm">
            Curator’s Edit
          </Badge>
          <h2
            id="featured-heading"
            className="mt-4 font-editorial text-3xl leading-tight font-medium text-ink sm:text-4xl"
          >
            The Sunlit Collector’s Collection
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Iconic silhouettes chosen by our design directors—combining luminous
            Mulberry silk, sculpted 18k vermeil, and full-grain leather that
            elevate everyday dressing.
          </p>
          <ul className="mt-5 space-y-2 border-t border-cobalt/20 pt-4 text-xs text-ink-muted">
            <li>&bull; Limited seasonal colourways</li>
            <li>&bull; Hand-finished in small studio batches</li>
            <li>&bull; Complimentary express gift presentation</li>
          </ul>
          <div className="mt-6">
            <ButtonLink
              to="/shop?sort=featured"
              variant="cobalt"
              size="md"
              fullWidth
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Explore Featured Edit
            </ButtonLink>
          </div>
        </RevealOnScroll>

        {/* 3-card refined grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
