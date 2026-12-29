import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ButtonLink } from '../components/ui/Button';
import { EditorialImage } from '../components/ui/EditorialImage';
import { useCart } from '../context/CartContext';
import { formatInr } from '../utils/currency';

const FREE_SHIPPING_THRESHOLD_INR = 5000;

export function CartPage() {
  const {
    items,
    itemCount,
    subtotalInr,
    calculateShippingInr,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const estimatedShippingInr = calculateShippingInr(subtotalInr, 'standard');
  const totalInr = subtotalInr + estimatedShippingInr;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_INR - subtotalInr,
  );

  return (
    <div className="mx-auto max-w-[var(--maison-container-max)] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <Breadcrumb
        items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag' }]}
      />

      <header className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cobalt">
            Your Atelier Selection
          </p>
          <h1 className="mt-1.5 font-editorial text-4xl font-medium text-ink sm:text-5xl">
            Shopping Bag
          </h1>
        </div>

        {items.length > 0 ? (
          <div className="flex items-center gap-4">
            <span className="tabular-nums text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </span>
            <button
              type="button"
              onClick={clearCart}
              className="cursor-pointer text-xs font-medium text-ink-muted underline decoration-border underline-offset-4 transition-colors hover:text-error"
            >
              Clear Bag
            </button>
          </div>
        ) : null}
      </header>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center border border-border bg-alabaster px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-ink">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-editorial text-3xl font-medium text-ink">
            Your shopping bag is currently empty.
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            Discover small-batch silk tailoring, 18k brushed vermeil, leather
            goods, and hand-thrown stoneware.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink
              to="/shop"
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Shop Collection
            </ButtonLink>
            <ButtonLink to="/wishlist" variant="secondary" size="md">
              View Wishlist
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bag Line Items */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-border border border-border bg-alabaster">
              {items.map((item) => (
                <li
                  key={item.key}
                  data-testid="cart-item"
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-24 shrink-0 sm:w-28"
                  >
                    <EditorialImage
                      src={item.image.src}
                      alt={item.image.alt}
                      category={item.category}
                      aspectRatio="3:4"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-editorial text-2xl font-medium text-ink transition-colors hover:text-cobalt"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-ink-muted">
                          Color: {item.selectedColor.name} &middot; Size:{' '}
                          {item.selectedSize}
                        </p>
                        <p className="mt-1 tabular-nums text-xs text-ink-muted">
                          Unit price: {formatInr(item.priceInr)}
                        </p>
                      </div>

                      <button
                        type="button"
                        data-testid="cart-remove-btn"
                        aria-label={`Remove ${item.name} from bag`}
                        onClick={() => removeItem(item.key)}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream hover:text-error"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="inline-flex items-center rounded-full border border-border bg-ivory">
                        <button
                          type="button"
                          data-testid="cart-qty-dec"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-cream"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums min-w-8 text-center text-xs font-semibold text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          data-testid="cart-qty-inc"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-cream"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="tabular-nums text-base font-semibold text-ink">
                        {formatInr(item.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <aside
            aria-label="Order summary"
            className="h-fit border border-border bg-alabaster p-6 lg:col-span-4 lg:sticky lg:top-24"
          >
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Order Summary
            </h2>

            {remainingForFreeShipping > 0 ? (
              <div className="mt-4 border border-cobalt/25 bg-cobalt-soft px-3.5 py-2.5 text-xs text-ink">
                Add{' '}
                <span className="tabular-nums font-semibold">
                  {formatInr(remainingForFreeShipping)}
                </span>{' '}
                more to unlock complimentary standard shipping across India.
              </div>
            ) : (
              <div className="mt-4 border border-success/25 bg-ivory px-3.5 py-2.5 text-xs font-medium text-success">
                Your order qualifies for complimentary standard delivery.
              </div>
            )}

            <dl className="mt-5 space-y-3 border-t border-border pt-4 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-ink-muted">Subtotal</dt>
                <dd
                  data-testid="cart-subtotal"
                  className="tabular-nums font-medium text-ink"
                >
                  {formatInr(subtotalInr)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-ink-muted">Estimated Standard Shipping</dt>
                <dd
                  data-testid="cart-shipping"
                  className="tabular-nums font-medium text-ink"
                >
                  {estimatedShippingInr === 0
                    ? 'Complimentary (₹0)'
                    : formatInr(estimatedShippingInr)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 text-base">
                <dt className="font-medium text-ink">Estimated Total</dt>
                <dd
                  data-testid="cart-total"
                  className="tabular-nums font-semibold text-ink"
                >
                  {formatInr(totalInr)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2.5">
              <ButtonLink
                to="/checkout"
                variant="primary"
                size="lg"
                fullWidth
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Proceed to Checkout
              </ButtonLink>
              <ButtonLink
                to="/shop"
                variant="secondary"
                size="md"
                fullWidth
              >
                Continue Shopping
              </ButtonLink>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
