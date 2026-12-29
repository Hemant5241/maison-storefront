import { getRelatedProducts } from '../../data/products';
import type { Product } from '../../types';
import { ProductCard } from './ProductCard';

export interface RelatedProductsProps {
  product: Product;
}

export function RelatedProducts({ product }: RelatedProductsProps) {
  const related = getRelatedProducts(product, 4);

  if (related.length === 0) {
    return null;
  }

  return (
    <section
      data-testid="related-products"
      aria-labelledby="related-products-heading"
      className="mt-16 border-t border-border pt-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
            Continue Exploring
          </p>
          <h2
            id="related-products-heading"
            className="mt-1.5 font-editorial text-3xl font-medium text-ink"
          >
            Pairs Effortlessly With
          </h2>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
