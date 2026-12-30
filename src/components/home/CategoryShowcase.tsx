import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { EditorialImage } from '../ui/EditorialImage';
import { RevealOnScroll } from '../ui/MotionPrimitives';
import { EDITORIAL_EASE } from '../ui/motionTokens';

const ACCENT_STYLES: Record<
  'coral' | 'lavender' | 'cobalt' | 'butter',
  { bar: string; surface: string; num: string }
> = {
  coral: {
    bar: 'bg-coral',
    surface: 'bg-coral-soft/80',
    num: 'text-coral',
  },
  lavender: {
    bar: 'bg-lavender',
    surface: 'bg-lavender-soft/80',
    num: 'text-lavender',
  },
  cobalt: {
    bar: 'bg-cobalt',
    surface: 'bg-cobalt-soft/80',
    num: 'text-cobalt',
  },
  butter: {
    bar: 'bg-butter',
    surface: 'bg-butter-soft/85',
    num: 'text-warning',
  },
};

export function CategoryShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <RevealOnScroll className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Curated Worlds
          </p>
          <h2
            id="categories-heading"
            className="mt-2 font-editorial text-4xl font-medium text-ink sm:text-5xl"
          >
            Four Chapters of{' '}
            <span className="italic font-normal text-cobalt">MAISON</span>
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 rounded-full border border-ink px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          Archive (24)
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </RevealOnScroll>

      {/* Asymmetric Magazine Bento Runway */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
        {CATEGORIES.map((category, index) => {
          const style = ACCENT_STYLES[category.accent];
          // 01: col-span-5, 02: col-span-7, 03: col-span-7, 04: col-span-5
          const colSpan =
            index === 0 || index === 3 ? 'md:col-span-5' : 'md:col-span-7';
          const verticalOffset =
            index === 1 ? 'md:mt-10' : index === 2 ? 'md:-mt-6' : '';
          const aspect = index === 1 || index === 2 ? '4:3' : '3:4';

          return (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: EDITORIAL_EASE,
              }}
              className={`${colSpan} ${verticalOffset}`.trim()}
            >
              <Link
                to={`/category/${category.slug}`}
                className="group relative block overflow-hidden border border-border bg-alabaster transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
              >
                <div className="relative overflow-hidden">
                  <EditorialImage
                    src={category.image}
                    alt={category.alt}
                    category={category.slug}
                    aspectRatio={aspect}
                    imgClassName={
                      shouldReduceMotion
                        ? ''
                        : 'transition-transform duration-700 ease-out group-hover:scale-[1.05]'
                    }
                  />

                  {/* Oversized editorial index watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-4 font-editorial text-5xl font-semibold italic leading-none text-ivory/90 drop-shadow-sm sm:text-6xl"
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className={`relative border-t border-border p-5 sm:p-6 ${style.surface}`}>
                  {/* Sweeping hover accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${style.bar}`}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {category.tagline}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 bg-alabaster text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
