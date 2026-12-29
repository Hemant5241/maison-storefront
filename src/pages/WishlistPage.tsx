import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Button, ButtonLink } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { useWishlist } from '../context/WishlistContext';
import { getProductById } from '../data/products';
import type { Product } from '../types';
import { formatInr } from '../utils/currency';

export function WishlistPage() {
  const { items, removeFromWishlist, moveToCart, clearWishlist } = useWishlist();

  const savedProducts = items
    .map((entry) => getProductById(entry.productId))
    .filter((product): product is Product => Boolean(product));

  return (
    <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />

      <header className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-coral">
            Saved Curations
          </p>
          <h1 className="mt-1.5 font-editorial text-4xl font-medium text-ink sm:text-5xl">
            Your Wishlist
          </h1>
        </div>

        {savedProducts.length > 0 ? (
          <div className="flex items-center gap-4">
            <span className="tabular-nums text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
              {savedProducts.length}{' '}
              {savedProducts.length === 1 ? 'piece saved' : 'pieces saved'}
            </span>
            <button
              type="button"
              onClick={clearWishlist}
              className="cursor-pointer text-xs font-medium text-ink-muted underline decoration-border underline-offset-4 transition-colors hover:text-error"
            >
              Clear All
            </button>
          </div>
        ) : null}
      </header>

      {savedProducts.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center border border-border bg-alabaster px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-coral-soft text-coral">
            <Heart className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-editorial text-3xl font-medium text-ink">
            Your wishlist is waiting to be curated.
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            Tap the heart icon on any MAISON garment, jewel, or object to save
            it here across sessions.
          </p>
          <ButtonLink
            to="/shop"
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            className="mt-7"
          >
            Explore the Collection
          </ButtonLink>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => {
            const isOutOfStock = product.stockStatus === 'out_of_stock';
            const primaryImage = product.images[0];

            return (
              <li
                key={product.id}
                data-testid="wishlist-item"
                className="flex flex-col border border-border bg-alabaster"
              >
                <div className="relative bg-cream">
                  <Link to={`/product/${product.slug}`} className="block">
                    <EditorialImage
                      src={primaryImage?.src ?? ''}
                      alt={primaryImage?.alt ?? product.name}
                      category={product.category}
                      aspectRatio="3:4"
                    />
                  </Link>
                  {isOutOfStock ? (
                    <div className="absolute top-3 left-3">
                      <Badge variant="error" size="sm">
                        Out of Stock
                      </Badge>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    aria-label={`Remove ${product.name} from wishlist`}
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-ivory/95 text-ink transition-colors hover:border-error hover:text-error"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      {product.subcategory}
                    </p>
                    <h2 className="mt-1 font-editorial text-xl font-medium text-ink">
                      <Link
                        to={`/product/${product.slug}`}
                        className="hover:text-cobalt"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-1.5 tabular-nums text-sm font-semibold text-ink">
                      {formatInr(product.priceInr)}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/70">
                    <Button
                      type="button"
                      data-testid="wishlist-move-to-cart"
                      variant="primary"
                      size="sm"
                      fullWidth
                      disabled={isOutOfStock}
                      onClick={() => moveToCart(product)}
                      leftIcon={
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      }
                    >
                      {isOutOfStock ? 'Out of Stock' : 'Move to Bag'}
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
