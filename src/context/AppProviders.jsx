import React from 'react';
import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { WishlistProvider } from './WishlistContext';
import { BuildsProvider } from './BuildsContext';

export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <BuildsProvider>{children}</BuildsProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
