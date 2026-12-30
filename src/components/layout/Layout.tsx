import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useUI } from '../../context/UIContext';
import { useBodyScrollLock } from '../../hooks/useFocusTrap';
import { prefersReducedMotion } from '../../hooks/useScrollState';
import { PageTransition } from '../ui/MotionPrimitives';
import { Toast } from '../ui/Toast';
import { QuickViewModal } from '../product/QuickViewModal';
import { AnnouncementBar } from './AnnouncementBar';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { MobileDrawer } from './MobileDrawer';
import { Navbar } from './Navbar';
import { ScrollToTop } from './ScrollToTop';
import { SearchOverlay } from './SearchOverlay';

export interface LayoutProps {
  children: ReactNode;
}

function RouteChangeHandler() {
  const { pathname, hash, key } = useLocation();
  const { closeAllOverlays } = useUI();

  useEffect(() => {
    closeAllOverlays();
  }, [pathname, hash, key, closeAllOverlays]);

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash, key]);

  return null;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const {
    isCartDrawerOpen,
    isMobileMenuOpen,
    isSearchOpen,
    quickViewProduct,
  } = useUI();

  const hasModalOverlay =
    isCartDrawerOpen ||
    isMobileMenuOpen ||
    isSearchOpen ||
    quickViewProduct !== null;

  useBodyScrollLock(hasModalOverlay);

  return (
    <div className="min-h-screen overflow-x-clip bg-ivory text-ink">
      <div aria-hidden="true" className="maison-scroll-progress" />
      <RouteChangeHandler />

      <div
        inert={hasModalOverlay || undefined}
        className="flex min-h-screen flex-col"
      >
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-ink px-4 py-2 text-xs font-medium text-ivory"
        >
          Skip to main content
        </a>

        <AnnouncementBar />
        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <PageTransition key={pathname}>{children}</PageTransition>
        </main>

        <Footer />
      </div>

      <MobileDrawer />
      <SearchOverlay />
      <CartDrawer />
      <QuickViewModal />
      <ScrollToTop />
      <Toast />
    </div>
  );
}
