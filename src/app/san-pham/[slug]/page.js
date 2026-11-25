'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useInventory } from '@/context/InventoryContext';
import { usePersonalization } from '@/context/PersonalizationContext';
import { useAuth } from '@/context/AuthContext';
import { products, formatPrice, badgeLabels, badgeClasses } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import RecentlyViewedStrip from '@/components/RecentlyViewedStrip';

export default function ProductDetailPage({ params }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const { addItem, closeCart } = useCart();
  const { stockByProduct } = useInventory();
  const { isWishlisted, toggleWishlist, recordView, subscribeRestock, hasRestockAlert } = usePersonalization();
  const { user } = useAuth();

  // Find product by slug or default to first product
  const product = products.find(p => p.slug === unwrappedParams.slug) || products[0];
  const stock = stockByProduct[product.id]?.stock ?? product.stock;
  const totalStock = stockByProduct[product.id]?.totalStock ?? product.totalStock;
  const wishlisted = isWishlisted(product.id);
  const alreadySubscribedRestock = hasRestockAlert(product.id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [packOption, setPackOption] = useState('single'); // single, combo3, combo6, set24
  const [activeTab, setActiveTab] = useState('details'); // details, reviews, shipping
  const [copiedLink, setCopiedLink] = useState(false);

  // Restock alert form state
  const [restockContact, setRestockContact] = useState('');
  const [restockDone, setRestockDone] = useState(false);

  // Reviews state (seeded + localStorage)
  const [reviewsList, setReviewsList] = useState(product.initialReviews || []);
  const [reviewForm, setReviewForm] = useState({ author: '', stars: 5, comment: '' });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    recordView(product.id);
    fetch(`/api/feedback?type=product&productId=${encodeURIComponent(product.id)}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setReviewsList(data);
        }
      })
      .catch(() => {
        setReviewsList(product.initialReviews || []);
      });
  }, [product.id, product.initialReviews, recordView]);

  useEffect(() => {
    if (user?.name && !reviewForm.author) {
      setReviewForm((prev) => ({ ...prev, author: user.name }));
    }
  }, [user, reviewForm.author]);

  const avgRating = reviewsList.length > 0
    ? (reviewsList.reduce((sum, r) => sum + (Number(r.stars) || 5), 0) / reviewsList.length).toFixed(1)
    : '5.0';

  const handleCopyShareLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleRestockSubmit = (e) => {
    e.preventDefault();
    const clean = restockContact.trim();
    if (!clean) return;
    subscribeRestock(product.id, clean);
    setRestockDone(true);
    setRestockContact('');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.comment.trim()) return;
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'product',
          productId: product.id,
          author: reviewForm.author.trim(),
          stars: Number(reviewForm.stars) || 5,
          comment: reviewForm.comment.trim(),
          verified: Boolean(user),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể gửi đánh giá.');
      setReviewsList((prev) => [data.item, ...prev]);
      setReviewForm({ author: user?.name || '', stars: 5, comment: '' });
      setReviewSubmitted(true);
      setTimeout(() => setReviewSubmitted(false), 3000);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAdminDeleteReview = async (reviewId) => {
    if (!confirm('Xóa đánh giá này?')) return;
    try {
      const res = await fetch(`/api/feedback?type=product&id=${encodeURIComponent(reviewId)}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể xóa đánh giá.');
      setReviewsList((prev) => prev.filter((r) => String(r.id) !== String(reviewId)));
    } catch (err) {
      alert(err.message);
    }
  };

  // Calculate price based on pack option
  const getPackPrice = () => {
    if (product.packPricing && product.packPricing[packOption]) {
      return product.packPricing[packOption].price;
    }
    return product.price;
  };

  const getPackUnits = () => {
    return product.packPricing?.[packOption]?.units || 1;
  };

  const handleAddToCart = (openDrawer = true) => {
    const unitsPerPack = getPackUnits();
    if (stock <= 0 || quantity * unitsPerPack > stock) {
      alert(stock <= 0 ? 'Sản phẩm hiện đã hết hàng.' : `Kho hiện chỉ còn ${stock} ${product.unit || 'hộp'}. Vui lòng giảm số lượng.`);
      return;
    }
    const packLabel = product.packPricing?.[packOption]?.label || '1 Hộp lẻ';
    const itemToAdd = {
      ...product,
      id: packOption === 'single' ? product.id : `${product.id}-${packOption}`,
      productId: product.id,
      packOption,
      packLabel,
      name: packOption === 'single'
        ? product.name
        : `${product.name} (${packLabel})`,
      shortName: packOption === 'single'
        ? (product.shortName || product.name)
        : `${product.shortName || product.name} (${packLabel})`,
      price: getPackPrice(),
      unitsPerPack,
      stock,
    };
    addItem(itemToAdd, quantity, openDrawer);
  };

  const handleBuyNow = () => {
    handleAddToCart(false);
    closeCart();
    router.push('/thanh-toan');
  };

  const relatedProducts = products
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          <span className="separator">/</span>
          <Link href="/san-pham">Sản phẩm</Link>
          <span className="separator">/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{product.shortName || product.name}</span>
        </nav>

        {/* Product Grid */}
        <div className="product-detail-grid">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="product-gallery-main" style={{ position: 'relative' }}>
              <Image
                src={product.images ? product.images[selectedImage] || product.image : product.image}
                alt={product.name}
                width={600}
                height={600}
                priority
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: stock <= 0 ? 'grayscale(45%) opacity(0.88)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              />
              {stock <= 0 && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'rgba(220, 38, 38, 0.94)',
                  color: '#FFFFFF',
                  fontWeight: '800',
                  fontSize: '18px',
                  letterSpacing: '1px',
                  padding: '12px 28px',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  Tạm Hết Hàng
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="product-gallery-thumbs">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={selectedImage === idx ? 'active' : ''}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <Image
                      src={img}
                      alt={`Ảnh ${idx + 1}`}
                      width={80}
                      height={80}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Mystery Guarantee Notice */}
            <div style={{ marginTop: 'var(--space-lg)', padding: 'var(--space-md)', background: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(124, 58, 237, 0.08)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong>100% Nguyên Seal:</strong> Hộp mới nguyên seal niêm phong từ xưởng, không bóc trước, giao hỏa tốc freeship Hà Nội.
              </div>
            </div>
          </div>

          {/* Buy Info */}
          <div className="product-buy-info">
            {/* Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: '800', background: 'var(--cta-primary)', color: '#FFF', padding: '3px 8px', borderRadius: '4px' }}>
                MÃ: {product.code}
              </span>
              <span style={{ fontSize: '12px', fontWeight: '700', background: 'rgba(236, 72, 153, 0.15)', color: 'var(--accent-pink)', padding: '3px 8px', borderRadius: '4px' }}>
                ĐVT: {product.unit || 'Hộp'}
              </span>
              {stock <= 0 ? (
                <span style={{ fontSize: '12px', fontWeight: '800', background: '#DC2626', color: '#FFF', padding: '3px 10px', borderRadius: '4px' }}>
                  HẾT HÀNG
                </span>
              ) : (
                product.badges && product.badges.map(b => (
                  <span key={b} className={`badge ${badgeClasses[b] || 'badge-new'}`}>
                    {badgeLabels[b] || b}
                  </span>
                ))
              )}
            </div>

            <h1 className="product-detail-name">{product.name}</h1>
            <div className="product-detail-collection" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <span>
                Bộ sưu tập: <strong>{product.collection}</strong> · <span style={{ color: '#D97706', fontWeight: 700 }}>★ {avgRating}</span> ({reviewsList.length} đánh giá)
              </span>
              <div className="product-quick-actions">
                <button
                  type="button"
                  className={`product-mini-btn ${wishlisted ? 'active' : ''}`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={wishlisted}
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  <span>{wishlisted ? 'Đã thích' : 'Yêu thích'}</span>
                </button>
                <button
                  type="button"
                  className="product-mini-btn"
                  onClick={handleCopyShareLink}
                >
                  <span>{copiedLink ? '✓ Đã copy link' : 'Chia sẻ link'}</span>
                </button>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://boclame.shop/san-pham/${product.slug}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-mini-btn"
                >
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            {/* Price */}
            <div className="product-detail-price" style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span className="detail-price-current">
                {formatPrice(getPackPrice())}
              </span>
              <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '600' }}>
                /{product.packPricing?.[packOption]?.label || 'Hộp'}
              </span>
              {product.originalPrice && packOption === 'single' && (
                <span className="detail-price-original">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="price-vat-note" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-green)', fontWeight: '700' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <span>Freeship 100% mọi đơn hàng nội thành Hà Nội</span>
            </div>

            {/* Stock Level */}
            <div className="detail-stock">
              {stock <= 0 ? (
                <div style={{ background: '#FEF2F2', padding: '14px 16px', borderRadius: 'var(--radius-md)', border: '1px solid #FCA5A5' }}>
                  <div style={{ color: '#DC2626', fontWeight: '700', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    TẠM HẾT HÀNG TẠI KHO
                  </div>
                  <p style={{ margin: '4px 0 10px 0', fontSize: '13px', color: '#7F1D1D', lineHeight: '1.5' }}>
                    Mẫu này hiện đang tạm hết hàng. Để lại SĐT hoặc Email để tiệm báo ngay khi hàng đợt mới về kho Hà Nội!
                  </p>
                  {restockDone || alreadySubscribedRestock ? (
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#087443', background: '#DCFCE7', padding: '8px 12px', borderRadius: '8px' }}>
                      ✓ Đã đăng ký nhận thông báo! Shop sẽ nhắn ngay khi mẫu này về hàng.
                    </div>
                  ) : (
                    <form onSubmit={handleRestockSubmit} className="restock-inline-form">
                      <input
                        type="text"
                        placeholder="Nhập SĐT Zalo hoặc Email của bạn..."
                        value={restockContact}
                        onChange={(e) => setRestockContact(e.target.value)}
                        required
                      />
                      <button type="submit" className="btn btn-primary btn-sm">
                        Báo khi có hàng
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <>
                  <div className={`detail-stock-text ${stock <= 10 ? 'low' : ''}`}>
                    ⚡ Còn {stock} hộp sẵn sàng giao
                  </div>
                  <div className="stock-bar" style={{ height: '8px' }}>
                    <div
                      className={`stock-bar-fill ${stock <= 10 ? 'low' : ''}`}
                      style={{ width: `${totalStock > 0 ? Math.min(100, (stock / totalStock) * 100) : 0}%` }}
                    />
                  </div>
                </>
              )}
            </div>

            {/* Pack Options */}
            <div style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', fontWeight: '700', fontSize: '14px', marginBottom: '8px' }}>
                Chọn quy cách mua:
              </label>
              <div className="buy-type-tabs">
                <button
                  type="button"
                  className={`buy-type-tab ${packOption === 'single' ? 'active' : ''}`}
                  onClick={() => setPackOption('single')}
                >
                  <div style={{ fontWeight: '700', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', flexWrap: 'wrap' }}>
                    <span>1 Hộp lẻ</span>
                    {packOption === 'single' && <span style={{ color: 'var(--cta-primary)', fontSize: '13px', fontWeight: '800' }}>✓</span>}
                  </div>
                  <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>{formatPrice(product.packPricing?.single?.price || product.price)}</small>
                </button>

                <button
                  type="button"
                  className={`buy-type-tab ${packOption === 'combo3' ? 'active' : ''}`}
                  onClick={() => setPackOption('combo3')}
                >
                  <div style={{ fontWeight: '700', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', flexWrap: 'wrap' }}>
                    <span>Combo 3 Hộp</span>
                    <span style={{ fontSize: '11px', background: '#FEE2E2', color: '#B91C1C', padding: '1px 6px', borderRadius: '4px', fontWeight: '800' }}>-15%</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
                    <small style={{ color: 'var(--accent-pink)', fontWeight: '800' }}>{formatPrice(product.packPricing?.combo3?.price || Math.round(product.price * 3 * 0.85))}</small>
                    {packOption === 'combo3' && <span style={{ color: 'var(--cta-primary)', fontSize: '13px', fontWeight: '800' }}>✓</span>}
                  </div>
                </button>

                <button
                  type="button"
                  className={`buy-type-tab ${packOption === 'combo6' ? 'active' : ''}`}
                  onClick={() => setPackOption('combo6')}
                >
                  <div style={{ fontWeight: '700', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', flexWrap: 'wrap' }}>
                    <span>Combo 6 Hộp</span>
                    <span style={{ fontSize: '11px', background: 'var(--accent-soft)', color: '#A1124B', padding: '1px 6px', borderRadius: '4px', fontWeight: '800' }}>-20%</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
                    <small style={{ color: 'var(--cta-primary)', fontWeight: '800' }}>{formatPrice(product.packPricing?.combo6?.price || Math.round(product.price * 6 * 0.8))}</small>
                    {packOption === 'combo6' && <span style={{ color: 'var(--cta-primary)', fontSize: '13px', fontWeight: '800' }}>✓</span>}
                  </div>
                </button>

                <button
                  type="button"
                  className={`buy-type-tab ${packOption === 'set24' ? 'active-green' : ''}`}
                  onClick={() => setPackOption('set24')}
                >
                  <div style={{ fontWeight: '700', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', flexWrap: 'wrap' }}>
                    <span>Nguyên Set 24</span>
                    <span style={{ fontSize: '11px', background: '#DCFCE7', color: 'var(--accent-green)', padding: '1px 6px', borderRadius: '4px', fontWeight: '800' }}>-40% Sỉ</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
                    <small style={{ color: 'var(--accent-green)', fontWeight: '800' }}>{formatPrice(product.packPricing?.set24?.price || Math.round(product.price * 24 * 0.6))}</small>
                    {packOption === 'set24' && <span style={{ color: 'var(--accent-green)', fontSize: '13px', fontWeight: '800' }}>✓</span>}
                  </div>
                </button>
              </div>
            </div>

            {/* Quantity */}
            <div className="qty-selector">
              <label>Số lượng:</label>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={stock <= 0}
              >
                -
              </button>
              <span className="qty-value">{stock <= 0 ? 0 : quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity(Math.min(Math.floor(stock / getPackUnits()), quantity + 1))}
                disabled={stock <= 0}
              >
                +
              </button>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)', marginLeft: '8px' }}>
                {stock <= 0 ? '(Tạm hết hàng)' : `(= ${quantity * getPackUnits()} hộp)`}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="buy-buttons">
              {stock <= 0 ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-lg"
                  disabled
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    background: '#F3F4F6',
                    color: '#9CA3AF',
                    borderColor: '#E5E7EB',
                    cursor: 'not-allowed',
                    fontWeight: '700',
                    fontSize: '16px'
                  }}
                >
                  Tạm Hết Hàng – Đang Chờ Đợt Mới
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-secondary btn-lg"
                    onClick={handleAddToCart}
                    id="btn-add-to-cart"
                  >
                    + Thêm vào giỏ hàng
                  </button>
                  <button
                    type="button"
                    className="btn btn-buy btn-lg"
                    onClick={handleBuyNow}
                    id="btn-buy-now"
                  >
                    Mua ngay (Freeship)
                  </button>
                </>
              )}
            </div>

            {/* Commitments */}
            <div className="commitments">
              <div className="commitment-item">
                <span className="commitment-check">✓</span>
                <span>Chỉ giao Hà Nội: Giao hỏa tốc 2 - 4 tiếng, Freeship 100%</span>
              </div>
              <div className="commitment-item">
                <span className="commitment-check">✓</span>
                <span>Kiểm tra hàng bên ngoài trước khi thanh toán COD</span>
              </div>
              <div className="commitment-item">
                <span className="commitment-check">✓</span>
                <span>Đổi mới nhanh nếu hộp có lỗi bể vỡ do vận chuyển</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs: Details, Reviews, Shipping */}
        <div style={{ marginTop: 'var(--space-3xl)' }}>
          <div style={{ display: 'flex', gap: '8px', borderBottom: '2px solid var(--border-light)', marginBottom: 'var(--space-xl)', overflowX: 'auto' }}>
            <button
              onClick={() => setActiveTab('details')}
              style={{
                padding: '12px 24px',
                fontFamily: 'var(--font-heading)',
                fontSize: '18px',
                fontWeight: '700',
                borderBottom: activeTab === 'details' ? '3px solid var(--cta-primary)' : '3px solid transparent',
                color: activeTab === 'details' ? 'var(--cta-primary)' : 'var(--text-secondary)',
                marginBottom: '-2px',
                cursor: 'pointer',
              }}
            >
              Chi tiết sản phẩm
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              style={{
                padding: '12px 24px',
                fontFamily: 'var(--font-heading)',
                fontSize: '18px',
                fontWeight: '700',
                borderBottom: activeTab === 'reviews' ? '3px solid var(--cta-primary)' : '3px solid transparent',
                color: activeTab === 'reviews' ? 'var(--cta-primary)' : 'var(--text-secondary)',
                marginBottom: '-2px',
                cursor: 'pointer',
              }}
            >
              Đánh giá &amp; Phản hồi ({reviewsList.length})
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              style={{
                padding: '12px 24px',
                fontFamily: 'var(--font-heading)',
                fontSize: '18px',
                fontWeight: '700',
                borderBottom: activeTab === 'shipping' ? '3px solid var(--cta-primary)' : '3px solid transparent',
                color: activeTab === 'shipping' ? 'var(--cta-primary)' : 'var(--text-secondary)',
                marginBottom: '-2px',
                cursor: 'pointer',
              }}
            >
              Vận chuyển & Đổi trả
            </button>
          </div>

          <div style={{ background: '#FFFFFF', padding: 'var(--space-2xl)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
            {activeTab === 'details' && (
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: 'var(--space-md)' }}>Thông tin sản phẩm</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', maxWidth: '600px' }}>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Tên sản phẩm</td>
                      <td style={{ padding: '12px 0', fontWeight: '600' }}>{product.name}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Mô tả</td>
                      <td style={{ padding: '12px 0', fontWeight: '500' }}>{product.description}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Chất liệu</td>
                      <td style={{ padding: '12px 0', fontWeight: '600' }}>{product.material}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Kích thước</td>
                      <td style={{ padding: '12px 0', fontWeight: '600' }}>{product.size}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Tình trạng</td>
                      <td style={{ padding: '12px 0', fontWeight: '600', color: 'var(--accent-green)' }}>Nguyên seal 100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="product-reviews-layout">
                {/* Summary + List */}
                <div>
                  <div className="reviews-summary-bar">
                    <div>
                      <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--ink)', lineHeight: 1 }}>{avgRating} / 5</div>
                      <div style={{ color: '#D97706', fontSize: '16px', marginTop: '4px' }}>★★★★★</div>
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--muted)' }}>
                      Dựa trên <strong>{reviewsList.length}</strong> đánh giá &amp; bình luận thực tế từ khách mua tại Hà Nội.
                    </div>
                  </div>

                  <div className="reviews-list">
                    {reviewsList.map((rev) => (
                      <div key={rev.id} className="review-item-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginBottom: '6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <strong style={{ color: 'var(--ink)', fontSize: '15px' }}>{rev.author}</strong>
                            {rev.verified && (
                              <span style={{ fontSize: '12px', color: 'var(--mint)', fontWeight: 700 }}>✓ Đã mua tại tiệm</span>
                            )}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{rev.date}</span>
                            {user?.role === 'admin' && (
                              <button
                                type="button"
                                onClick={() => handleAdminDeleteReview(rev.id)}
                                style={{ fontSize: '11.5px', fontWeight: 700, color: '#DC2626', background: '#FEF2F2', padding: '2px 8px', borderRadius: '6px' }}
                              >
                                Xóa
                              </button>
                            )}
                          </div>
                        </div>
                        <div style={{ color: '#D97706', fontSize: '14px', marginBottom: '6px' }}>
                          {'★'.repeat(rev.stars || 5)}{'☆'.repeat(5 - (rev.stars || 5))}
                        </div>
                        <p style={{ fontSize: '14.5px', color: 'var(--ink-2)', lineHeight: 1.6 }}>{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Write a review form */}
                <form onSubmit={handleReviewSubmit} className="review-write-card">
                  <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>Viết đánh giá hoặc đặt câu hỏi</h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--muted)', marginBottom: '16px' }}>
                    Chia sẻ cảm nhận khi bóc hộp hoặc hỏi shop về bộ sưu tập này nhé!
                  </p>

                  {reviewSubmitted && (
                    <div role="status" style={{ padding: '10px 12px', borderRadius: '8px', background: '#DCFCE7', color: '#166534', fontSize: '13.5px', fontWeight: 600, marginBottom: '12px' }}>
                      ✓ Cảm ơn bạn! Đánh giá của bạn đã được hiển thị ngay bên cạnh.
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="review-author">Tên hoặc biệt danh *</label>
                    <input
                      id="review-author"
                      type="text"
                      required
                      placeholder="Ví dụ: Minh Thư (Cầu Giấy)"
                      value={reviewForm.author}
                      onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Đánh giá của bạn ({reviewForm.stars} sao)</label>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewForm({ ...reviewForm, stars: star })}
                          aria-label={`Chọn ${star} sao`}
                          style={{
                            fontSize: '24px',
                            color: star <= reviewForm.stars ? '#F59E0B' : '#CBD5E1',
                            lineHeight: 1,
                            padding: '2px',
                          }}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="review-comment">Nội dung nhận xét / câu hỏi *</label>
                    <textarea
                      id="review-comment"
                      rows="3"
                      required
                      placeholder="Chia sẻ trải nghiệm giao hàng, độ nét mô hình hoặc hỏi thêm về combo..."
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                    Gửi đánh giá ngay
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: 'var(--space-md)' }}>Chính sách giao hàng Hà Nội</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <p>• <strong>Khu vực giao hàng:</strong> Shop hiện tại <strong>chỉ nhận giao hàng trong khu vực nội thành Hà Nội</strong>.</p>
                  <p>• <strong>Phí vận chuyển:</strong> <strong>HOÀN TOÀN MIỄN PHÍ (FREESHIP 100%)</strong> cho tất cả các đơn hàng.</p>
                  <p>• <strong>Thời gian giao:</strong> Giao nhanh trong vòng 2 - 4 tiếng hoặc trong ngày theo yêu cầu.</p>
                  <p>• <strong>Kiểm tra hàng:</strong> Được kiểm tra kiện hàng bên ngoài trước khi thanh toán COD.</p>
                  <p>• <strong>Chính sách đổi trả:</strong> Đổi mới nếu hộp bị bể vỡ do vận chuyển.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section style={{ marginTop: 'var(--space-4xl)' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', marginBottom: 'var(--space-lg)' }}>
            Có Thể Bạn Cũng Thích
          </h2>
          <div className="product-grid">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <RecentlyViewedStrip excludeId={product.id} />
      </div>

      {/* Mobile Sticky Buy Bar */}
      <div className="mobile-buy-bar">
        {stock <= 0 ? (
          <button
            type="button"
            className="btn btn-secondary"
            disabled
            style={{ width: '100%', opacity: 0.6, cursor: 'not-allowed', fontWeight: '700' }}
          >
            Tạm hết hàng
          </button>
        ) : (
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleAddToCart}
            >
              Thêm vào giỏ
            </button>
            <button
              type="button"
              className="btn btn-buy"
              onClick={handleBuyNow}
            >
              Mua ngay ({formatPrice(getPackPrice())})
            </button>
          </>
        )}
      </div>
    </div>
  );
}
