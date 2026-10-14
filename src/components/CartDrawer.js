'use client';

import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';
import Link from 'next/link';
import Image from 'next/image';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCart();

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={closeCart}
      />
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>🛒 Giỏ hàng ({items.reduce((s, i) => s + i.quantity, 0)})</h3>
          <button
            className="header-btn"
            onClick={closeCart}
            aria-label="Đóng giỏ hàng"
            style={{ fontSize: '24px' }}
          >
            ×
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🎁</div>
              <p>Giỏ hàng đang trống rỗng.<br />Bóc thử một chiếc túi mù nhé?</p>
              <Link href="/san-pham" className="btn btn-primary" onClick={closeCart}>
                Khám phá túi mù ngay
              </Link>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.shortName || item.name}</div>
                  <div className="cart-item-price">{formatPrice(item.price)}</div>
                  <div className="cart-item-qty">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span style={{ fontWeight: '600', minWidth: '20px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="cart-item-remove"
                  onClick={() => removeItem(item.id)}
                  aria-label="Xóa sản phẩm"
                  title="Xóa khỏi giỏ"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div style={{ fontSize: '12px', color: 'var(--accent-green)', fontWeight: '600', marginBottom: '10px', textAlign: 'center', background: 'rgba(43, 196, 168, 0.1)', padding: '6px 8px', borderRadius: 'var(--radius-sm)' }}>
              🚚 Freeship 100% mọi đơn hàng nội thành Hà Nội
            </div>
            <div className="cart-total">
              <span className="cart-total-label">Tổng cộng:</span>
              <span className="cart-total-price">{formatPrice(totalPrice)}</span>
            </div>
            <Link
              href="/thanh-toan"
              className="btn btn-buy"
              onClick={closeCart}
              style={{ marginBottom: '8px', width: '100%' }}
              id="drawer-checkout-btn"
            >
              Tiến hành thanh toán ngay →
            </Link>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={closeCart}
              style={{ width: '100%' }}
            >
              Tiếp tục bóc túi khác
            </button>
          </div>
        )}
      </div>
    </>
  );
}
