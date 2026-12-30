import { motion, useReducedMotion } from 'framer-motion';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useWishlist } from '../../context/WishlistContext';
import type { Product } from '../../types';
import { formatInr } from '../../utils/currency';
import { Badge } from '../ui/Badge';
import { EditorialImage } from '../ui/EditorialImage';
import { EDITORIAL_EASE } from '../ui/motionTokens';

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  priority = false,
  className = '',
}: ProductCardProps) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { openQuickView } = useUI();
  const shouldReduceMotion = useReducedMotion();

  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = product.stockStatus === 'out_of_stock';
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];

  const badgeVariant =
    product.stockStatus === 'out_of_stock'
      ? 'error'
      : product.stockStatus === 'low_stock'
        ? 'warning'
        : product.newArrival
          ? 'coral'
          : 'ivory';

  const badgeLabel =
    product.stockStatus === 'out_of_stock'
      ? 'Out of Stock'
      : product.badge ?? (product.newArrival ? 'New Arrival' : undefined);

  return (
    <motion.article
      data-testid="product-card"
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
      className={`group relative flex h-full flex-col border border-border bg-alabaster transition-colors duration-300 hover:border-ink ${className}`.trim()}
    >
      {/* Top animated accent line on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-20 h-[2px] w-full origin-left scale-x-0 bg-cobalt transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      {/* Image frame */}
      <div className="relative overflow-hidden bg-cream">
        <Link
          to={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block"
        >
          <div className="relative">
            <EditorialImage
              src={primaryImage?.src ?? ''}
              alt={primaryImage?.alt ?? product.name}
              category={product.category}
              aspectRatio="3:4"
              loading="eager"
              fetchPriority={priority ? 'high' : undefined}
              imgClassName={
                shouldReduceMotion
                  ? ''
                  : 'transition-transform duration-700 ease-out group-hover:scale-[1.06]'
              }
            />
            {secondaryImage ? (
              <div
                aria-hidden="true"
                className={`pointer-events-none invisible absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:visible group-hover:opacity-100 ${
                  shouldReduceMotion ? 'hidden' : ''
                }`}
              >
                <EditorialImage
                  src={secondaryImage.src}
                  alt=""
                  decorative
                  category={product.category}
                  aspectRatio="3:4"
                />
              </div>
            ) : null}
          </div>
        </Link>

        {/* Top-left editorial badge */}
        {badgeLabel ? (
          <div className="pointer-events-none absolute top-3 left-3 z-10">
            <Badge variant={badgeVariant} size="sm">
              {badgeLabel}
            </Badge>
          </div>
        ) : null}

        {/* Top-right floating actions */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <motion.button
            type="button"
            data-testid="product-card-wishlist-btn"
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            aria-pressed={wishlisted}
            onClick={() => toggleWishlist(product.id)}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.82 }}
            animate={
              shouldReduceMotion
                ? undefined
                : wishlisted
                  ? { scale: [1, 1.22, 1] }
                  : { scale: 1 }
            }
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
              wishlisted
                ? 'border-coral bg-coral text-ink'
                : 'border-border bg-ivory/95 text-ink hover:border-ink hover:bg-ivory'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </motion.button>

          <motion.button
            type="button"
            data-testid="product-card-quickview-btn"
            aria-label={`Quick view ${product.name}`}
            onClick={() => openQuickView(product)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-ivory/95 text-ink transition-colors hover:border-ink hover:bg-ivory focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      {/* Product info & Add CTA */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            <span>{product.subcategory}</span>
            {product.colors.length > 0 ? (
              <div className="flex items-center gap-1" aria-label="Available colors">
                {product.colors.slice(0, 4).map((color) => (
                  <span
                    key={color.name}
                    title={color.name}
                    className="h-2.5 w-2.5 rounded-full border border-ink/25"
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            ) : null}
          </div>

          <h3
            data-testid="product-card-title"
            className="mt-1.5 font-editorial text-xl font-medium leading-snug text-ink"
          >
            <Link
              to={`/product/${product.slug}`}
              className="transition-colors hover:text-cobalt focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
          <div className="flex items-baseline gap-2">
            <span className="tabular-nums text-sm font-semibold text-ink">
              {formatInr(product.priceInr)}
            </span>
            {product.compareAtPriceInr ? (
              <span className="tabular-nums text-xs text-ink-muted line-through">
                {formatInr(product.compareAtPriceInr)}
              </span>
            ) : null}
          </div>

          <motion.button
            type="button"
            data-testid="product-card-add-btn"
            disabled={isOutOfStock}
            onClick={() => addItem(product, { openDrawer: true })}
            whileTap={
              isOutOfStock || shouldReduceMotion ? undefined : { scale: 0.94 }
            }
            aria-label={
              isOutOfStock
                ? `${product.name} is out of stock`
                : `Add ${product.name} to bag`
            }
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${
              isOutOfStock
                ? 'cursor-not-allowed border-border bg-cream text-ink-muted opacity-70'
                : 'cursor-pointer border-ink bg-ink text-ivory hover:border-cobalt hover:bg-cobalt'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isOutOfStock ? 'Out of Stock' : 'Add'}</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
