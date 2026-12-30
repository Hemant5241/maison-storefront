import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { PRODUCTS } from '../../data/products';
import type { CategorySlug } from '../../types';
import { ProductCard } from '../product/ProductCard';
import { ButtonLink } from '../ui/Button';
import { RevealOnScroll } from '../ui/MotionPrimitives';
import { EDITORIAL_EASE } from '../ui/motionTokens';

type TrendingTab = 'all' | CategorySlug;

const TABS: Array<{ id: TrendingTab; label: string }> = [
  { id: 'all', label: 'All Trending' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'jewellery', label: 'Jewellery' },
  { id: 'lifestyle', label: 'Lifestyle' },
];

export function TrendingSection() {
  const [activeTab, setActiveTab] = useState<TrendingTab>('all');
  const shouldReduceMotion = useReducedMotion();

  const items =
    activeTab === 'all'
      ? PRODUCTS.filter((product) => product.trending).slice(0, 4)
      : PRODUCTS.filter((product) => product.category === activeTab).slice(0, 4);

  return (
    <section
      aria-labelledby="trending-heading"
      className="mx-auto max-w-[var(--maison-container-max)] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <RevealOnScroll className="flex flex-col justify-between gap-5 border-b border-border pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
            Live Studio Rotation
          </p>
          <h2
            id="trending-heading"
            className="mt-2 font-editorial text-4xl font-medium text-ink sm:text-5xl"
          >
            Trending{' '}
            <span className="italic font-normal text-coral">Collections</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Interactive layoutId sliding pill switcher */}
          <div
            role="tablist"
            aria-label="Filter trending collections by category"
            className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-cream/70 p-1"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected ? 'text-ivory' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="trending-active-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <ButtonLink
            to="/shop"
            variant="outline"
            size="sm"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Full Catalog
          </ButtonLink>
        </div>
      </RevealOnScroll>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : -6 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.24,
            ease: EDITORIAL_EASE,
          }}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
