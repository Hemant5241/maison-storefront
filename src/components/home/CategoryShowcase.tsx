import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { EditorialImage } from '../ui/EditorialImage';
import { RevealOnScroll, StaggerGroup, StaggerItem } from '../ui/MotionPrimitives';

const ACCENT_STRIPE: Record<'coral' | 'lavender' | 'cobalt' | 'butter', string> = {
  coral: 'bg-coral-soft border-coral/35',
  lavender: 'bg-lavender-soft border-lavender/40',
  cobalt: 'bg-cobalt-soft border-cobalt/30',
  butter: 'bg-butter-soft border-butter/60',
};

export function CategoryShowcase() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-18 lg:px-10"
    >
      <RevealOnScroll className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
            Curated Worlds
          </p>
          <h2
            id="categories-heading"
            className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl"
          >
            Shop by Category
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ink underline decoration-border underline-offset-6 transition-colors hover:text-cobalt hover:decoration-cobalt"
        >
          View All 24 Pieces
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </RevealOnScroll>

      <StaggerGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {CATEGORIES.map((category, index) => (
          <StaggerItem
            key={category.slug}
            className={index % 2 === 1 ? 'lg:translate-y-4' : ''}
          >
            <Link
              to={`/category/${category.slug}`}
              className="group block border border-border bg-alabaster transition-colors hover:border-ink/50 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
            >
              <EditorialImage
                src={category.image}
                alt={category.alt}
                category={category.slug}
                aspectRatio="3:4"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                className={`border-t p-4 transition-colors ${ACCENT_STRIPE[category.accent]}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                    {category.tagline}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-1 font-editorial text-2xl font-medium text-ink">
                  {category.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                  {category.description}
                </p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
