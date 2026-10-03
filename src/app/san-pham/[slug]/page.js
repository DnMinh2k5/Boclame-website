'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useInventory } from '@/context/InventoryContext';
import { products, formatPrice, badgeLabels, badgeClasses } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function ProductDetailPage({ params }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const { addItem } = useCart();
  const { stockByProduct } = useInventory();

  // Find product by slug or default to first product
  const product = products.find(p => p.slug === unwrappedParams.slug) || products[0];
  const stock = stockByProduct[product.id]?.stock ?? product.stock;
  const totalStock = stockByProduct[product.id]?.totalStock ?? product.totalStock;

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [packOption, setPackOption] = useState('single'); // single, combo3, boxset
  const [activeTab, setActiveTab] = useState('details'); // details, rarity, reviews, shipping

  // Calculate adjusted price based on pack option
  const getPackPrice = () => {
    if (packOption === 'combo3') {
      return Math.round(product.price * 3 * 0.95); // 5% discount
    }
    if (packOption === 'boxset') {
      return Math.round(product.price * 6 * 0.9); // 10% discount
    }
    return product.price;
  };

  const handleAddToCart = () => {
    const unitsPerPack = packOption === 'combo3' ? 3 : packOption === 'boxset' ? 6 : 1;
    if (stock <= 0 || quantity * unitsPerPack > stock) {
      alert(stock <= 0 ? 'Sản phẩm hiện đã hết hàng.' : `Kho hiện chỉ còn ${stock} ${product.unit || 'hộp'}. Vui lòng giảm số lượng.`);
      return;
    }
    const itemToAdd = {
      ...product,
      id: packOption === 'single' ? product.id : `${product.id}-${packOption}`,
      name: packOption === 'single'
        ? product.name
        : packOption === 'combo3'
          ? `${product.name} (Combo 3 túi)`
          : `${product.name} (Nguyên hộp Boxset)`,
      price: getPackPrice(),
      unitsPerPack,
      stock,
    };
    addItem(itemToAdd, quantity);
  };

  const handleBuyNow = () => {
    handleAddToCart();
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
            <div className="product-gallery-main">
              <Image
                src={product.images ? product.images[selectedImage] || product.image : product.image}
                alt={product.name}
                width={600}
                height={600}
                priority
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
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
                      alt={`Thumbnail ${idx + 1}`}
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
              <span style={{ fontSize: '28px' }}>🔒</span>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong>Niêm phong 100%:</strong> Túi mù được giữ kín trong bao bì bạc cách nhiệt, không soi đèn, bốc ngẫu nhiên bảo mật tuyệt đối.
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
              <span style={{ fontSize: '12px', fontWeight: '700', background: 'rgba(255, 92, 154, 0.15)', color: 'var(--accent-pink)', padding: '3px 8px', borderRadius: '4px' }}>
                ĐVT: {product.unit || 'Hộp'}
              </span>
              {product.badges && product.badges.map(b => (
                <span key={b} className={`badge ${badgeClasses[b] || 'badge-new'}`}>
                  {badgeLabels[b] || b}
                </span>
              ))}
            </div>

            <h1 className="product-detail-name">{product.name}</h1>
            <div className="product-detail-collection">
              Bộ sưu tập: <strong>{product.collection}</strong> • Thương hiệu: <strong>{product.brand}</strong>
            </div>

            {/* Price */}
            <div className="product-detail-price" style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span className="detail-price-current">
                {formatPrice(getPackPrice())}
              </span>
              <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '600' }}>
                /{packOption === 'single' ? (product.unit || 'Hộp') : (packOption === 'combo3' ? '3 Hộp' : '6 Hộp')}
              </span>
              {product.originalPrice && packOption === 'single' && (
                <span className="detail-price-original">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="price-vat-note">
              Đã bao gồm thuế • Miễn phí vận chuyển cho đơn từ 300.000đ
            </div>

            {/* Stock Level */}
            <div className="detail-stock">
              <div className={`detail-stock-text ${stock <= 10 ? 'low' : ''}`}>
                ⚡ {stock <= 0 ? 'Sản phẩm hiện đã hết hàng' : stock <= 10 ? `Chỉ còn ${stock} hộp trong kho!` : `Còn ${stock} hộp sẵn sàng giao ngay`}
              </div>
              <div className="stock-bar" style={{ height: '8px' }}>
                <div
                  className={`stock-bar-fill ${stock <= 10 ? 'low' : ''}`}
                  style={{ width: `${totalStock > 0 ? Math.min(100, (stock / totalStock) * 100) : 0}%` }}
                />
              </div>
            </div>

            {/* Pack Options */}
            <div style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', fontWeight: '600', fontSize: '14px', marginBottom: '8px' }}>
                Chọn quy cách mua:
              </label>
              <div className="buy-type-tabs">
                <div
                  className={`buy-type-tab ${packOption === 'single' ? 'active' : ''}`}
                  onClick={() => setPackOption('single')}
                >
                  <div>1 Hộp Mù</div>
                  <small style={{ color: 'var(--text-muted)' }}>Bóc nhẹ ví</small>
                </div>
                <div
                  className={`buy-type-tab ${packOption === 'combo3' ? 'active' : ''}`}
                  onClick={() => setPackOption('combo3')}
                >
                  <div>Combo 3 Hộp</div>
                  <small style={{ color: 'var(--accent-pink)', fontWeight: '700' }}>Giảm 5%</small>
                </div>
                <div
                  className={`buy-type-tab ${packOption === 'boxset' ? 'active' : ''}`}
                  onClick={() => setPackOption('boxset')}
                >
                  <div>Nguyên Thùng (6 Hộp)</div>
                  <small style={{ color: 'var(--cta-primary)', fontWeight: '700' }}>Không trùng mẫu</small>
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div className="qty-selector">
              <label>Số lượng:</label>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity(Math.min(Math.floor(stock / (packOption === 'combo3' ? 3 : packOption === 'boxset' ? 6 : 1)), quantity + 1))}
              >
                +
              </button>
            </div>

            {/* Action Buttons */}
            <div className="buy-buttons">
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={handleAddToCart}
                id="btn-add-to-cart"
                disabled={stock <= 0}
              >
                <span>🛒</span> Thêm vào giỏ
              </button>
              <button
                type="button"
                className="btn btn-buy btn-lg"
                onClick={handleBuyNow}
                id="btn-buy-now"
                disabled={stock <= 0}
              >
                <span>⚡</span> Mua ngay
              </button>
            </div>

            {/* Mystery Teaser */}
            <div className="mystery-box">
              <div className="mystery-title">
                <span>🔮</span> Bên trong có gì?
              </div>
              <ul className="mystery-list">
                <li>Bộ sưu tập có tổng cộng <strong>{product.models} mẫu thường</strong> và <strong>{product.secretModels} mẫu Secret ẩn</strong>.</li>
                <li>Tỉ lệ trúng Secret: <strong>{product.rarity ? product.rarity.secret : 5}%</strong> (khoảng 1 trên 24 túi).</li>
                <li>Kích thước mô hình: <strong>{product.size}</strong> bằng chất liệu {product.material}.</li>
                <li>Kèm theo thẻ sưu tầm (Collector card) chính hãng trong mỗi túi.</li>
              </ul>
              <div className="mystery-tip">
                🎁 Càng bóc nhiều, cơ hội hoàn thành cả bộ sưu tập càng cao!
              </div>
            </div>

            {/* Commitments */}
            <div className="commitments">
              <div className="commitment-item">
                <span className="commitment-check">✓</span>
                <span>Giao hàng hỏa tốc trong 2-4 giờ (Hà Nội & TP.HCM)</span>
              </div>
              <div className="commitment-item">
                <span className="commitment-check">✓</span>
                <span>Kiểm tra bao bì niêm phong trước khi thanh toán COD</span>
              </div>
              <div className="commitment-item">
                <span className="commitment-check">✓</span>
                <span>Bảo hành 1 đổi 1 trong 48h nếu sản phẩm lỗi từ nhà sản xuất</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs: Details, Rarity, Reviews, Shipping */}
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
              onClick={() => setActiveTab('rarity')}
              style={{
                padding: '12px 24px',
                fontFamily: 'var(--font-heading)',
                fontSize: '18px',
                fontWeight: '700',
                borderBottom: activeTab === 'rarity' ? '3px solid var(--cta-primary)' : '3px solid transparent',
                color: activeTab === 'rarity' ? 'var(--cta-primary)' : 'var(--text-secondary)',
                marginBottom: '-2px',
                cursor: 'pointer',
              }}
            >
              Bảng tỉ lệ rơi hình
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
              Đánh giá & Unbox ({product.reviews?.count || 120})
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
                <h3 style={{ fontSize: '20px', marginBottom: 'var(--space-md)' }}>Thông số kỹ thuật</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', maxWidth: '600px' }}>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Tên sản phẩm</td>
                      <td style={{ padding: '12px 0', fontWeight: '600' }}>{product.name}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Chất liệu</td>
                      <td style={{ padding: '12px 0', fontWeight: '600' }}>{product.material}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Kích thước figure</td>
                      <td style={{ padding: '12px 0', fontWeight: '600' }}>{product.size}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Số lượng mẫu</td>
                      <td style={{ padding: '12px 0', fontWeight: '600' }}>{product.models} mẫu thường + {product.secretModels} mẫu Secret</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Tình trạng</td>
                      <td style={{ padding: '12px 0', fontWeight: '600', color: 'var(--accent-green)' }}>Nguyên seal nilon và hộp carton</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'rarity' && (
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: 'var(--space-sm)' }}>Xác suất trúng figure theo từng cấp bậc</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                  Tỉ lệ được nhà sản xuất niêm phong bằng máy tự động trong dây chuyền đóng gói:
                </p>
                <div className="rarity-grid" style={{ justifyContent: 'flex-start' }}>
                  <div className="rarity-item rarity-common" style={{ background: 'var(--bg-primary)' }}>
                    <div className="rarity-label">Bản Thường (Common)</div>
                    <div className="rarity-value" style={{ color: 'var(--accent-green)' }}>{product.rarity?.common || 70}%</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Dễ trúng, thiết kế đầy màu sắc</div>
                  </div>
                  <div className="rarity-item rarity-rare" style={{ background: 'var(--bg-primary)' }}>
                    <div className="rarity-label">Bản Hiếm (Rare)</div>
                    <div className="rarity-value" style={{ color: 'var(--accent-orange)' }}>{product.rarity?.rare || 25}%</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Chi tiết phủ nhũ kim tuyến</div>
                  </div>
                  <div className="rarity-item rarity-secret" style={{ background: 'var(--bg-primary)' }}>
                    <div className="rarity-label">Bản Secret (Bí mật)</div>
                    <div className="rarity-value" style={{ color: 'var(--accent-pink)' }}>{product.rarity?.secret || 5}%</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Mẫu huyền thoại cực giá trị</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="reviews-summary">
                  <div className="reviews-avg">
                    <div className="reviews-avg-score">{product.reviews?.avg || 4.8}</div>
                    <div className="reviews-avg-stars">★★★★★</div>
                    <div className="reviews-avg-count">{product.reviews?.count || 120} đánh giá</div>
                  </div>
                  <div className="reviews-bars">
                    <div className="review-bar-row">
                      <span className="review-bar-label">5★</span>
                      <div className="review-bar-track"><div className="review-bar-fill" style={{ width: '85%' }}></div></div>
                      <span className="review-bar-count">85%</span>
                    </div>
                    <div className="review-bar-row">
                      <span className="review-bar-label">4★</span>
                      <div className="review-bar-track"><div className="review-bar-fill" style={{ width: '12%' }}></div></div>
                      <span className="review-bar-count">12%</span>
                    </div>
                    <div className="review-bar-row">
                      <span className="review-bar-label">3★</span>
                      <div className="review-bar-track"><div className="review-bar-fill" style={{ width: '3%' }}></div></div>
                      <span className="review-bar-count">3%</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  <div style={{ padding: 'var(--space-md)', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <strong>Trần Hoàng M.</strong>
                      <span style={{ color: 'var(--accent-yellow)' }}>★★★★★</span>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                      "Bóc đúng mẫu mình mong ước bấy lâu nay! Hàng đóng gói kỹ bọc xốp 3 lớp, không hề có dấu hiệu bị cạy mở trước. Cho shop 10 điểm uy tín!"
                    </p>
                  </div>
                  <div style={{ padding: 'var(--space-md)', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <strong>Nguyễn Thanh H.</strong>
                      <span style={{ color: 'var(--accent-yellow)' }}>★★★★★</span>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                      "Mình mua 3 túi thì ra 3 con khác nhau hoàn toàn. Sơn figure sắc sảo, cầm đầm tay lắm."
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: 'var(--space-md)' }}>Quy cách giao hàng & Chính sách đổi trả</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '15px', color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                  <li><strong>Đóng gói an toàn:</strong> 100% đơn hàng được bọc xốp bong bóng dày dặn và đựng trong hộp carton cứng để tránh móp méo khi vận chuyển.</li>
                  <li><strong>Hỏa tốc 2 - 4h:</strong> Áp dụng cho các quận nội thành Hà Nội và TP.HCM.</li>
                  <li><strong>Chính sách đổi trả trong 48h:</strong> Vì tính chất bảo mật của túi mù ngẫu nhiên, shop chỉ nhận đổi trả 1-1 nếu figure bên trong bị gãy hoặc lỗi do nhà sản xuất (quý khách vui lòng quay clip unbox liền mạch không ngắt quãng).</li>
                </ul>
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
      </div>

      {/* Mobile Sticky Buy Bar */}
      <div className="mobile-buy-bar">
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
      </div>
    </div>
  );
}
