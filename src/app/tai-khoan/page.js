'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePersonalization } from '@/context/PersonalizationContext';
import { products, formatPrice } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const VIBE_OPTIONS = [
  {
    id: 'budget',
    label: 'Dưới 10k · Meme hài hước',
    desc: 'Phù hợp bóc vui cùng bạn bè, mua theo combo siêu tiết kiệm.',
    category: 'brainrot',
  },
  {
    id: 'chill',
    label: '15k · Dễ thương để bàn học',
    desc: 'Tông màu ấm áp, tạo hình Capybara đáng yêu chill mọi góc bàn.',
    category: 'capybara',
  },
  {
    id: 'lucky',
    label: '20k · Rước lộc may mắn',
    desc: 'Chất liệu resin mạ ánh kim sang xịn để bàn làm việc hoặc làm quà tặng.',
    category: 'thantai',
  },
];

export default function AccountPage() {
  const { user, logout } = useAuth();
  const { wishlist, recentlyViewed, savedOrders } = usePersonalization();
  const [activeTab, setActiveTab] = useState('wishlist'); // 'wishlist' | 'recent' | 'orders'
  const [selectedVibe, setSelectedVibe] = useState('chill');

  const wishlistedProducts = useMemo(
    () => wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [wishlist]
  );

  const recentProducts = useMemo(
    () => recentlyViewed.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [recentlyViewed]
  );

  const recommendedProduct = useMemo(() => {
    const vibe = VIBE_OPTIONS.find((v) => v.id === selectedVibe) || VIBE_OPTIONS[1];
    return products.find((p) => p.category === vibe.category) || products[0];
  }, [selectedVibe]);

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) var(--space-md) var(--space-4xl)' }}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <span className="separator">/</span>
        <span style={{ color: 'var(--ink)', fontWeight: 600 }}>Tài khoản &amp; Cá nhân hóa</span>
      </nav>

      {/* Account Hero */}
      <div className="page-hero-band" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1>{user ? `Xin chào, ${user.name}` : 'Góc Cá Nhân Hóa Của Bạn'}</h1>
          <p>
            {user
              ? `Tài khoản: ${user.email || user.phone} · Theo dõi mẫu hộp mù bạn đã thả tim, vừa xem gần đây và lịch sử đơn hàng.`
              : 'Lưu lại bộ sưu tập yêu thích, xem lại các mẫu vừa lướt và nhận gợi ý hộp mù đúng gu ngân sách của bạn.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link href="/admin" className="btn btn-primary btn-sm">
                  Vào trang Admin
                </Link>
              )}
              <button type="button" onClick={logout} className="btn btn-outline btn-sm">
                Đăng xuất
              </button>
            </>
          ) : (
            <Link href="/dang-nhap?redirect=/tai-khoan" className="btn btn-primary btn-sm">
              Đăng nhập / Đăng ký
            </Link>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="account-tabs" role="tablist" aria-label="Mục cá nhân hóa">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'wishlist'}
          className={`account-tab ${activeTab === 'wishlist' ? 'active' : ''}`}
          onClick={() => setActiveTab('wishlist')}
        >
          Yêu thích ({wishlistedProducts.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'recent'}
          className={`account-tab ${activeTab === 'recent' ? 'active' : ''}`}
          onClick={() => setActiveTab('recent')}
        >
          Đã xem gần đây ({recentProducts.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'orders'}
          className={`account-tab ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Lịch sử đơn hàng ({savedOrders.length})
        </button>
      </div>

      {/* Tab Content */}
      <div style={{ marginBottom: '48px' }}>
        {activeTab === 'wishlist' && (
          wishlistedProducts.length > 0 ? (
            <div className="product-grid">
              {wishlistedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="account-empty-card">
              <h3>Chưa có sản phẩm yêu thích nào</h3>
              <p>Bấm biểu tượng trái tim trên các mẫu hộp mù để lưu vào danh sách săn mẫu của riêng bạn.</p>
              <Link href="/san-pham" className="btn btn-primary btn-sm">
                Khám phá cửa hàng
              </Link>
            </div>
          )
        )}

        {activeTab === 'recent' && (
          recentProducts.length > 0 ? (
            <div className="product-grid">
              {recentProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="account-empty-card">
              <h3>Bạn chưa xem mẫu sản phẩm nào</h3>
              <p>Khi bạn xem chi tiết bất kỳ bộ sưu tập nào, hệ thống sẽ tự động lưu lại tại đây.</p>
              <Link href="/san-pham" className="btn btn-primary btn-sm">
                Xem danh mục hộp mù
              </Link>
            </div>
          )
        )}

        {activeTab === 'orders' && (
          savedOrders.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {savedOrders.map((ord) => (
                <div key={ord.orderId} className="account-order-card">
                  <div className="account-order-head">
                    <div>
                      <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block' }}>Mã đơn hàng</span>
                      <strong style={{ fontSize: '18px', color: 'var(--accent)' }}>{ord.orderId}</strong>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '12px', color: 'var(--muted)', display: 'block' }}>
                        {new Date(ord.createdAt).toLocaleString('vi-VN')}
                      </span>
                      <strong style={{ fontSize: '17px', color: 'var(--ink)' }}>{formatPrice(ord.total)}</strong>
                    </div>
                  </div>
                  <div className="account-order-items">
                    {ord.items.map((it, i) => (
                      <div key={i} className="account-order-item-row">
                        <span>{it.name} × {it.quantity}</span>
                        <strong>{formatPrice(it.price * it.quantity)}</strong>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginTop: '12px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--muted)' }}>
                      Thanh toán: <strong>{ord.paymentMethod === 'qr' ? 'Chuyển khoản VietQR' : 'Tiền mặt COD'}</strong>
                    </span>
                    <Link
                      href={`/tra-cuu-don-hang?code=${encodeURIComponent(ord.orderId)}&phone=${encodeURIComponent(ord.phone)}`}
                      className="btn btn-outline btn-sm"
                    >
                      Theo dõi vận chuyển →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="account-empty-card">
              <h3>Chưa có đơn hàng nào được lưu trên thiết bị này</h3>
              <p>Sau khi đặt hàng, đơn sẽ tự động lưu tại đây. Bạn cũng có thể tra cứu đơn cũ bằng mã đơn và số điện thoại.</p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/tra-cuu-don-hang" className="btn btn-outline btn-sm">
                  Tra cứu bằng mã đơn
                </Link>
                <Link href="/san-pham" className="btn btn-primary btn-sm">
                  Đặt hộp mù ngay
                </Link>
              </div>
            </div>
          )
        )}
      </div>

      {/* Personalized Vibe Recommender */}
      <section className="vibe-recommender" aria-label="Gợi ý hộp mù theo sở thích">
        <div className="vibe-recommender-left">
          <span className="vibe-eyebrow">Gợi ý cá nhân hóa</span>
          <h2>Chọn gu của bạn — Tiệm gợi ý đúng hộp</h2>
          <p>
            Chưa biết bắt đầu bóc từ bộ nào? Chọn ngân sách hoặc phong cách bạn thích bên dưới:
          </p>
          <div className="vibe-options">
            {VIBE_OPTIONS.map((vibe) => (
              <button
                key={vibe.id}
                type="button"
                className={`vibe-option-btn ${selectedVibe === vibe.id ? 'active' : ''}`}
                onClick={() => setSelectedVibe(vibe.id)}
              >
                <strong>{vibe.label}</strong>
                <span>{vibe.desc}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="vibe-recommender-card">
          <ProductCard product={recommendedProduct} />
        </div>
      </section>
    </div>
  );
}
