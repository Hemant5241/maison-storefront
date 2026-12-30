import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { Product } from '../../types';
import { Button } from '../ui/Button';
import { EDITORIAL_EASE } from '../ui/motionTokens';
import { ProductCard } from './ProductCard';

export interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  onResetFilters?: () => void;
}

export function ProductGrid({
  products,
  columns = 3,
  onResetFilters,
}: ProductGridProps) {
  const shouldReduceMotion = useReducedMotion();

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-border bg-alabaster px-6 py-16 text-center">
        <p className="font-editorial text-2xl font-medium text-ink">
          No matches found for your current selection.
        </p>
        <p className="mt-2 max-w-md text-sm text-ink-muted">
          Try clearing a palette, size, or price ceiling to reveal more objects
          from the atelier collection.
        </p>
        {onResetFilters ? (
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onResetFilters}
            leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
            className="mt-6"
          >
            Reset All Filters
          </Button>
        ) : null}
      </div>
    );
  }

  const gridCols =
    columns === 4
      ? 'grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3';

  return (
    <div className={`grid ${gridCols}`}>
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          layout={!shouldReduceMotion}
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 12,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.28,
            delay: shouldReduceMotion ? 0 : Math.min(index * 0.03, 0.24),
            ease: EDITORIAL_EASE,
          }}
        >
          <ProductCard product={product} priority={index < 3} />
        </motion.div>
      ))}
    </div>
  );
}
