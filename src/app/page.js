'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products, categories, unboxReviews } from '@/data/products';

export default function Home() {
  // Mystery box simulator state
  const [unboxing, setUnboxing] = useState(false);
  const [unboxResult, setUnboxResult] = useState(null);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState(null);

  // Category filter for the showcase
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const simulateUnbox = () => {
    if (unboxing) return;
    setUnboxing(true);
    setUnboxResult(null);

    setTimeout(() => {
      const samplePulls = [
        {
          name: '🏮 THẦN TÀI MẠ VÀNG ÁNH KIM (SECRET HIẾM!)',
          rarity: 'SECRET SIÊU HIẾM (Tỉ lệ 5%)',
          quote: 'Vía tài lộc ngập tràn! Bạn vừa bóc trúng mẫu Thần Tài mạ ánh kim đón may mắn cả năm! 💰🏮',
          color: 'var(--accent-pink)',
        },
        {
          name: '🍊 CAPYBARA ĐỘI CAM TẮM BỒN PASTEL',
          rarity: 'RARE ĐẶC BIỆT (Tỉ lệ 25%)',
          quote: 'Cưng xỉu luôn! Chú chuột Capybara thư thái ngâm mình trong bồn nước ấm! 🍊🛁',
          color: 'var(--accent-yellow)',
        },
        {
          name: '🦊 CÁO NICK WILDE & THỎ JUDY HOPPS',
          rarity: 'COMMON ĐÁNG YÊU (Tỉ lệ 70%)',
          quote: 'Bộ đôi cảnh sát Zootopia siêu ngầu, chi tiết đúc sắc nét từng milimet! 🦊🚔',
          color: 'var(--accent-green)',
        },
        {
          name: '🤪 MEME BRAINROT SKIBIDI SIGMA',
          rarity: 'RARE TRENDY',
          quote: 'Cười nghiêng ngả! Mô hình meme độc lạ khiến cả lớp/văn phòng cười rũ rượi! 😂✨',
          color: 'var(--cta-primary)',
        }
      ];
      const randomItem = samplePulls[Math.floor(Math.random() * samplePulls.length)];
      setUnboxResult(randomItem);
      setUnboxing(false);
    }, 1200);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Túi mù có bị shop chọn trước mẫu đẹp rồi mới gửi không?",
      a: "Hoàn toàn KHÔNG! BÓC LÀ MÊ cam kết 100% túi mù và hộp mù đều nhập trực tiếp từ nhà sản xuất, nguyên vẹn seal nilon và tem niêm phong. Chúng tôi tuyệt đối không rạch đáy túi, không soi đèn pin kiểm tra. Sự hồi hộp và bất ngờ của bạn là tôn chỉ số 1 của shop!"
    },
    {
      q: "Nếu mua nhiều túi trong cùng một đơn thì có bị trùng mẫu không?",
      a: "Nếu bạn mua túi lẻ cùng một bộ, shop sẽ bốc ngẫu nhiên từ cùng một box lớn (chưa qua khui) nên xác suất trùng rất thấp. Nếu bạn muốn chắc chắn không trùng mẫu và muốn có cơ hội trúng bản Secret, hãy chọn phân loại 'Mua nguyên hộp (Box Set)' nhé!"
    },
    {
      q: "Thời gian giao hàng mất bao lâu? Có được kiểm hàng không?",
      a: "Đơn hàng nội thành Hà Nội & TP.HCM có thể giao hỏa tốc trong 2-4 giờ. Các tỉnh thành khác thường nhận trong 1-3 ngày làm việc. Quý khách được quyền kiểm tra tình trạng nguyên vẹn của kiện hàng (hộp carton, tem niêm phong bọc chống sốc) trước khi thanh toán COD."
    },
    {
      q: "Chính sách đổi trả khi phát sinh lỗi như thế nào?",
      a: "Vì đặc thù là hàng túi mù bí mật, shop không hỗ trợ đổi trả nếu bạn chỉ không thích mẫu vừa bóc ra. Tuy nhiên, shop bảo hành 1 đổi 1 hoặc hoàn tiền ngay trong 48h nếu: figure bên trong bị gãy vỡ do sản xuất, hoặc túi giao tới bị rách/thủng trước khi bạn mở (vui lòng quay clip unbox liền mạch để được hỗ trợ nhanh nhất)."
    },
    {
      q: "Tôi có cần tạo tài khoản để mua hàng không?",
      a: "Không cần! Bạn có thể đặt hàng nhanh chóng với chế độ Khách (Guest Checkout) chỉ trong 30 giây. Sau khi đặt, bạn có thể tra cứu hành trình đơn hàng bằng số điện thoại bất cứ lúc nào."
    }
  ];

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(124, 77, 255, 0.1)', borderRadius: 'var(--radius-full)', color: 'var(--cta-primary)', fontWeight: '700', fontSize: '13px', marginBottom: 'var(--space-md)' }}>
                <span>✨</span> ĐỒNG GIÁ 19.000đ/HỘP • 100% NGUYÊN SEAL NIÊM PHONG
              </div>
              <h1 className="hero-title">
                BÓC LÀ MÊ – <span className="highlight">Bí Mật Từng Giây</span>, Càng Bóc Càng Nghiện!
              </h1>
              <p className="hero-subtitle">
                Thế giới hộp mù blindbox Capybara, Zootopia, Meme Brainrot và Thần Tài đồng giá 19K. Hồi hộp từng cú xé bao bì, bên trong có gì? Chỉ bạn mới biết!
              </p>
              <div className="hero-ctas">
                <Link href="/san-pham" className="btn btn-primary btn-lg" id="hero-cta-shop">
                  <span>🛍️</span> Mua ngay 19K/Hộp
                </Link>
                <Link href="/goc-boc-tui" className="btn btn-secondary btn-lg" id="hero-cta-unbox">
                  <span>📸</span> Xem góc bóc túi
                </Link>
              </div>
              <div className="hero-trust">
                <span><span className="check">✓</span> 100% Nguyên seal</span>
                <span><span className="check">✓</span> Ship hỏa tốc toàn quốc</span>
                <span><span className="check">✓</span> Không cần tạo tài khoản</span>
              </div>
            </div>

            <div className="hero-image">
              <Image
                src="/images/product-capybara-display.jpg"
                alt="Bộ sưu tập túi mù blind bag Bóc Là Mê"
                width={560}
                height={460}
                priority
                style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Bar */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <div className="trust-icon">🔒</div>
              <div className="trust-label">Nguyên Seal Niêm Phong</div>
              <div className="trust-desc">Không soi đèn, không rạch đáy túi</div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">⚡</div>
              <div className="trust-label">Giao Nhanh 2 - 4H</div>
              <div className="trust-desc">Đóng gói 3 lớp bóng khí siêu êm</div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">🎲</div>
              <div className="trust-label">Tỉ Lệ Thật 100%</div>
              <div className="trust-desc">Cơ hội trúng Secret công bằng cho mọi đơn</div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">🛡️</div>
              <div className="trust-label">Đổi Trả 48H Uy Tín</div>
              <div className="trust-desc">Bảo hành nếu lỗi gãy vỡ từ nhà máy</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Mystery Box Simulator: Bóc Thử Vận May */}
      <section className="section" style={{ background: 'linear-gradient(180deg, var(--bg-primary) 0%, #FFF2E2 100%)', padding: 'var(--space-2xl) 0' }}>
        <div className="container">
          <div className="mystery-box" style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', background: '#FFFFFF', padding: 'var(--space-2xl) var(--space-xl)', boxShadow: 'var(--shadow-md)', borderRadius: 'var(--radius-xl)' }}>
            <div style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(255, 92, 154, 0.1)', color: 'var(--accent-pink)', fontWeight: '700', borderRadius: 'var(--radius-full)', fontSize: '13px', marginBottom: '8px' }}>
              🎮 MINI GAME VUI TƯƠI
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', marginBottom: '8px', color: 'var(--text-primary)' }}>
              Thử Vận May – Bóc Túi Mù Ảo Ngay!
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: 'var(--space-lg)', maxWidth: '520px', margin: '0 auto var(--space-lg)' }}>
              Bấm vào chiếc túi bí ẩn bên dưới để xem hôm nay bạn sẽ mang về điều bất ngờ gì!
            </p>

            <div style={{ position: 'relative', display: 'inline-block', marginBottom: 'var(--space-lg)' }}>
              <div
                onClick={simulateUnbox}
                style={{
                  width: '130px',
                  height: '160px',
                  margin: '0 auto',
                  background: 'linear-gradient(135deg, #7C4DFF, #FF5C9A)',
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: unboxing ? 'wait' : 'pointer',
                  boxShadow: '0 8px 24px rgba(124, 77, 255, 0.3)',
                  transform: unboxing ? 'scale(1.05) rotate(-3deg)' : 'scale(1)',
                  transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  border: '3px solid #FFF',
                  userSelect: 'none',
                }}
                title="Bấm để bóc túi thử!"
              >
                <span style={{ fontSize: '48px', animation: unboxing ? 'spin 0.5s infinite linear' : 'none' }}>
                  {unboxing ? '🌀' : '🎁'}
                </span>
                <span style={{ color: '#FFF', fontWeight: '800', fontSize: '14px', marginTop: '8px', fontFamily: 'var(--font-heading)' }}>
                  {unboxing ? 'Đang bóc...' : 'BÓC THỬ'}
                </span>
              </div>
            </div>

            {unboxResult && (
              <div style={{
                background: 'rgba(124, 77, 255, 0.05)',
                border: '2px dashed var(--cta-primary)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-md) var(--space-lg)',
                maxWidth: '540px',
                margin: '0 auto var(--space-md)',
                animation: 'float 0.4s ease',
              }}>
                <div style={{ color: unboxResult.color, fontWeight: '800', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
                  {unboxResult.rarity}
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>
                  {unboxResult.name}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                  "{unboxResult.quote}"
                </div>
              </div>
            )}

            <div>
              <button
                type="button"
                onClick={simulateUnbox}
                disabled={unboxing}
                className="btn btn-primary"
                id="btn-simulate-unbox"
              >
                {unboxing ? '✨ Đang mở túi hồi hộp...' : '🎲 Bóc thử túi khác'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Category Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Khám Phá Theo Hội Sở Thích</h2>
            <p className="section-subtitle">
              Bạn thuộc hệ thích figure dễ thương, phụ kiện đeo balo hay thử vận may túi tiết kiệm?
            </p>
          </div>

          <div className="category-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/san-pham?category=${cat.id}`}
                className={`category-card ${cat.color}`}
              >
                <div className="cat-emoji">{cat.emoji}</div>
                <div className="cat-name">{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Hot & Featured Products */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(255, 92, 154, 0.1)', color: 'var(--accent-pink)', fontWeight: '700', borderRadius: 'var(--radius-full)', fontSize: '13px', marginBottom: '8px' }}>
              🔥 ĐANG CHÁY HÀNG NHANH
            </div>
            <h2 className="section-title">Bộ Sưu Tập Đang Hot Nhất</h2>
            <p className="section-subtitle">
              Các mẫu túi mù được săn lùng nhiều nhất tuần qua. Số lượng còn rất ít, bóc ngay kẻo lỡ!
            </p>

            {/* Quick Filter buttons */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: 'var(--space-md)' }}>
              <button
                onClick={() => setSelectedCategory('all')}
                className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-outline'}`}
              >
                Tất cả ({products.length})
              </button>
              {categories.map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`btn btn-sm ${selectedCategory === c.id ? 'btn-primary' : 'btn-outline'}`}
                >
                  {c.emoji} {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <Link href="/san-pham" className="btn btn-outline btn-lg" id="view-all-products-btn">
              Xem tất cả sản phẩm ({products.length} bộ sưu tập) →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Secret & Rarity Rates Banner */}
      <section className="section">
        <div className="container">
          <div className="secret-banner">
            <h2 className="secret-title">
              Bí Mật Tỉ Lệ Xuất Hiện – Minh Bạch 100%
            </h2>
            <p style={{ maxWidth: '640px', margin: '0 auto var(--space-xl)', fontSize: '16px', opacity: 0.9 }}>
              Mỗi chiếc túi mù tại BÓC LÀ MÊ đều tuân thủ chính xác xác suất từ xưởng sản xuất gốc. Không có bất kỳ sự can thiệp thủ công nào!
            </p>

            <div className="rarity-grid">
              <div className="rarity-item rarity-common">
                <div className="rarity-label">Bản Phổ Thông (Common)</div>
                <div className="rarity-value">70%</div>
                <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>Dễ gặp, thiết kế tinh xảo</div>
              </div>
              <div className="rarity-item rarity-rare">
                <div className="rarity-label">Bản Đặc Biệt (Rare)</div>
                <div className="rarity-value">25%</div>
                <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>Hiệu ứng nhũ bóng lấp lánh</div>
              </div>
              <div className="rarity-item rarity-secret">
                <div className="rarity-label">Bản Ẩn (Secret Rực Rỡ)</div>
                <div className="rarity-value">5%</div>
                <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>Cực hiếm, giá trị sưu tầm cao</div>
              </div>
            </div>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-full)', fontSize: '14px', fontWeight: '600' }}>
              <span>💡</span> Mẹo: Mua nguyên hộp (Box Set) giúp tăng gấp 2 lần xác suất bóc trúng Secret!
            </div>
          </div>
        </div>
      </section>

      {/* 7. 3 Bước Đơn Giản Để Bóc Mê */}
      <section className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Chỉ 3 Bước Để Trải Nghiệm Cảm Giác "Bóc Mê"</h2>
            <p className="section-subtitle">
              Không rườm rà, đặt hàng siêu tốc trong 30 giây mà không cần tạo tài khoản!
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Chọn Hộp Mù Bí Ẩn</h3>
              <p className="step-desc">
                Chọn bộ sưu tập bạn yêu thích: Capybara (SP01), Zootopia (SP02), Meme Brainrot (SP03) hoặc Thần Tài (SP04) với giá chỉ 19.000đ/Hộp.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Nhận Hộp Niêm Phong</h3>
              <p className="step-desc">
                Shop đóng gói kín đáo 3 lớp chống sốc, giữ nguyên tem seal bí mật. Giao tận tay bạn qua bưu tá hỏa tốc.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Tự Tay Xé Túi & Bất Ngờ</h3>
              <p className="step-desc">
                Khoảnh khắc tim đập thình thịch khi xé miệng túi! Chiêm ngưỡng figure độc đáo và khoe ngay với cộng đồng.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Unbox Community Gallery */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(43, 196, 168, 0.1)', color: 'var(--accent-green)', fontWeight: '700', borderRadius: 'var(--radius-full)', fontSize: '13px', marginBottom: '8px' }}>
              📸 NGƯỜI THẬT VIỆC THẬT
            </div>
            <h2 className="section-title">Góc Bóc Túi Của Hội Bóc Mê</h2>
            <p className="section-subtitle">
              Những hình ảnh bóc túi và cảm xúc vỡ òa khi trúng hình Secret từ khách hàng thân yêu!
            </p>
          </div>

          <div className="unbox-grid">
            {unboxReviews.slice(0, 6).map((rev) => (
              <div key={rev.id} className="unbox-card">
                <div className="unbox-image">
                  <Image
                    src={rev.image}
                    alt={`Review từ ${rev.user}`}
                    width={350}
                    height={350}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="unbox-info">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="unbox-user">{rev.user}</div>
                    <span style={{ fontSize: '12px', color: 'var(--accent-green)', fontWeight: '600' }}>✓ Đã xác thực</span>
                  </div>
                  <div className="unbox-stars">{'★'.repeat(rev.stars)}</div>
                  <p className="unbox-desc">"{rev.text}"</p>
                  <span className="unbox-tag">{rev.tag}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <Link href="/goc-boc-tui" className="btn btn-secondary btn-lg">
              Xem thêm góc bóc túi & Gửi ảnh của bạn →
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ Accordion */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border-light)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header">
            <h2 className="section-title">Câu Hỏi Thường Gặp</h2>
            <p className="section-subtitle">
              Tất cả những điều bạn băn khoăn về quy cách đóng gói, giao nhận và tính ngẫu nhiên của túi mù.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`accordion ${openFaq === idx ? 'open' : ''}`}>
                <button
                  type="button"
                  className="accordion-header"
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{faq.q}</span>
                  <span className="accordion-icon">▼</span>
                </button>
                <div className="accordion-body">
                  <div className="accordion-content">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Newsletter */}
      <section className="section">
        <div className="container">
          <div className="newsletter">
            <h2 className="newsletter-title">Đừng Bỏ Lỡ Đợt Túi Mù Giới Hạn!</h2>
            <p className="newsletter-desc">
              Nhận thông báo sớm nhất ngay khi có bộ sưu tập mới hoặc đợt xả kho săn Secret!
            </p>
            <form
              className="newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Cảm ơn bạn đã đăng ký! Shop sẽ gửi thông báo đợt túi mù mới sớm nhất qua email/SĐT.');
              }}
            >
              <input
                type="text"
                placeholder="Nhập email hoặc số điện thoại của bạn..."
                required
              />
              <button type="submit" className="btn btn-primary">
                Đăng ký ngay
              </button>
            </form>
            <p className="newsletter-privacy">
              🔒 Chúng tôi cam kết không spam. Bạn có thể hủy nhận bất cứ lúc nào.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
