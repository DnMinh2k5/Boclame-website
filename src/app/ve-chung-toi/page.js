import Link from 'next/link';
import SocialLinks from '@/components/SocialLinks';

export const metadata = {
  title: 'Về Chúng Tôi – BÓC LÀ MÊ | Sứ Mệnh, Tầm Nhìn & Giá Trị Cốt Lõi',
  description: 'BÓC LÀ MÊ chuyên cung cấp mô hình Blindbox & Art Toy chính hãng 100% nguyên seal tại Hà Nội. Khám phá sứ mệnh, tầm nhìn và giá trị cốt lõi của chúng tôi.',
};

export default function AboutPage() {
  return (
    <div className="about-page" style={{ padding: 'var(--space-3xl) 0 var(--space-4xl)' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: 'var(--space-xl)' }}>
          <Link href="/">Trang chủ</Link>
          <span className="separator">/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Về chúng tôi</span>
        </nav>

        {/* 1. Header Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)',
          borderRadius: 'var(--radius-2xl)',
          padding: 'var(--space-3xl) var(--space-xl)',
          color: '#FFFFFF',
          textAlign: 'center',
          boxShadow: 'var(--shadow-md)',
          marginBottom: 'var(--space-2xl)',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255, 255, 255, 0.15)',
            padding: '4px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '12px',
            fontWeight: '800',
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}>
            VỀ CHÚNG TÔI
          </div>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(26px, 4vw, 38px)',
            fontWeight: '900',
            lineHeight: 1.25,
            marginBottom: '12px',
            color: '#FFFFFF',
          }}>
            BÓC LÀ MÊ – Tiệm Hộp Mù Blindbox & Art Toy
          </h1>

          <p style={{
            fontSize: 'clamp(15px, 2vw, 16.5px)',
            lineHeight: 1.6,
            maxWidth: '680px',
            margin: '0 auto 20px',
            opacity: 0.95,
          }}>
            Chuyên cung cấp mô hình blindbox chính hãng nguyên seal tại Hà Nội. Chúng tôi tập trung vào trải nghiệm mở hộp chân thực, tính minh bạch và mức giá hợp lý cho mọi khách hàng.
          </p>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/san-pham"
              className="btn"
              style={{
                background: '#FFFFFF',
                color: 'var(--cta-primary)',
                fontWeight: '800',
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              Xem sản phẩm từ 9k →
            </Link>
            <Link
              href="/tra-cuu-don-hang"
              className="btn"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                borderColor: 'rgba(255, 255, 255, 0.3)',
                fontWeight: '700',
                padding: '10px 22px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              Tra cứu đơn hàng
            </Link>
          </div>
        </div>

        {/* 2. Key Metrics Bar (Sonat Style) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
          marginBottom: 'var(--space-2xl)',
        }}>
          <div style={{ background: '#FFFFFF', padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <div style={{ fontSize: '26px', fontWeight: '900', color: 'var(--cta-primary)', fontFamily: 'var(--font-heading)' }}>100%</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', marginTop: '2px' }}>Nguyên Seal Từ Xưởng</div>
          </div>
          <div style={{ background: '#FFFFFF', padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <div style={{ fontSize: '26px', fontWeight: '900', color: 'var(--accent-green)', fontFamily: 'var(--font-heading)' }}>0 ĐỒNG</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', marginTop: '2px' }}>Freeship Mọi Đơn Hà Nội</div>
          </div>
          <div style={{ background: '#FFFFFF', padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <div style={{ fontSize: '26px', fontWeight: '900', color: 'var(--accent-pink)', fontFamily: 'var(--font-heading)' }}>48 GIỜ</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', marginTop: '2px' }}>Đổi Mới 1-1 Nếu Lỗi Vận Chuyển</div>
          </div>
          <div style={{ background: '#FFFFFF', padding: '18px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <div style={{ fontSize: '26px', fontWeight: '900', color: 'var(--accent-orange)', fontFamily: 'var(--font-heading)' }}>2 - 4H</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', marginTop: '2px' }}>Giao Hỏa Tốc Nội Thành</div>
          </div>
        </div>

        {/* 3. Sứ Mệnh & Tầm Nhìn */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
          {/* Sứ mệnh */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span style={{ fontSize: '22px' }}>🎯</span>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0, color: 'var(--cta-primary)' }}>
                Sứ Mệnh
              </h2>
            </div>
            <p style={{ color: 'var(--text-primary)', fontWeight: '700', fontSize: '15px', lineHeight: 1.5, marginBottom: '10px' }}>
              Mang lại niềm vui và trải nghiệm mở hộp tích cực đến mỗi khách hàng.
            </p>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>
              <li>Cung cấp sản phẩm blindbox chính hãng, 100% nguyên seal niêm phong.</li>
              <li>Đưa mức giá về đúng giá trị thực, dễ tiếp cận cho học sinh, sinh viên và người sưu tầm.</li>
              <li>Bảo đảm sự hồi hộp và công bằng tuyệt đối: không soi đèn, không cân chọn mẫu.</li>
            </ul>
          </div>

          {/* Tầm nhìn */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span style={{ fontSize: '22px' }}>🔭</span>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0, color: 'var(--accent-green)' }}>
                Tầm Nhìn
              </h2>
            </div>
            <p style={{ color: 'var(--text-primary)', fontWeight: '700', fontSize: '15px', lineHeight: 1.5, marginBottom: '10px' }}>
              Trở thành thương hiệu Blindbox & Art Toy tin cậy hàng đầu tại Hà Nội.
            </p>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>
              <li>Xây dựng quy chuẩn bán hàng minh bạch, đóng gói an toàn và giao nhanh chuyên nghiệp.</li>
              <li>Phát triển cộng đồng người chơi mô hình văn minh, kết nối và hỗ trợ trao đổi mẫu trùng lặp.</li>
              <li>Liên tục cập nhật các bộ sưu tập mới nhất theo xu hướng thị trường (Capybara, Meme Brainrot, Zootopia...).</li>
            </ul>
          </div>
        </div>

        {/* 4. Giá Trị Cốt Lõi (Core Values) */}
        <section style={{
          background: '#FFFFFF',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-2xl)',
          border: '1px solid var(--border-light)',
          marginBottom: 'var(--space-2xl)',
          boxShadow: 'var(--shadow-sm)',
        }}>
          <div style={{ marginBottom: 'var(--space-lg)' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', margin: '0 0 6px', color: 'var(--text-primary)' }}>
              Giá Trị Cốt Lõi
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', margin: 0 }}>
              4 nguyên tắc định hình toàn bộ hoạt động kinh doanh và phục vụ khách hàng tại Bóc Là Mê:
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-md)' }}>
            <div style={{ background: '#F8F9FC', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--cta-primary)', marginBottom: '8px' }}>
                1. Chính Trực
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                100% nguyên seal từ xưởng sản xuất. Minh bạch tuyệt đối: nói không với việc soi đèn pin, cân tiểu ly hay bóc tráo mẫu hiếm trước.
              </p>
            </div>

            <div style={{ background: '#F8F9FC', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--cta-primary)', marginBottom: '8px' }}>
                2. Sản Phẩm Cốt Lõi
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                Mô hình sắc nét, bao bì nguyên vẹn. Đóng gói chuyên nghiệp với 3 lớp bóng khí chống sốc và thùng carton cứng cáp.
              </p>
            </div>

            <div style={{ background: '#F8F9FC', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--cta-primary)', marginBottom: '8px' }}>
                3. Khách Hàng Là Trọng Tâm
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                Freeship 100% mọi đơn nội thành Hà Nội. Chính sách bảo hành 1 đổi 1 nhanh chóng trong vòng 48h nếu xảy ra lỗi do vận chuyển.
              </p>
            </div>

            <div style={{ background: '#F8F9FC', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--cta-primary)', marginBottom: '8px' }}>
                4. Giá Trị Thực Tế
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                Tối ưu chi phí để mang đến mức giá trực tiếp tốt nhất (từ 9.000đ). Làm thật, nói thật, tập trung vào giá trị mà khách hàng nhận được.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Contact Block */}
        <div style={{
          background: '#FAF5FF',
          border: '1px solid #E9D5FF',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-2xl) var(--space-xl)',
          textAlign: 'center',
        }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', marginBottom: '8px', color: 'var(--cta-primary)' }}>
            Thông Tin Liên Hệ Chính Thức
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', maxWidth: '520px', margin: '0 auto 18px', lineHeight: 1.6 }}>
            Nếu bạn cần tư vấn sản phẩm, hỗ trợ đơn hàng hoặc hợp tác, hãy liên hệ với chúng tôi qua các kênh dưới đây:
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <SocialLinks className="footer-social" />
          </div>

          <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', fontSize: '13.5px', color: 'var(--text-muted)' }}>
            <span>Hotline / Zalo: <strong style={{ color: 'var(--text-primary)' }}>0335 677 228</strong></span>
            <span>Email: <strong style={{ color: 'var(--text-primary)' }}>boclame@gmail.com</strong></span>
            <span>Khu vực phục vụ: <strong style={{ color: 'var(--text-primary)' }}>Nội thành Hà Nội</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
