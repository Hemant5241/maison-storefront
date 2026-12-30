import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { ButtonLink } from '../ui/Button';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

const STAGGER_OFFSETS = [
  'lg:mt-0',
  'lg:mt-10',
  'lg:-mt-2',
  'lg:mt-12',
] as const;

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((product) => product.newArrival).slice(0, 4);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="border-y border-border bg-cream/65"
    >
      <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <RevealOnScroll className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">
              Fresh from the Atelier
            </p>
            <h2
              id="new-arrivals-heading"
              className="mt-2 font-editorial text-4xl leading-none font-medium text-ink sm:text-5xl"
            >
              New{' '}
              <span className="italic font-normal">Arrivals</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-5 lg:justify-end">
            <p className="max-w-xs text-xs leading-relaxed text-ink-muted">
              Limited seasonal colourways released directly from our Mumbai and
              New Delhi worktables.
            </p>
            <ButtonLink
              to="/shop?sort=newest"
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Shop New In
            </ButtonLink>
          </div>
        </RevealOnScroll>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {newArrivals.map((product, index) => (
            <StaggerItem
              key={product.id}
              className={STAGGER_OFFSETS[index % STAGGER_OFFSETS.length]}
            >
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
