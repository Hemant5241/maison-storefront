import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Product, WishlistItem } from '../types';
import { useCart } from './CartContext';
import { useUI } from './UIContext';

interface WishlistContextValue {
  items: WishlistItem[];
  count: number;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  moveToCart: (product: Product) => void;
  clearWishlist: () => void;
}

const WISHLIST_STORAGE_KEY = 'maison_wishlist_v1';
const INITIAL_WISHLIST: WishlistItem[] = [];

const WishlistContext = createContext<WishlistContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidWishlistItem(value: unknown): value is WishlistItem {
  return (
    isRecord(value) &&
    typeof value.productId === 'string' &&
    value.productId.length > 0 &&
    typeof value.addedAt === 'string'
  );
}

function isValidWishlistItems(value: unknown): value is WishlistItem[] {
  return Array.isArray(value) && value.every(isValidWishlistItem);
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { addItem } = useCart();
  const { showToast } = useUI();
  const [items, setItems] = useLocalStorage<WishlistItem[]>(
    WISHLIST_STORAGE_KEY,
    INITIAL_WISHLIST,
    isValidWishlistItems,
  );

  const count = items.length;

  const isWishlisted = useCallback(
    (productId: string) => items.some((item) => item.productId === productId),
    [items],
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const exists = items.some((item) => item.productId === productId);
      if (exists) {
        setItems((prev) => prev.filter((item) => item.productId !== productId));
        showToast('Removed from your wishlist.', 'neutral');
      } else {
        const addedAt = new Date().toISOString();
        setItems((prev) => {
          if (prev.some((item) => item.productId === productId)) {
            return prev;
          }
          return [...prev, { productId, addedAt }];
        });
        showToast('Saved to your wishlist.', 'success');
      }
    },
    [items, setItems, showToast],
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      showToast('Removed from your wishlist.', 'neutral');
    },
    [setItems, showToast],
  );

  const moveToCart = useCallback(
    (product: Product) => {
      if (product.stockStatus === 'out_of_stock') {
        showToast(`${product.name} is currently out of stock.`, 'warning');
        return;
      }
      addItem(product, { openDrawer: true });
      setItems((prev) => prev.filter((item) => item.productId !== product.id));
    },
    [addItem, setItems, showToast],
  );

  const clearWishlist = useCallback(() => {
    setItems([]);
  }, [setItems]);

  const value = useMemo<WishlistContextValue>(
    () => ({
      items,
      count,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      moveToCart,
      clearWishlist,
    }),
    [
      items,
      count,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      moveToCart,
      clearWishlist,
    ],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
