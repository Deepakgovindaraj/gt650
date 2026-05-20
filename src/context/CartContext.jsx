/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { loadJSON, saveJSON } from '../utils/storage';

const CartContext = createContext(null);
const STORAGE_KEY = 'gt650_cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadJSON(STORAGE_KEY, []));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveJSON(STORAGE_KEY, items);
  }, [items]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const addToCart = (product, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { ...product, qty }];
    });
    setToast({
      id: Date.now(),
      message: 'item added to card ',
      productName: product.name
    });
  };

  const removeFromCart = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setItems([]);
  const total = items.reduce((sum, i) => sum + (i.price || 0) * i.qty, 0);

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, clearCart, total, count: items.length, toast, setToast }),
    [items, total, toast]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
