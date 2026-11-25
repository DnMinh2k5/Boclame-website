'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import NewsletterSection from '@/components/NewsletterSection';
import { products, categories, formatPrice } from '@/data/products';

const PROMO_VOUCHERS = [
  { code: 'BOCLAME10', badge: 'Giảm 10%', desc: 'Áp dụng cho mọi đơn hàng hộp mù' },
  { code: 'BOCLAME20K', badge: 'Giảm 20k', desc: 'Tặng riêng khách gửi ảnh tại Góc Unbox' },
  { code: 'FREESHIP', badge: '0đ ship', desc: 'Freeship hỏa tốc 2–4h nội thành Hà Nội' },
];

const SPECIMEN_TONES = {
  capybara: 'specimen-tone-sand',
  brainrot: 'specimen-tone-sage',
  thantai: 'specimen-tone-rose',
};

const PROCESS_TILES = [
  {
    key: 'choose',
    sizeClass: 'grow-tile-sm',
    image: '/images/products/capy-1.jpg',
    alt: 'Mô hình Capybara trong bộ sưu tập hộp mù Bóc Là Mê',
    title: 'Chọn hộp và quy cách',
    desc: 'Chọn bộ sưu tập yêu thích từ 9k/hộp lẻ hoặc combo 3, 6 và nguyên set 24 hộp tiết kiệm.',
  },
  {
    key: 'pack',
    sizeClass: 'grow-tile-md',
    image: '/images/products/brainrot-1.jpg',
    alt: 'Mô hình Meme Brainrot nguyên seal đóng gói cẩn thận',
    title: 'Đóng gói 3 lớp, freeship 2–4h',
    desc: 'Bọc bóng khí chống sốc trong hộp carton cứng, giao hỏa tốc miễn phí mọi quận nội thành Hà Nội.',
  },
  {
    key: 'unbox',
    sizeClass: 'grow-tile-lg',
    image: '/images/products/thantai-1.jpg',
    alt: 'Mô hình Thần Tài mạ ánh kim mở trực tiếp từ hộp mù',
    title: 'Kiểm hàng và tự tay bóc seal',
    desc: 'Đồng kiểm kiện hàng trước khi thanh toán COD và tận hưởng trọn vẹn khoảnh khắc khui mẫu ngẫu nhiên.',
  },
];

const HOME_FAQS = [
  {
    q: 'Hộp mù tại Bóc Là Mê có bị soi đèn hay cân chọn mẫu Secret không?',
    a: 'Tuyệt đối không. 100% hộp và túi mù đều giữ nguyên seal niêm phong từ xưởng, bốc ngẫu nhiên khi đóng đơn để đảm bảo xác suất trúng mẫu hiếm công bằng nhất.',
  },
  {
    q: 'Shop có giao hàng ngoài khu vực Hà Nội không?',
    a: 'Hiện tại Bóc Là Mê phục vụ riêng nội thành Hà Nội nhằm đảm bảo giao nhanh hỏa tốc trong 2–4 giờ và miễn phí vận chuyển 100% cho mọi đơn hàng.',
  },
  {
    q: 'Phí giao hàng tại Hà Nội được tính như thế nào?',
    a: 'Miễn phí vận chuyển (Freeship 100%) cho toàn bộ đơn hàng nội thành Hà Nội, không giới hạn giá trị tối thiểu và không cần nhập mã giảm giá.',
  },
  {
    q: 'Tôi có được kiểm tra kiện hàng trước khi thanh toán không?',
    a: 'Có. Bạn được kiểm tra tình trạng nguyên vẹn của thùng carton và tem niêm phong bên ngoài trước khi thanh toán tiền mặt (COD).',
  },
  {
    q: 'Chính sách đổi trả nếu hộp hoặc mô hình bị hư hại khi vận chuyển?',
    a: 'Shop hỗ trợ đổi mới 1-1 miễn phí trong 48 giờ nếu sản phẩm bị bể vỡ do vận chuyển hoặc lỗi kỹ thuật từ xưởng (chỉ cần có video khui kiện hàng).',
  },
];

export default function Home() {
  const [activeSpecimenIdx, setActiveSpecimenIdx] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedCode, setCopiedCode] = useState('');

  const handleCopyVoucher = (code) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(''), 2000);
    }
  };

  const activeSpecimen = products[activeSpecimenIdx] || products[0];
  const activeTone = SPECIMEN_TONES[activeSpecimen.category] || 'specimen-tone-frost';

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return;

    const reveal = (el) => {
      el.setAttribute('data-revealed', '1');
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );

    els.forEach((el) => {
      if (el.getAttribute('data-revealed') === '1') return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        reveal(el);
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      {/* 1. HERO – The Specimen Catalogue with Interactive Live Previewer */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-title">
                Hộp Mù Blind Box Mini Hà Nội
              </h1>
              <p className="hero-subtitle">
                Tiệm mô hình hộp mù nguyên seal từ xưởng — Meme Brainrot 9k, Capybara 15k, Thần Tài 20k. Giao hỏa tốc 2–4h, freeship toàn bộ nội thành Hà Nội.
              </p>
              <div className="hero-ctas">
                <Link href="/san-pham" className="btn btn-primary btn-lg" id="hero-cta-shop">
                  Xem tất cả mẫu từ 9k
                </Link>
                <Link href="/ve-chung-toi" className="btn btn-secondary btn-lg" id="hero-cta-story">
                  Câu chuyện thương hiệu
                </Link>
              </div>
              <div className="hero-facts">
                <span>100% nguyên seal từ xưởng</span>
                <span>Freeship nội thành Hà Nội</span>
                <span>Đồng kiểm trước khi thanh toán</span>
              </div>
            </div>

            <div className="hero-specimen-stage" aria-label="Xem nhanh bộ sưu tập hộp mù">
              <div className={`specimen-frame ${activeTone}`}>
                <div className="specimen-frame-media">
                  <Image
                    key={activeSpecimen.id}
                    src={activeSpecimen.image}
                    alt={activeSpecimen.name}
                    width={540}
                    height={540}
                    priority
                  />
                </div>
                <div className="specimen-caption-row">
                  <div>
                    <div className="specimen-caption-name">{activeSpecimen.shortName || activeSpecimen.name}</div>
                    <div className="specimen-caption-meta">
                      {formatPrice(activeSpecimen.price)}/{activeSpecimen.unit || 'Hộp'} · {activeSpecimen.models} mẫu thường + {activeSpecimen.secretModels} Secret
                    </div>
                  </div>
                  <Link href={`/san-pham/${activeSpecimen.slug}`} className="specimen-caption-link">
                    Xem chi tiết →
                  </Link>
                </div>
              </div>

              <div className="specimen-tabs" role="tablist" aria-label="Chọn bộ sưu tập xem trước">
                {products.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSpecimenIdx === idx}
                    className={`specimen-tab ${activeSpecimenIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveSpecimenIdx(idx)}
                  >
                    <span className="specimen-tab-name">{item.shortName?.replace('Hộp mù ', '') || item.name}</span>
                    <span className="specimen-tab-price">{formatPrice(item.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CÂU CHUYỆN THƯƠNG HIỆU – Pinned Story (Dealt Signature Motion) */}
      <section className="section section-white" id="cau-chuyen-thuong-hieu">
        <div className="container">
          <div className="story-grid">
            <div className="story-sticky" data-reveal>
              <h2 className="section-title">
                Câu chuyện thương hiệu Bóc Là Mê
              </h2>
              <p className="section-subtitle">
                Ra đời tại Hà Nội để giữ trọn niềm vui bất ngờ thuần khiết của hộp mù — nơi mọi khách hàng đều có cơ hội mở trúng mẫu hiếm công bằng như nhau.
              </p>

              <blockquote className="story-quote">
                “Nếu không thể đảm bảo một hộp mù nguyên vẹn và ngẫu nhiên tuyệt đối, chúng tôi thà không bán chiếc hộp đó.”
              </blockquote>

              <div className="story-metrics">
                <div>
                  <div className="story-metric-value">100%</div>
                  <div className="story-metric-label">Nguyên seal từ xưởng</div>
                </div>
                <div>
                  <div className="story-metric-value">0đ</div>
                  <div className="story-metric-label">Phí ship nội thành Hà Nội</div>
                </div>
                <div>
                  <div className="story-metric-value">2–4h</div>
                  <div className="story-metric-label">Giao hỏa tốc trong ngày</div>
                </div>
                <div>
                  <div className="story-metric-value">48h</div>
                  <div className="story-metric-label">Đổi mới 1-1 nếu lỗi vận chuyển</div>
                </div>
              </div>

              <Link href="/ve-chung-toi" className="story-link">
                Đọc trọn vẹn câu chuyện &amp; sứ mệnh →
              </Link>
            </div>

            <div className="story-chapters">
              <div className="story-chapter" data-reveal style={{ '--delay': '0ms' }}>
                <h3>Khởi nguồn từ sự minh bạch khi bóc hộp</h3>
                <p>
                  Chúng tôi bắt đầu chơi blindbox mini từ những ngày phong trào mới nhen nhóm tại Hà Nội. Thế nhưng sự hồi hộp ấy thường bị phá hỏng bởi tình trạng soi đèn, cân tiểu ly rút sạch mẫu Secret trước khi đến tay người mua. Bóc Là Mê ra đời để chấm dứt điều đó: mọi hộp đều giữ nguyên tem xưởng, bốc ngẫu nhiên hoàn toàn khi đóng đơn.
                </p>
              </div>

              <div className="story-chapter" data-reveal style={{ '--delay': '80ms' }}>
                <h3>Sứ mệnh: Giá thực từ 9k để ai cũng có thể chơi</h3>
                <p>
                  Sưu tầm mô hình không cần phải đắt đỏ. Từ 9.000đ cho một hộp Meme Brainrot hay 15.000đ cho Capybara, học sinh, sinh viên và dân văn phòng đều có thể tự thưởng một chút bất ngờ mỗi ngày mà không phải lo lắng về phí vận chuyển.
                </p>
              </div>

              <div className="story-chapter" data-reveal style={{ '--delay': '160ms' }}>
                <h3>Bốn nguyên tắc vận hành của tiệm</h3>
                <div className="story-promises">
                  <div className="story-promise-item">
                    <strong>Không soi, không cân, không tráo</strong>
                    <span>Mỗi kiện hàng rời kho trong tình trạng nguyên seal tuyệt đối từ nhà sản xuất.</span>
                  </div>
                  <div className="story-promise-item">
                    <strong>Đóng gói 3 lớp chống sốc</strong>
                    <span>Quấn màng bóng khí kỹ càng trong hộp carton cứng để góc hộp không móp méo.</span>
                  </div>
                  <div className="story-promise-item">
                    <strong>Chỉ giao Hà Nội để freeship 100%</strong>
                    <span>Tập trung đội ngũ giao nhanh nội thành 2–4h, miễn phí ship không cần điều kiện.</span>
                  </div>
                  <div className="story-promise-item">
                    <strong>Bảo vệ quyền lợi trong 48 giờ</strong>
                    <span>Được đồng kiểm trước khi trả COD và đổi mới 1-1 ngay nếu có hư hại vận chuyển.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DANH MỤC MẪU HỘP MÙ – Specimen Catalogue Grid */}
      <section className="section" id="danh-muc-san-pham">
        <div className="container">
          {/* Promo Campaign Voucher Strip */}
          <div className="promo-voucher-strip" data-reveal aria-label="Ưu đãi đang áp dụng">
            <div className="promo-voucher-intro">
              <span className="promo-kicker">Ưu đãi chiến dịch</span>
              <strong>Nhập mã ngay ở bước thanh toán để nhận thêm chiết khấu</strong>
            </div>
            <div className="promo-voucher-list">
              {PROMO_VOUCHERS.map((v) => (
                <div key={v.code} className="promo-voucher-chip">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <code className="promo-code">{v.code}</code>
                      <span className="promo-badge">{v.badge}</span>
                    </div>
                    <span className="promo-desc">{v.desc}</span>
                  </div>
                  <button
                    type="button"
                    className="promo-copy-btn"
                    onClick={() => handleCopyVoucher(v.code)}
                  >
                    {copiedCode === v.code ? 'Đã copy ✓' : 'Sao chép'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="section-header-row" data-reveal>
            <div>
              <h2 className="section-title">Các Mẫu Hộp Mù Đang Bán</h2>
              <p className="section-subtitle">
                Bán lẻ từ 9k/hộp, ưu đãi sâu khi chọn combo 3 hộp, combo 6 hộp hoặc nguyên set 24 hộp.
              </p>
            </div>

            <div className="filter-pills" role="group" aria-label="Lọc theo bộ sưu tập">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              >
                Tất cả ({products.length})
              </button>
              {categories.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`btn btn-sm ${selectedCategory === c.id ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div style={{ marginTop: '36px' }} data-reveal>
            <Link href="/san-pham" className="btn btn-outline btn-lg" id="view-all-products-btn">
              Xem toàn bộ cửa hàng →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. QUY TRÌNH ĐẶT HÀNG – Tiles That Grow (Dealt Blueprint) */}
      <section className="section section-white" id="cach-mua-hang">
        <div className="container">
          <div className="section-header" data-reveal>
            <h2 className="section-title">Đặt Hàng Trong 30 Giây</h2>
            <p className="section-subtitle">
              Không cần tạo tài khoản rườm rà — chọn mẫu, nhận hỏa tốc miễn phí ship tại Hà Nội và tự tay khui seal.
            </p>
          </div>

          <div className="grow-tiles-grid">
            {PROCESS_TILES.map((tile, idx) => (
              <div
                key={tile.key}
                className={`grow-tile ${tile.sizeClass}`}
                data-reveal
                style={{ '--delay': `${idx * 90}ms` }}
              >
                <div className="grow-tile-media">
                  <Image
                    src={tile.image}
                    alt={tile.alt}
                    width={420}
                    height={420}
                    loading="lazy"
                  />
                </div>
                <h3 className="grow-tile-title">{tile.title}</h3>
                <p className="grow-tile-desc">{tile.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CÂU HỎI THƯỜNG GẶP – Editorial Split + Smooth Accordion */}
      <section className="section" id="cau-hoi-thuong-gap">
        <div className="container">
          <div className="faq-split">
            <div className="faq-split-aside" data-reveal>
              <h2 className="section-title">Câu Hỏi Thường Gặp</h2>
              <p className="section-subtitle" style={{ marginBottom: '20px' }}>
                Những thông tin quan trọng về nguyên seal, giao hàng nội thành Hà Nội và bảo hành 1 đổi 1.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
                <Link href="/faq" className="story-link">
                  Xem toàn bộ trang FAQ →
                </Link>
                <Link href="/lien-he" className="story-link">
                  Liên hệ hỗ trợ trực tiếp →
                </Link>
              </div>
            </div>

            <div className="faq-list" data-reveal>
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`accordion ${isOpen ? 'open' : ''}`}
                  >
                    <button
                      type="button"
                      className="accordion-header"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <span className="accordion-icon" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>
                    <div className="accordion-body">
                      <div className="accordion-inner">
                        <div className="accordion-content">{faq.a}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. ĐĂNG KÝ NHẬN TIN & MÃ GIẢM GIÁ – Email Marketing */}
      <section className="section section-white" id="dang-ky-nhan-tin">
        <div className="container" data-reveal>
          <NewsletterSection source="Trang chủ" />
        </div>
      </section>
    </div>
  );
}
