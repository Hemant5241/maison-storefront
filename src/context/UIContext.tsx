import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product, ToastState, ToastTone } from '../types';

interface UIContextValue {
  isCartDrawerOpen: boolean;
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isMegaMenuOpen: boolean;
  quickViewProduct: Product | null;
  toast: ToastState | null;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  setMegaMenuOpen: (open: boolean) => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  showToast: (message: string, tone?: ToastTone) => void;
  dismissToast: () => void;
  closeAllOverlays: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const closeAllOverlays = useCallback(() => {
    setIsCartDrawerOpen(false);
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setIsMegaMenuOpen(false);
    setQuickViewProduct(null);
  }, []);

  const openCartDrawer = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setIsMegaMenuOpen(false);
    setQuickViewProduct(null);
    setIsCartDrawerOpen(true);
  }, []);

  const closeCartDrawer = useCallback(() => {
    setIsCartDrawerOpen(false);
  }, []);

  const openMobileMenu = useCallback(() => {
    setIsCartDrawerOpen(false);
    setIsSearchOpen(false);
    setIsMegaMenuOpen(false);
    setQuickViewProduct(null);
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const openSearch = useCallback(() => {
    setIsCartDrawerOpen(false);
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
    setQuickViewProduct(null);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const setMegaMenuOpen = useCallback((open: boolean) => {
    if (open) {
      setIsCartDrawerOpen(false);
      setIsMobileMenuOpen(false);
      setIsSearchOpen(false);
      setQuickViewProduct(null);
    }
    setIsMegaMenuOpen(open);
  }, []);

  const openQuickView = useCallback((product: Product) => {
    setIsCartDrawerOpen(false);
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setIsMegaMenuOpen(false);
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastTone = 'neutral') => {
      setToast({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        message,
        tone,
      });
    },
    [],
  );

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const value = useMemo<UIContextValue>(
    () => ({
      isCartDrawerOpen,
      isMobileMenuOpen,
      isSearchOpen,
      isMegaMenuOpen,
      quickViewProduct,
      toast,
      openCartDrawer,
      closeCartDrawer,
      openMobileMenu,
      closeMobileMenu,
      openSearch,
      closeSearch,
      setMegaMenuOpen,
      openQuickView,
      closeQuickView,
      showToast,
      dismissToast,
      closeAllOverlays,
    }),
    [
      isCartDrawerOpen,
      isMobileMenuOpen,
      isSearchOpen,
      isMegaMenuOpen,
      quickViewProduct,
      toast,
      openCartDrawer,
      closeCartDrawer,
      openMobileMenu,
      closeMobileMenu,
      openSearch,
      closeSearch,
      setMegaMenuOpen,
      openQuickView,
      closeQuickView,
      showToast,
      dismissToast,
      closeAllOverlays,
    ],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
}
