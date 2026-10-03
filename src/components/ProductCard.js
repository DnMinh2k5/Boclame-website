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
      <Link href={`/san-pham/${product.slug}`}>
        <div className="product-image">
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={300}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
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
          <div className="stock-text">
            Còn {stock}/{totalStock} {product.unit || 'hộp'}
          </div>
          <div className="stock-bar">
            <div
              className={`stock-bar-fill ${isLow ? 'low' : ''}`}
              style={{ width: `${stockPercent}%` }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="product-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleAddToCart}
            title="Thêm vào giỏ hàng"
            disabled={stock <= 0}
          >
            🛒 Thêm
          </button>
          <button
            type="button"
            className="btn btn-buy btn-sm"
            onClick={handleBuyNow}
            title="Mua ngay lập tức"
            disabled={stock <= 0}
          >
            ⚡ Mua ngay
          </button>
        </div>
      </div>
    </div>
  );
}
