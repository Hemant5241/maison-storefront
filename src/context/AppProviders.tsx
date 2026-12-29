import type { ReactNode } from 'react';
import { CartProvider } from './CartContext';
import { UIProvider } from './UIContext';
import { WishlistProvider } from './WishlistContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <UIProvider>
      <CartProvider>
        <WishlistProvider>{children}</WishlistProvider>
      </CartProvider>
    </UIProvider>
  );
}
