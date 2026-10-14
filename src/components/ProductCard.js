'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useInventory } from '@/context/InventoryContext';
import { formatPrice, badgeLabels, badgeClasses } from '@/data/products';

export default function ProductCard({ product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const { stockByProduct } = useInventory();
  const stock = stockByProduct[product.id]?.stock ?? product.stock;
  const totalStock = stockByProduct[product.id]?.totalStock ?? product.totalStock;
  const stockPercent = totalStock > 0 ? (stock / totalStock) * 100 : 0;
  const isLow = stockPercent < 25;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (stock <= 0) return;
    addItem({ ...product, stock, totalStock });
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (stock <= 0) return;
    addItem({ ...product, stock, totalStock });
    router.push('/thanh-toan');
  };

  return (
    <div className="product-card">
      {/* Badges */}
      {product.badges && product.badges.length > 0 && (
        <div className="product-badge">
          {product.badges.map(badge => (
            <span key={badge} className={`badge ${badgeClasses[badge] || 'badge-new'}`}>
              {badgeLabels[badge] || badge}
            </span>
          ))}
        </div>
      )}

      {/* Image */}
      <Link href={`/san-pham/${product.slug}`} style={{ position: 'relative', display: 'block' }}>
        <div className="product-image" style={{ position: 'relative' }}>
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={300}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: stock <= 0 ? 'grayscale(50%) opacity(0.85)' : 'none',
              transition: 'all 0.3s ease'
            }}
          />
          {stock <= 0 && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(220, 38, 38, 0.92)',
              color: '#FFFFFF',
              fontWeight: '800',
              fontSize: '13px',
              letterSpacing: '0.5px',
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>🔴</span> Tạm Hết Hàng
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="product-info">
        <Link href={`/san-pham/${product.slug}`}>
          <div className="product-collection" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{product.collection}</span>
            <span style={{ fontSize: '11px', fontWeight: '700', background: 'rgba(124, 77, 255, 0.1)', color: 'var(--cta-primary)', padding: '2px 6px', borderRadius: '4px' }}>
              {product.code}
            </span>
          </div>
          <h3 className="product-name">{product.name}</h3>
        </Link>

        {/* Price */}
        <div className="product-price" style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <span className="price-current">{formatPrice(product.price)}</span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>/{product.unit || 'Hộp'}</span>
          {product.originalPrice && (
            <span className="price-original" style={{ marginLeft: '6px' }}>{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Stock bar */}
        <div className="stock-bar-wrap">
          {stock <= 0 ? (
            <div className="stock-text" style={{ color: '#DC2626', fontWeight: '700' }}>
              🔴 Tạm hết hàng (0/{totalStock} {product.unit || 'hộp'})
            </div>
          ) : (
            <div className="stock-text">
              Còn {stock}/{totalStock} {product.unit || 'hộp'}
            </div>
          )}
          <div className="stock-bar">
            <div
              className={`stock-bar-fill ${stock <= 0 ? '' : isLow ? 'low' : ''}`}
              style={{
                width: `${stock <= 0 ? 0 : stockPercent}%`,
                background: stock <= 0 ? '#DC2626' : undefined
              }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="product-actions">
          {stock <= 0 ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled
              style={{
                width: '100%',
                justifyContent: 'center',
                background: '#F3F4F6',
                color: '#9CA3AF',
                borderColor: '#E5E7EB',
                cursor: 'not-allowed',
                fontWeight: '600'
              }}
            >
              🚫 Tạm Hết Hàng
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleAddToCart}
                title="Thêm vào giỏ hàng"
              >
                🛒 Thêm
              </button>
              <button
                type="button"
                className="btn btn-buy btn-sm"
                onClick={handleBuyNow}
                title="Mua ngay lập tức"
              >
                ⚡ Mua ngay
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
