'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const InventoryContext = createContext({});

export function InventoryProvider({ children }) {
  const [stockByProduct, setStockByProduct] = useState({});

  const refreshInventory = useCallback(async () => {
    try {
      const response = await fetch('/api/inventory', { cache: 'no-store' });
      if (!response.ok) return;
      const rows = await response.json();
      setStockByProduct(Object.fromEntries(rows.map((row) => [row.productId, row])));
    } catch (error) {
      console.error('Không thể tải tồn kho:', error);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(refreshInventory, 0);
    return () => window.clearTimeout(timer);
  }, [refreshInventory]);

  const value = useMemo(() => ({ stockByProduct, refreshInventory }), [stockByProduct, refreshInventory]);
  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  return useContext(InventoryContext);
}
