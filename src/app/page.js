'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { products, categories, unboxReviews } from '@/data/products';

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Shop có giao hàng ngoài Hà Nội không?",
      a: "Hiện tại shop chỉ nhận giao hàng tại khu vực nội thành Hà Nội để đảm bảo thời gian giao nhanh trong ngày và miễn phí ship 100% cho mọi đơn hàng."
    },
    {
      q: "Hộp mù có bị bóc hoặc soi trước không?",
      a: "Shop cam kết 100% các hộp đều nguyên seal niêm phong từ xưởng, không bóc trước, không soi đèn chọn mẫu. Bạn tự tay bóc seal hoàn toàn."
    },
    {
      q: "Phí ship tại Hà Nội tính thế nào?",
      a: "Miễn phí vận chuyển (Freeship 100%) cho tất cả đơn hàng tại Hà Nội, không phân biệt giá trị đơn."
    },
    {
      q: "Có được kiểm tra hàng khi nhận không?",
      a: "Có, bạn được kiểm tra tình trạng nguyên vẹn của kiện hàng và tem niêm phong bên ngoài trước khi thanh toán tiền mặt (COD)."
    },
    {
      q: "Chính sách đổi trả nếu hộp bị hỏng khi giao?",
      a: "Nếu hộp hoặc mô hình bên trong bị bể vỡ do vận chuyển, bạn chỉ cần liên hệ shop để được hỗ trợ đổi mới ngay lập tức."
    }
  ];

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-content">
              <div className="hero-badge-pill">
                <span className="badge-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-green)', display: 'inline-block' }}></span>
                <span>CHUYÊN HỘP MÙ HÀ NỘI • FREESHIP 100%</span>
              </div>
              <h1 className="hero-title">
                BÓC LÀ MÊ – <span className="highlight">Mở Ra Là Mê</span>, Càng Bóc Càng Thích!
              </h1>
              <p className="hero-subtitle">
                Chuyên blindbox hộp mù Capybara, Meme Brainrot, Thần Tài giá chỉ từ 9k. Hàng nguyên seal 100%, chỉ giao và miễn phí ship toàn bộ đơn tại Hà Nội.
              </p>
              <div className="hero-ctas">
                <Link href="/san-pham" className="btn btn-primary btn-lg" id="hero-cta-shop">
                  Xem tất cả mẫu từ 9k
                </Link>
                <Link href="/tra-cuu-don-hang" className="btn btn-secondary btn-lg" id="hero-cta-tracking" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.06)' }}>
                  Tra cứu đơn hàng
                </Link>
              </div>
              <div className="hero-trust">
                <span><span className="check">✓</span> 100% Nguyên seal</span>
                <span><span className="check">✓</span> Freeship nội thành Hà Nội</span>
                <span><span className="check">✓</span> Kiểm hàng trước khi thanh toán</span>
              </div>
            </div>

            <div className="hero-image-showcase">
              <div className="hero-image-card">
                <Image
                  src="/images/product-capybara-display.jpg"
                  alt="Bộ sưu tập hộp mù Bóc Là Mê"
                  width={560}
                  height={560}
                  priority
                  className="hero-main-photo"
                />
                <div className="hero-card-tag top-left">
                  <span className="tag-pulse"></span>
                  <span>Bán chạy nhất</span>
                </div>
                <div className="hero-card-tag bottom-right">
                  <span>Giao nhanh Hà Nội</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Bar */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <div className="trust-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 11 12 14 22 4"/>
                </svg>
              </div>
              <div className="trust-label">100% Nguyên Seal</div>
              <div className="trust-desc">Hộp mới nguyên seal, không bóc trước</div>
            </div>
            <div className="trust-item">
              <div className="trust-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"/>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
              </div>
              <div className="trust-label">Freeship Hà Nội</div>
              <div className="trust-desc">Miễn phí ship toàn bộ đơn nội thành</div>
            </div>
            <div className="trust-item">
              <div className="trust-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </div>
              <div className="trust-label">Giao Nhanh 2 - 4H</div>
              <div className="trust-desc">Đóng gói cẩn thận, nhận hàng trong ngày</div>
            </div>
            <div className="trust-item">
              <div className="trust-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </div>
              <div className="trust-label">Kiểm Tra Khi Nhận</div>
              <div className="trust-desc">Được xem hàng trước khi thanh toán COD</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5. VỀ BÓC LÀ MÊ – CÂU CHUYỆN, SỨ MỆNH, TẦM NHÌN & VĂN HÓA */}
      <section className="section" id="ve-chung-toi" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container" style={{ maxWidth: '1080px' }}>
          {/* Welcome & Story Card */}
          <div style={{
            background: 'linear-gradient(135deg, #FAF5FF 0%, #FFFFFF 100%)',
            border: '1.5px solid #E9D5FF',
            borderRadius: 'var(--radius-2xl)',
            padding: 'var(--space-2xl) var(--space-xl)',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: 'var(--space-2xl)',
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(124, 58, 237, 0.1)', color: 'var(--cta-primary)', padding: '5px 14px', borderRadius: 'var(--radius-full)', fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '14px' }}>
              <span>✨ WELCOME TO BÓC LÀ MÊ • VỀ CHÚNG TÔI</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 3.5vw, 32px)', lineHeight: 1.3, marginBottom: '14px', color: 'var(--text-primary)' }}>
              Bóc Là Mê, Xé Là Dính! Tụi Mình Là Ai & Câu Chuyện Bắt Đầu Thế Nào?
            </h2>
            <div style={{ color: 'var(--text-secondary)', fontSize: '15.5px', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p>
                Chào bạn! Tụi mình là một nhóm bạn trẻ sinh sống và học tập tại Hà Nội. Câu chuyện của <strong>Bóc Là Mê</strong> bắt đầu rất giản dị: sau những giờ học trên giảng đường hay tăng ca mệt nhoài, cả nhóm thường rủ nhau tụ tập quán nước, mỗi đứa cầm một chiếc túi mù, hộp mù nhỏ xíu để cùng unbox giải tỏa căng thẳng.
              </p>
              <p>
                Cảm giác hồi hộp tim đập thình thịch bóc từng nếp seal, rồi vỡ òa sung sướng khi bóc trúng bé Secret hiếm (hoặc bật cười nghiêng ngả vì bóc trúng mẫu meme hài hước) là niềm vui nhỏ nhưng cực kỳ gây nghiện!
              </p>
              <div style={{ background: '#FFF5F5', borderLeft: '4px solid #EF4444', padding: '12px 18px', borderRadius: '0 var(--radius-md) var(--radius-md) 0', color: '#991B1B', fontSize: '14.5px', lineHeight: 1.6 }}>
                Thế nhưng khi đi tìm mua, tụi mình từng nhiều lần hụt hẫng vì nhiều chỗ bán giá quá đắt đỏ so với túi tiền học sinh - sinh viên, hoặc tệ hơn là từng bị mua phải những hộp bị soi đèn pin công suất lớn hay cân tiểu ly tráo mất mẫu hiếm từ trước.
              </div>
              <p>
                Chính vì vậy, tụi mình quyết định lập ra <strong>BÓC LÀ MÊ</strong>: Một tiệm hộp mù chân thành, nơi mọi bạn trẻ tại Hà Nội đều có thể tự thưởng cho mình những chiếc hộp mù chuẩn xịn, <strong>100% nguyên seal chuẩn xưởng</strong> với mức giá mềm nhất (chỉ từ 9.000đ)!
              </p>
            </div>
          </div>

          {/* Sứ mệnh & Tầm nhìn Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
            {/* Sứ mệnh */}
            <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-xl)', padding: 'var(--space-xl)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(236, 72, 153, 0.1)', color: 'var(--accent-pink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
                  🎯
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0, color: 'var(--text-primary)' }}>
                  Sứ Mệnh Của Chúng Mình
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.7, marginBottom: '12px' }}>
                Gói ghém niềm vui bất ngờ & sự thư giãn tích cực vào từng chiếc hộp nhỏ, mang lại nụ cười sau một ngày dài.
              </p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: 1.8, margin: 0 }}>
                <li><strong>Giá rẻ cho mọi người:</strong> Blindbox chất lượng từ 9k – học sinh, sinh viên đều có thể bóc thả ga không lo về giá.</li>
                <li><strong>Bảo vệ sự hồi hộp:</strong> Tuyệt đối không gian lận, không lọc mẫu, cơ hội trúng Secret chia đều 100%.</li>
                <li><strong>Giao hàng chu đáo:</strong> Quấn bọc chống va đập nhiều lớp, nâng niu từng chiếc hộp nhỏ đến tay bạn.</li>
              </ul>
            </div>

            {/* Tầm nhìn */}
            <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-xl)', padding: 'var(--space-xl)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
                  🔭
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0, color: 'var(--text-primary)' }}>
                  Tầm Nhìn Của Bóc Là Mê
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.7, marginBottom: '12px' }}>
                Trở thành tiệm Blindbox & Art Toy được các bạn trẻ Hà Nội tin tưởng và yêu mến nhất.
              </p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '14.5px', lineHeight: 1.8, margin: 0 }}>
                <li><strong>Cộng đồng unbox vui vẻ:</strong> Nơi cùng nhau chia sẻ clip đập hộp, review mô hình và lan tỏa năng lượng tích cực.</li>
                <li><strong>Trao đổi nhân vật:</strong> Hỗ trợ các bạn tìm kiếm và đổi những mẫu bị trùng để hoàn thiện bộ sưu tập.</li>
                <li><strong>Luôn dẫn đầu xu hướng:</strong> Liên tục cập nhật các mẫu hot hit như Capybara, Meme Brainrot, Zootopia...</li>
              </ul>
            </div>
          </div>

          {/* Văn hóa & 4 Cam kết vàng */}
          <div>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
              <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--cta-primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                NGUYÊN TẮC HOẠT ĐỘNG
              </span>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '26px', margin: '6px 0 8px', color: 'var(--text-primary)' }}>
                Văn Hóa & 4 Cam Kết Vàng Tại Bóc Là Mê
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '640px', margin: '0 auto' }}>
                Tụi mình kinh doanh bằng sự chân thành, nói được làm được với 4 nguyên tắc tuyệt đối:
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-lg)' }}>
              <div style={{ background: '#F8F9FC', borderRadius: 'var(--radius-lg)', padding: 'var(--space-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>🔒</div>
                <strong style={{ fontSize: '16px', display: 'block', color: 'var(--text-primary)', marginBottom: '6px' }}>1. 100% Nguyên Seal</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                  Hộp mới niêm phong từ xưởng. Tuyệt đối <strong>không soi đèn, không cân hộp</strong> hay bóc trộm mẫu hiếm trước.
                </p>
              </div>

              <div style={{ background: '#F8F9FC', borderRadius: 'var(--radius-lg)', padding: 'var(--space-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>📦</div>
                <strong style={{ fontSize: '16px', display: 'block', color: 'var(--text-primary)', marginBottom: '6px' }}>2. Bọc Hàng Có Tâm</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                  Quấn tối thiểu <strong>3 lớp bóng khí chống sốc</strong> và thùng carton cứng cáp để hộp đến tay bạn luôn nguyên vẹn.
                </p>
              </div>

              <div style={{ background: '#F8F9FC', borderRadius: 'var(--radius-lg)', padding: 'var(--space-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>🛵</div>
                <strong style={{ fontSize: '16px', display: 'block', color: 'var(--text-primary)', marginBottom: '6px' }}>3. Freeship 100% Hà Nội</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                  Dù đặt 1 hộp lẻ 9k hay mua cả set, shop vẫn <strong>miễn phí ship tận tay</strong> trên toàn bộ khu vực Hà Nội.
                </p>
              </div>

              <div style={{ background: '#F8F9FC', borderRadius: 'var(--radius-lg)', padding: 'var(--space-lg)', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>🤝</div>
                <strong style={{ fontSize: '16px', display: 'block', color: 'var(--text-primary)', marginBottom: '6px' }}>4. Đổi Trả Dễ Dàng 1-1</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                  Nếu không may bị bể vỡ do vận chuyển, chỉ cần nhắn shop là tụi mình <strong>đổi mới ngay lập tức</strong> không làm khó dễ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Chọn Bộ Sưu Tập Bạn Thích</h2>
            <p className="section-subtitle">
              Đầy đủ các mẫu hot trend: Meme Brainrot 9k, Capybara 15k, Thần Tài 20k
            </p>
          </div>

          <div className="category-grid">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/san-pham?category=${cat.id}`}
                className={`category-card ${cat.color}`}
              >
                <div className="cat-name">{cat.name}</div>
                <div className="cat-sub" style={{ fontSize: '12px', fontWeight: '700', color: 'var(--cta-primary)', marginTop: '4px' }}>
                  {cat.badge || 'Khám phá ngay →'}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Products List */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 className="section-title">Các Mẫu Hộp Mù Đang Bán</h2>
            <p className="section-subtitle">
              Giá lẻ siêu rẻ, mua theo combo 3 hộp, 6 hộp hoặc set 24 hộp giá càng hời!
            </p>

            {/* Category filter buttons */}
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

          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <Link href="/san-pham" className="btn btn-outline btn-lg" id="view-all-products-btn">
              Xem tất cả sản phẩm →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 3 Bước Đơn Giản */}
      <section className="section" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Cách Mua Hàng Siêu Nhanh</h2>
            <p className="section-subtitle">
              Đặt hàng dễ dàng trong 30 giây, không cần đăng ký tài khoản phức tạp!
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Chọn Hộp Mù</h3>
              <p className="step-desc">
                Chọn mẫu bạn thích (Brainrot 9k, Capybara 15k, Thần Tài 20k) và quy cách lẻ hoặc combo.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Nhận Hàng Freeship</h3>
              <p className="step-desc">
                Điền địa chỉ tại Hà Nội. Shop đóng gói và gửi hỏa tốc miễn phí vận chuyển đến bạn.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Tự Tay Mở Hộp</h3>
              <p className="step-desc">
                Kiểm tra kiện hàng, thanh toán COD và tự tay bóc seal trải nghiệm sự bất ngờ!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Góc Feedback (Hiển thị khi shop đã cập nhật) */}
      {unboxReviews.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Góc Bóc Hộp Của Khách</h2>
              <p className="section-subtitle">
                Hình ảnh thực tế từ các bạn mua hàng tại shop
              </p>
            </div>

            <div className="unbox-grid">
              {unboxReviews.map((rev) => (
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
                      <span style={{ fontSize: '12px', color: 'var(--accent-green)', fontWeight: '600' }}>✓ Đã mua</span>
                    </div>
                    <div className="unbox-stars">{'★'.repeat(rev.stars)}</div>
                    <p className="unbox-desc">"{rev.text}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. FAQ */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border-light)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header">
            <h2 className="section-title">Câu Hỏi Thường Gặp</h2>
            <p className="section-subtitle">
              Một số thông tin về ship hàng và quy cách đóng gói của shop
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
    </div>
  );
}
