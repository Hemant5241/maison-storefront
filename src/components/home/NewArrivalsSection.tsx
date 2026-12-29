import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { ButtonLink } from '../ui/Button';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((product) => product.newArrival).slice(0, 4);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="border-y border-border bg-cream/55"
    >
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-18 lg:px-10">
        <RevealOnScroll className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-coral">
              Fresh from the Atelier
            </p>
            <h2
              id="new-arrivals-heading"
              className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl"
            >
              New Arrivals
            </h2>
          </div>

          <ButtonLink
            to="/shop?sort=newest"
            variant="secondary"
            size="sm"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Shop New In
          </ButtonLink>
        </RevealOnScroll>

        <StaggerGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
