'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useInventory } from '@/context/InventoryContext';
import { usePersonalization } from '@/context/PersonalizationContext';
import { formatPrice, badgeLabels, badgeClasses } from '@/data/products';

const SPECIMEN_TONE = {
  capybara: 'specimen-tone-sand',
  brainrot: 'specimen-tone-sage',
  thantai: 'specimen-tone-rose',
};

export default function ProductCard({ product }) {
  const router = useRouter();
  const { addItem, closeCart } = useCart();
  const { stockByProduct } = useInventory();
  const { isWishlisted, toggleWishlist } = usePersonalization();
  const wishlisted = isWishlisted(product.id);
  const stock = stockByProduct[product.id]?.stock ?? product.stock;
  const totalStock = stockByProduct[product.id]?.totalStock ?? product.totalStock;
  const stockPercent = totalStock > 0 ? (stock / totalStock) * 100 : 0;
  const isLow = stockPercent < 25;
  const toneClass = SPECIMEN_TONE[product.category] || 'specimen-tone-frost';

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (stock <= 0) return;
    addItem({ ...product, stock, totalStock }, 1, true);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (stock <= 0) return;
    addItem({ ...product, stock, totalStock }, 1, false);
    closeCart();
    router.push('/thanh-toan');
  };

  return (
    <article className="product-card">
      {product.badges && product.badges.length > 0 && (
        <div className="product-badge">
          {product.badges.map(badge => (
            <span key={badge} className={`badge ${badgeClasses[badge] || 'badge-new'}`}>
              {badgeLabels[badge] || badge}
            </span>
          ))}
        </div>
      )}

      <button
        type="button"
        className={`wishlist-heart-btn ${wishlisted ? 'active' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        aria-label={wishlisted ? `Bỏ yêu thích ${product.name}` : `Thêm ${product.name} vào yêu thích`}
        aria-pressed={wishlisted}
        title={wishlisted ? 'Đã lưu vào yêu thích' : 'Lưu vào yêu thích'}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      <Link href={`/san-pham/${product.slug}`} className="product-image-link">
        <div className={`product-image ${toneClass}`}>
          <Image
            src={product.image}
            alt={product.name}
            width={360}
            height={360}
            loading="lazy"
            className={stock <= 0 ? 'product-img-out' : ''}
          />
          {stock <= 0 && (
            <div className="product-soldout-tag">Tạm hết hàng</div>
          )}
        </div>
      </Link>

      <div className="product-info">
        <Link href={`/san-pham/${product.slug}`} className="product-meta-link">
          <div className="product-collection">
            <span>{product.collection}</span>
            <span className="product-sku">{product.code}</span>
          </div>
          <h3 className="product-name">{product.name}</h3>
        </Link>

        <div className="product-price">
          <span className="price-current">{formatPrice(product.price)}</span>
          <span className="price-unit">/{product.unit || 'Hộp'}</span>
          {product.originalPrice && (
            <span className="price-original">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="stock-bar-wrap">
          <div className={`stock-text ${stock <= 0 ? 'out' : ''}`}>
            {stock <= 0
              ? `Tạm hết hàng (0/${totalStock})`
              : `Còn ${stock}/${totalStock} ${product.unit || 'hộp'}`}
          </div>
          <div className="stock-bar">
            <div
              className={`stock-bar-fill ${stock <= 0 ? 'out' : isLow ? 'low' : ''}`}
              style={{ width: `${stock <= 0 ? 0 : stockPercent}%` }}
            />
          </div>
        </div>

        <div className="product-actions">
          {stock <= 0 ? (
            <button
              type="button"
              className="btn btn-disabled btn-sm"
              disabled
            >
              Tạm hết hàng
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleAddToCart}
                title="Thêm vào giỏ hàng"
              >
                + Giỏ hàng
              </button>
              <button
                type="button"
                className="btn btn-buy btn-sm"
                onClick={handleBuyNow}
                title="Mua ngay lập tức"
              >
                Mua ngay
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
