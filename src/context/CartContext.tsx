import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type {
  AddToCartOptions,
  CartItem,
  CategorySlug,
  CheckoutFormValues,
  DeliveryOption,
  Order,
  Product,
} from '../types';
import { calculateShippingInr } from '../utils/currency';
import { useUI } from './UIContext';

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalInr: number;
  lastOrder: Order | null;
  calculateShippingInr: (
    subtotal: number,
    deliveryOption: DeliveryOption,
  ) => number;
  addItem: (product: Product, options?: AddToCartOptions) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  placeDemoOrder: (form: CheckoutFormValues) => Order;
}

const CART_STORAGE_KEY = 'maison_cart_v1';
const LAST_ORDER_STORAGE_KEY = 'maison_last_order_v1';
const INITIAL_CART: CartItem[] = [];

const CartContext = createContext<CartContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidCategorySlug(value: unknown): value is CategorySlug {
  return (
    value === 'accessories' ||
    value === 'clothing' ||
    value === 'jewellery' ||
    value === 'lifestyle'
  );
}

function isValidCartItem(value: unknown): value is CartItem {
  if (!isRecord(value)) {
    return false;
  }
  const aspectRatio = isRecord(value.image) ? value.image.aspectRatio : undefined;
  const validAspectRatio =
    aspectRatio === undefined ||
    aspectRatio === '3:4' ||
    aspectRatio === '4:5' ||
    aspectRatio === '1:1';

  return (
    typeof value.key === 'string' &&
    value.key.length > 0 &&
    typeof value.productId === 'string' &&
    value.productId.length > 0 &&
    typeof value.slug === 'string' &&
    value.slug.length > 0 &&
    typeof value.name === 'string' &&
    value.name.length > 0 &&
    typeof value.priceInr === 'number' &&
    Number.isFinite(value.priceInr) &&
    value.priceInr >= 0 &&
    isRecord(value.image) &&
    typeof value.image.src === 'string' &&
    typeof value.image.alt === 'string' &&
    validAspectRatio &&
    isValidCategorySlug(value.category) &&
    isRecord(value.selectedColor) &&
    typeof value.selectedColor.name === 'string' &&
    typeof value.selectedColor.hex === 'string' &&
    typeof value.selectedSize === 'string' &&
    typeof value.quantity === 'number' &&
    Number.isFinite(value.quantity) &&
    value.quantity >= 1
  );
}

function isValidCartItems(value: unknown): value is CartItem[] {
  return Array.isArray(value) && value.every(isValidCartItem);
}

function isValidLastOrder(value: unknown): value is Order | null {
  if (value === null) {
    return true;
  }
  if (!isRecord(value)) {
    return false;
  }
  return (
    typeof value.orderId === 'string' &&
    value.orderId.length > 0 &&
    typeof value.createdAt === 'string' &&
    isRecord(value.customer) &&
    typeof value.customer.fullName === 'string' &&
    typeof value.customer.email === 'string' &&
    typeof value.customer.phone === 'string' &&
    isRecord(value.shippingAddress) &&
    typeof value.shippingAddress.addressLine1 === 'string' &&
    (value.shippingAddress.addressLine2 === undefined ||
      typeof value.shippingAddress.addressLine2 === 'string') &&
    typeof value.shippingAddress.city === 'string' &&
    typeof value.shippingAddress.state === 'string' &&
    typeof value.shippingAddress.postalCode === 'string' &&
    typeof value.shippingAddress.country === 'string' &&
    (value.deliveryOption === 'standard' ||
      value.deliveryOption === 'express' ||
      value.deliveryOption === 'atelier_pickup') &&
    (value.notes === undefined || typeof value.notes === 'string') &&
    isValidCartItems(value.items) &&
    typeof value.subtotalInr === 'number' &&
    Number.isFinite(value.subtotalInr) &&
    value.subtotalInr >= 0 &&
    typeof value.shippingInr === 'number' &&
    Number.isFinite(value.shippingInr) &&
    value.shippingInr >= 0 &&
    typeof value.totalInr === 'number' &&
    Number.isFinite(value.totalInr) &&
    value.totalInr >= 0 &&
    value.isDemoOrder === true
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { openCartDrawer, showToast } = useUI();
  const [items, setItems] = useLocalStorage<CartItem[]>(
    CART_STORAGE_KEY,
    INITIAL_CART,
    isValidCartItems,
  );
  const [lastOrder, setLastOrder] = useLocalStorage<Order | null>(
    LAST_ORDER_STORAGE_KEY,
    null,
    isValidLastOrder,
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [items],
  );

  const addItem = useCallback(
    (product: Product, options?: AddToCartOptions) => {
      if (product.stockStatus === 'out_of_stock') {
        showToast(`${product.name} is currently out of stock.`, 'warning');
        return;
      }

      const selectedColor = options?.color ??
        product.colors[0] ?? {
          name: 'Atelier Ivory',
          hex: '#FAF7F2',
        };
      const selectedSize = options?.size ?? product.sizes[0] ?? 'One Size';
      const rawQuantity = options?.quantity;
      const normalizedQuantity =
        typeof rawQuantity === 'number' && Number.isFinite(rawQuantity)
          ? rawQuantity
          : 1;
      const quantityToAdd = Math.max(
        1,
        Math.min(10, Math.round(normalizedQuantity)),
      );
      const key = `${product.id}__${selectedColor.name}__${selectedSize}`;
      const primaryImage = product.images[0] ?? {
        src: '/images/fallback-editorial.svg',
        alt: product.name,
      };

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex === -1) {
          return [
            ...prev,
            {
              key,
              productId: product.id,
              slug: product.slug,
              name: product.name,
              priceInr: product.priceInr,
              image: primaryImage,
              category: product.category,
              selectedColor,
              selectedSize,
              quantity: quantityToAdd,
            },
          ];
        }
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(10, item.quantity + quantityToAdd) }
            : item,
        );
      });

      showToast(`Added ${product.name} to your bag.`, 'success');
      if (options?.openDrawer !== false) {
        openCartDrawer();
      }
    },
    [openCartDrawer, setItems, showToast],
  );

  const updateQuantity = useCallback(
    (key: string, quantity: number) => {
      if (!Number.isFinite(quantity)) {
        return;
      }
      if (quantity <= 0) {
        setItems((prev) => prev.filter((item) => item.key !== key));
        return;
      }
      const clamped = Math.max(1, Math.min(10, Math.round(quantity)));
      setItems((prev) =>
        prev.map((item) =>
          item.key === key ? { ...item, quantity: clamped } : item,
        ),
      );
    },
    [setItems],
  );

  const removeItem = useCallback(
    (key: string) => {
      setItems((prev) => prev.filter((item) => item.key !== key));
      showToast('Item removed from your bag.', 'neutral');
    },
    [setItems, showToast],
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, [setItems]);

  const placeDemoOrder = useCallback(
    (form: CheckoutFormValues): Order => {
      const currentSubtotal = items.reduce(
        (sum, item) => sum + item.priceInr * item.quantity,
        0,
      );
      const shippingInr = calculateShippingInr(
        currentSubtotal,
        form.deliveryOption,
      );
      const order: Order = {
        orderId: `MSN-${Date.now().toString(36).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        customer: {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        shippingAddress: {
          addressLine1: form.addressLine1.trim(),
          addressLine2: form.addressLine2.trim() || undefined,
          city: form.city.trim(),
          state: form.state.trim(),
          postalCode: form.postalCode.trim(),
          country: form.country.trim(),
        },
        deliveryOption: form.deliveryOption,
        notes: form.notes.trim() || undefined,
        items: [...items],
        subtotalInr: currentSubtotal,
        shippingInr,
        totalInr: currentSubtotal + shippingInr,
        isDemoOrder: true,
      };

      setLastOrder(order);
      setItems([]);
      return order;
    },
    [items, setItems, setLastOrder],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotalInr,
      lastOrder,
      calculateShippingInr,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      placeDemoOrder,
    }),
    [
      items,
      itemCount,
      subtotalInr,
      lastOrder,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      placeDemoOrder,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
