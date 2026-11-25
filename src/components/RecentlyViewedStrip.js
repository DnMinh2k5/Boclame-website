'use client';

import { useMemo } from 'react';
import { usePersonalization } from '@/context/PersonalizationContext';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function RecentlyViewedStrip({ excludeId = null, title = 'Sản Phẩm Bạn Vừa Xem' }) {
  const { recentlyViewed } = usePersonalization();

  const viewedProducts = useMemo(() => {
    return recentlyViewed
      .filter((id) => id !== excludeId)
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean);
  }, [recentlyViewed, excludeId]);

  if (viewedProducts.length === 0) return null;

  return (
    <section className="recently-viewed-section" aria-label={title}>
      <div className="recently-viewed-head">
        <div>
          <h2 className="section-title" style={{ fontSize: 'clamp(22px, 2.2vw + 10px, 28px)', marginBottom: '4px' }}>
            {title}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '14px' }}>
            Ghi nhớ tự động để bạn quay lại chọn nhanh không cần tìm lại.
          </p>
        </div>
      </div>
      <div className="product-grid">
        {viewedProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
