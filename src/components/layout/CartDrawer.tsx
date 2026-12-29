import { AnimatePresence } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { formatInr } from '../../utils/currency';
import { ButtonLink } from '../ui/Button';
import { EditorialImage } from '../ui/EditorialImage';
import { DrawerTransition, OverlayBackdrop } from '../ui/MotionPrimitives';

export function CartDrawer() {
  const { isCartDrawerOpen, closeCartDrawer } = useUI();
  const { items, itemCount, subtotalInr, updateQuantity, removeItem } =
    useCart();
  const drawerRef = useRef<HTMLDivElement>(null);

  useFocusTrap({
    isOpen: isCartDrawerOpen,
    containerRef: drawerRef,
    onClose: closeCartDrawer,
  });

  return (
    <AnimatePresence>
      {isCartDrawerOpen ? (
        <div className="fixed inset-0 z-50">
          <OverlayBackdrop onClick={closeCartDrawer} />

          <DrawerTransition
            side="right"
            className="fixed inset-y-0 right-0 z-10 flex w-full max-w-md flex-col"
          >
            <div
              ref={drawerRef}
              id="maison-cart-drawer"
              data-testid="cart-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Shopping bag"
              tabIndex={-1}
              className="flex h-full w-full flex-col border-l border-border bg-alabaster shadow-(--maison-shadow-overlay) outline-none"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-4 w-4 text-ink" aria-hidden="true" />
                  <h2 className="font-editorial text-2xl font-medium text-ink">
                    Your Bag
                  </h2>
                  <span className="tabular-nums text-xs font-medium text-ink-muted">
                    ({itemCount})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeCartDrawer}
                  aria-label="Close shopping bag"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {items.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-ink">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-medium text-ink">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                    Explore our latest silk tailoring, sculptural jewellery, and
                    atelier objects. Complimentary delivery on orders ₹5,000 and
                    above.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <ButtonLink
                      to="/shop"
                      variant="primary"
                      size="md"
                      onClick={closeCartDrawer}
                    >
                      Explore Collection
                    </ButtonLink>
                    <ButtonLink
                      to="/wishlist"
                      variant="secondary"
                      size="md"
                      onClick={closeCartDrawer}
                    >
                      View Wishlist
                    </ButtonLink>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="flex-1 divide-y divide-border overflow-y-auto px-5 py-2 sm:px-6">
                    {items.map((item) => (
                      <li
                        key={item.key}
                        data-testid="cart-item"
                        className="flex gap-4 py-4"
                      >
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeCartDrawer}
                          className="w-20 shrink-0"
                        >
                          <EditorialImage
                            src={item.image.src}
                            alt={item.image.alt}
                            category={item.category}
                            aspectRatio="4:5"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                to={`/product/${item.slug}`}
                                onClick={closeCartDrawer}
                                className="block truncate font-editorial text-lg font-medium text-ink hover:text-cobalt"
                              >
                                {item.name}
                              </Link>
                              <p className="mt-0.5 text-xs text-ink-muted">
                                {item.selectedColor.name} &middot;{' '}
                                {item.selectedSize}
                              </p>
                            </div>
                            <button
                              type="button"
                              data-testid="cart-remove-btn"
                              aria-label={`Remove ${item.name} from bag`}
                              onClick={() => removeItem(item.key)}
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream hover:text-error"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-full border border-border bg-ivory">
                              <button
                                type="button"
                                data-testid="cart-qty-dec"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity - 1)
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full text-ink hover:bg-cream"
                              >
                                <Minus className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <span className="tabular-nums min-w-6 text-center text-xs font-medium text-ink">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                data-testid="cart-qty-inc"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity + 1)
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full text-ink hover:bg-cream"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="tabular-nums text-sm font-medium text-ink">
                              {formatInr(item.priceInr * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-border bg-ivory px-5 py-5 sm:px-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-muted">Subtotal</span>
                      <span
                        data-testid="cart-subtotal"
                        className="tabular-nums font-medium text-ink"
                      >
                        {formatInr(subtotalInr)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">
                      Shipping &amp; atelier pickup calculated at checkout.
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <ButtonLink
                        to="/cart"
                        variant="secondary"
                        size="md"
                        fullWidth
                        onClick={closeCartDrawer}
                      >
                        View Bag
                      </ButtonLink>
                      <ButtonLink
                        to="/checkout"
                        variant="primary"
                        size="md"
                        fullWidth
                        rightIcon={
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        }
                        onClick={closeCartDrawer}
                      >
                        Checkout
                      </ButtonLink>
                    </div>
                  </div>
                </>
              )}
            </div>
          </DrawerTransition>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
