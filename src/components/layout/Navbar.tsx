import { ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useWishlist } from '../../context/WishlistContext';
import { PRIMARY_NAV_LINKS } from '../../data/navigation';
import { useScrollState } from '../../hooks/useScrollState';
import { MegaMenu } from './MegaMenu';

export function Navbar() {
  const {
    isMegaMenuOpen,
    setMegaMenuOpen,
    isMobileMenuOpen,
    openMobileMenu,
    isSearchOpen,
    openSearch,
    isCartDrawerOpen,
    openCartDrawer,
  } = useUI();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { isScrolled } = useScrollState({ headerThreshold: 24 });
  const shopTriggerRef = useRef<HTMLButtonElement>(null);

  const categoryAndAboutLinks = PRIMARY_NAV_LINKS.filter(
    (link) => !link.isShopTrigger,
  );

  return (
    <header
      data-testid="navbar"
      className={`sticky top-0 z-40 w-full border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        isScrolled
          ? 'border-border bg-alabaster/95 shadow-(--maison-shadow-subtle) backdrop-blur-md'
          : 'border-border bg-ivory/95'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-3 sm:h-[72px] sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            data-testid="mobile-menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="maison-mobile-drawer"
            onClick={openMobileMenu}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link
            to="/"
            onClick={() => setMegaMenuOpen(false)}
            className="shrink-0 font-editorial text-xl font-semibold tracking-[0.16em] text-ink transition-opacity hover:opacity-80 sm:text-2xl"
          >
            MAISON
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7"
        >
          <button
            ref={shopTriggerRef}
            type="button"
            data-testid="nav-shop-trigger"
            aria-expanded={isMegaMenuOpen}
            aria-controls="maison-mega-menu"
            onClick={() => setMegaMenuOpen(!isMegaMenuOpen)}
            className={`inline-flex items-center gap-1 border-b-2 py-1 text-sm font-medium tracking-[0.04em] transition-colors ${
              isMegaMenuOpen
                ? 'border-cobalt text-cobalt'
                : 'border-transparent text-ink hover:text-cobalt'
            }`}
          >
            <span>Shop</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isMegaMenuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {categoryAndAboutLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMegaMenuOpen(false)}
              className={({ isActive }) =>
                `border-b-2 py-1 text-sm font-medium tracking-[0.04em] transition-colors ${
                  isActive
                    ? 'border-cobalt text-cobalt'
                    : 'border-transparent text-ink hover:text-cobalt'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            data-testid="nav-search-btn"
            aria-label="Open search"
            aria-expanded={isSearchOpen}
            aria-controls="maison-search-overlay"
            onClick={openSearch}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-cream hover:text-cobalt"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <Link
            to="/wishlist"
            data-testid="nav-wishlist-link"
            onClick={() => setMegaMenuOpen(false)}
            aria-label={`Wishlist, ${wishlistCount} saved items`}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full px-2 text-ink transition-colors hover:bg-cream hover:text-cobalt sm:px-2.5"
          >
            <Heart className="h-[18px] w-[18px]" aria-hidden="true" />
            <span
              data-testid="wishlist-count"
              className="tabular-nums text-xs font-semibold"
            >
              {wishlistCount}
            </span>
          </Link>

          <button
            type="button"
            data-testid="nav-cart-btn"
            aria-label={`Shopping bag, ${itemCount} items`}
            aria-expanded={isCartDrawerOpen}
            aria-controls="maison-cart-drawer"
            onClick={openCartDrawer}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full px-2 text-ink transition-colors hover:bg-cream hover:text-cobalt sm:px-2.5"
          >
            <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
            <span
              data-testid="cart-count"
              className="tabular-nums text-xs font-semibold"
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      <MegaMenu triggerRef={shopTriggerRef} />
    </header>
  );
}
