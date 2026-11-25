'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const PersonalizationContext = createContext(null);

const KEYS = {
  wishlist: 'blm_wishlist',
  recentlyViewed: 'blm_recently_viewed',
  orders: 'blm_customer_orders',
  restock: 'blm_restock_alerts',
};

function safeRead(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function PersonalizationProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [savedOrders, setSavedOrders] = useState([]);
  const [restockAlerts, setRestockAlerts] = useState([]);

  useEffect(() => {
    setWishlist(safeRead(KEYS.wishlist, []));
    setRecentlyViewed(safeRead(KEYS.recentlyViewed, []));
    setSavedOrders(safeRead(KEYS.orders, []));
    setRestockAlerts(safeRead(KEYS.restock, []));
  }, []);

  const toggleWishlist = useCallback((productId) => {
    const numericId = Number(productId);
    setWishlist((prev) => {
      const next = prev.includes(numericId)
        ? prev.filter((id) => id !== numericId)
        : [numericId, ...prev];
      safeWrite(KEYS.wishlist, next);
      return next;
    });
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(Number(productId)),
    [wishlist]
  );

  const recordView = useCallback((productId) => {
    const numericId = Number(productId);
    if (!numericId) return;
    setRecentlyViewed((prev) => {
      const next = [numericId, ...prev.filter((id) => id !== numericId)].slice(0, 4);
      safeWrite(KEYS.recentlyViewed, next);
      return next;
    });
  }, []);

  const recordOrder = useCallback((order) => {
    if (!order?.orderId) return;
    const entry = {
      orderId: order.orderId,
      createdAt: order.createdAt || new Date().toISOString(),
      total: order.total || 0,
      paymentMethod: order.paymentMethod || 'cod',
      phone: order.customer?.phone || '',
      fullName: order.customer?.fullName || '',
      items: (order.items || []).map((it) => ({
        name: it.name,
        quantity: it.quantity || 1,
        price: it.price || 0,
      })),
    };
    setSavedOrders((prev) => {
      const next = [entry, ...prev.filter((o) => o.orderId !== entry.orderId)].slice(0, 20);
      safeWrite(KEYS.orders, next);
      return next;
    });
  }, []);

  const subscribeRestock = useCallback((productId, contact) => {
    const entry = {
      productId: Number(productId),
      contact: String(contact || '').trim(),
      createdAt: new Date().toISOString(),
    };
    setRestockAlerts((prev) => {
      const next = [entry, ...prev.filter((r) => r.productId !== entry.productId)];
      safeWrite(KEYS.restock, next);
      return next;
    });
  }, []);

  const hasRestockAlert = useCallback(
    (productId) => restockAlerts.some((r) => r.productId === Number(productId)),
    [restockAlerts]
  );

  return (
    <PersonalizationContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        toggleWishlist,
        isWishlisted,
        recentlyViewed,
        recordView,
        savedOrders,
        recordOrder,
        restockAlerts,
        subscribeRestock,
        hasRestockAlert,
      }}
    >
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  const ctx = useContext(PersonalizationContext);
  if (!ctx) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider');
  }
  return ctx;
}
