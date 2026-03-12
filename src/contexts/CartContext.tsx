'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { CartItem, MenuItem } from '@/lib/types';

type CartContextType = {
  items: CartItem[];
  restaurantId: string | null;
  restaurantName: string | null;
  addItem: (item: MenuItem, restaurantId: string, restaurantName: string) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_KEY = 'foodoyo-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [restaurantName, setRestaurantName] = useState<string | null>(null);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setItems(parsed.items || []);
        setRestaurantId(parsed.restaurantId || null);
        setRestaurantName(parsed.restaurantName || null);
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem(
      CART_KEY,
      JSON.stringify({ items, restaurantId, restaurantName })
    );
  }, [items, restaurantId, restaurantName]);

  const addItem = useCallback(
    (menuItem: MenuItem, restId: string, restName: string) => {
      // If cart has items from different restaurant, clear first
      if (restaurantId && restaurantId !== restId) {
        if (
          !window.confirm(
            'Your cart has items from another restaurant. Clear cart and add this item?'
          )
        ) {
          return;
        }
        setItems([]);
      }

      setRestaurantId(restId);
      setRestaurantName(restName);

      setItems((prev) => {
        const existing = prev.find((i) => i.menu_item.id === menuItem.id);
        if (existing) {
          return prev.map((i) =>
            i.menu_item.id === menuItem.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          );
        }
        return [
          ...prev,
          { menu_item: menuItem, quantity: 1, restaurant_id: restId, restaurant_name: restName },
        ];
      });
    },
    [restaurantId]
  );

  const removeItem = useCallback((menuItemId: string) => {
    setItems((prev) => {
      const filtered = prev.filter((i) => i.menu_item.id !== menuItemId);
      if (filtered.length === 0) {
        setRestaurantId(null);
        setRestaurantName(null);
      }
      return filtered;
    });
  }, []);

  const updateQuantity = useCallback((menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(menuItemId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.menu_item.id === menuItemId ? { ...i, quantity } : i
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
    setRestaurantId(null);
    setRestaurantName(null);
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmount = items.reduce(
    (sum, i) => sum + i.menu_item.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        restaurantId,
        restaurantName,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
