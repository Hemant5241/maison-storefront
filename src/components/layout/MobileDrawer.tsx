import { AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Heart,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useWishlist } from '../../context/WishlistContext';
import { MEGA_MENU_CATEGORIES } from '../../data/navigation';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { DrawerTransition, OverlayBackdrop } from '../ui/MotionPrimitives';

const DOT_COLOR_CLASSES = {
  coral: 'bg-coral',
  cobalt: 'bg-cobalt',
  lavender: 'bg-lavender',
  butter: 'bg-butter',
} as const;

export function MobileDrawer() {
  const {
    isMobileMenuOpen,
    closeMobileMenu,
    openSearch,
    openCartDrawer,
  } = useUI();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const drawerRef = useRef<HTMLDivElement>(null);

  useFocusTrap({
    isOpen: isMobileMenuOpen,
    containerRef: drawerRef,
    onClose: closeMobileMenu,
  });

  return (
    <AnimatePresence>
      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <OverlayBackdrop onClick={closeMobileMenu} />

          <DrawerTransition
            side="left"
            className="fixed inset-y-0 left-0 z-10 flex w-full max-w-[340px] flex-col"
          >
            <div
              ref={drawerRef}
              id="maison-mobile-drawer"
              data-testid="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              tabIndex={-1}
              className="flex h-full w-full flex-col border-r border-border bg-alabaster shadow-(--maison-shadow-overlay) outline-none"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <Link
                    to="/"
                    onClick={closeMobileMenu}
                    className="font-editorial text-xl font-semibold tracking-[0.16em] text-ink"
                  >
                    MAISON
                  </Link>
                  <p className="text-[11px] italic text-ink-muted">
                    Luxury, with a little more life.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                <button
                  type="button"
                  onClick={openSearch}
                  className="mb-5 flex w-full items-center justify-between rounded-full border border-border bg-ivory px-4 py-2.5 text-sm text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <span className="flex items-center gap-2.5">
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>Search pieces &amp; collections</span>
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <nav aria-label="Mobile navigation" className="space-y-1">
                  <NavLink
                    to="/shop"
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-border/70 py-3 font-editorial text-xl font-medium transition-colors ${
                        isActive ? 'text-cobalt' : 'text-ink hover:text-cobalt'
                      }`
                    }
                  >
                    <span>Shop All Pieces</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </NavLink>

                  {MEGA_MENU_CATEGORIES.map((category) => (
                    <NavLink
                      key={category.slug}
                      to={category.to}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-border/70 py-3 font-editorial text-xl font-medium transition-colors ${
                          isActive
                            ? 'text-cobalt'
                            : 'text-ink hover:text-cobalt'
                        }`
                      }
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${DOT_COLOR_CLASSES[category.accent]}`}
                          aria-hidden="true"
                        />
                        <span>{category.label}</span>
                      </span>
                      <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        {category.tagline}
                      </span>
                    </NavLink>
                  ))}

                  <NavLink
                    to="/about"
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-border/70 py-3 font-editorial text-xl font-medium transition-colors ${
                        isActive ? 'text-cobalt' : 'text-ink hover:text-cobalt'
                      }`
                    }
                  >
                    <span>About MAISON</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </NavLink>
                </nav>

                <div className="mt-6 space-y-2 border-t border-border pt-5 text-xs text-ink-muted">
                  <p className="font-semibold uppercase tracking-[0.14em] text-ink">
                    Client Care
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <Link
                      to="/about#shipping"
                      onClick={closeMobileMenu}
                      className="hover:text-cobalt"
                    >
                      Shipping
                    </Link>
                    <Link
                      to="/about#returns"
                      onClick={closeMobileMenu}
                      className="hover:text-cobalt"
                    >
                      Returns
                    </Link>
                    <Link
                      to="/about#faq"
                      onClick={closeMobileMenu}
                      className="hover:text-cobalt"
                    >
                      FAQ
                    </Link>
                    <Link
                      to="/about#contact"
                      onClick={closeMobileMenu}
                      className="hover:text-cobalt"
                    >
                      Contact
                    </Link>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-border bg-cream/60 p-4">
                <Link
                  to="/wishlist"
                  onClick={closeMobileMenu}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-alabaster px-3 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">Wishlist ({wishlistCount})</span>
                </Link>
                <button
                  type="button"
                  onClick={openCartDrawer}
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-3 text-xs font-medium text-ivory transition-colors hover:bg-ink/90"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">Bag ({itemCount})</span>
                </button>
              </div>
            </div>
          </DrawerTransition>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
