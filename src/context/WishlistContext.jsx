import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { loadJSON, saveJSON } from '../utils/storage';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'gt650_wishlist';

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => loadJSON(STORAGE_KEY, []));

  useEffect(() => {
    saveJSON(STORAGE_KEY, items);
  }, [items]);

  const toggleWishlist = (product) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.id === product.id);
      return exists ? prev.filter((i) => i.id !== product.id) : [...prev, product];
    });
  };

  const isWishlisted = (id) => items.some((i) => i.id === id);

  const value = useMemo(
    () => ({ items, toggleWishlist, isWishlisted, count: items.length }),
    [items]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
