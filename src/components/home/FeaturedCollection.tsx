import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { ButtonLink } from '../ui/Button';
import { RevealOnScroll } from '../ui/MotionPrimitives';

export function FeaturedCollection() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 3);

  return (
    <section
      aria-labelledby="featured-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Bold Cobalt Editorial Manifesto Panel */}
        <RevealOnScroll className="border border-ink bg-cobalt p-7 text-ivory sm:p-9 lg:col-span-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-butter">
            <span>Curator’s Edit</span>
            <span>03 Pieces</span>
          </div>

          <h2
            id="featured-heading"
            className="mt-5 font-editorial text-4xl leading-[1.02] font-medium text-ivory sm:text-[2.75rem]"
          >
            The Sunlit{' '}
            <span className="italic font-normal text-butter">Collector’s</span>{' '}
            Edit
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-ivory/85">
            Iconic silhouettes chosen by our design directors—combining luminous
            Mulberry silk, sculpted 18k vermeil, and full-grain leather.
          </p>

          <ul className="mt-6 space-y-2 border-t border-ivory/20 pt-5 text-xs text-ivory/85">
            <li>&mdash; Limited seasonal dye lots</li>
            <li>&mdash; Hand-finished in small studio batches</li>
            <li>&mdash; Complimentary archive gift wrapping</li>
          </ul>

          <div className="mt-7">
            <ButtonLink
              to="/shop?sort=featured"
              variant="secondary"
              size="md"
              fullWidth
              className="!border-butter !bg-butter !text-ink hover:brightness-95"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Explore Featured Edit
            </ButtonLink>
          </div>
        </RevealOnScroll>

        {/* Asymmetric 1+2 Editorial Showcase */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
          {featured.map((product, index) => (
            <div
              key={product.id}
              className={
                index === 0
                  ? 'sm:col-span-2 lg:grid lg:grid-cols-12 lg:gap-5'
                  : index === 2
                    ? 'sm:translate-y-4'
                    : ''
              }
            >
              {index === 0 ? (
                <>
                  <div className="lg:col-span-7">
                    <ProductCard product={product} />
                  </div>
                  <div className="mt-4 flex flex-col justify-between border border-border bg-butter-soft/75 p-6 lg:col-span-5 lg:mt-0">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                        Atelier Spotlight
                      </p>
                      <h3 className="mt-3 font-editorial text-3xl leading-tight font-medium text-ink">
                        Architectural Form, Sun-Washed Pigments.
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        Each hero piece is engineered to anchor your wardrobe
                        across seasons—bold enough to stand alone, tactile
                        enough for everyday wear.
                      </p>
                    </div>
                    <p className="mt-6 border-t border-border pt-4 font-editorial text-xl italic text-cobalt">
                      &ldquo;Color as quiet confidence.&rdquo;
                    </p>
                  </div>
                </>
              ) : (
                <ProductCard product={product} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
