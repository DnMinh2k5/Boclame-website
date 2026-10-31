import Link from 'next/link';
import Image from 'next/image';
import SocialLinks from '@/components/SocialLinks';

export const metadata = {
  title: 'Về Chúng Tôi – BÓC LÀ MÊ | Câu Chuyện, Sứ Mệnh & Văn Hóa',
  description: 'Chào mừng bạn đến với BÓC LÀ MÊ! Tìm hiểu câu chuyện thương hiệu, sứ mệnh mang lại niềm vui bất ngờ và cam kết 100% nguyên seal của chúng mình.',
};

export default function AboutPage() {
  return (
    <div className="about-page" style={{ padding: 'var(--space-3xl) 0 var(--space-4xl)' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: 'var(--space-xl)' }}>
          <Link href="/">Trang chủ</Link>
          <span className="separator">/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Về chúng tôi</span>
        </nav>

        {/* 1. Hero / Welcome Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #EC4899 100%)',
          borderRadius: 'var(--radius-2xl)',
          padding: 'var(--space-3xl) var(--space-xl)',
          color: '#FFFFFF',
          textAlign: 'center',
          boxShadow: 'var(--shadow-hover)',
          marginBottom: 'var(--space-3xl)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(8px)',
            padding: '6px 16px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: '700',
            letterSpacing: '0.5px',
            marginBottom: '16px',
            textTransform: 'uppercase',
          }}>
            <span>✨ Welcome to BÓC LÀ MÊ</span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(28px, 4.5vw, 42px)',
            fontWeight: '900',
            lineHeight: 1.25,
            marginBottom: '14px',
            color: '#FFFFFF',
          }}>
            Bóc Là Mê, Xé Là Dính!
          </h1>

          <p style={{
            fontSize: 'clamp(15px, 2vw, 17px)',
            lineHeight: 1.6,
            maxWidth: '680px',
            margin: '0 auto 24px',
            opacity: 0.95,
          }}>
            Tiệm hộp mù Blindbox nhỏ xinh tại Hà Nội dành cho những tâm hồn thích sự bất ngờ, mê cái cảm giác hồi hộp đập hộp sau những giờ học tập và làm việc căng thẳng.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/san-pham"
              className="btn"
              style={{
                background: '#FFFFFF',
                color: 'var(--cta-primary)',
                fontWeight: '800',
                padding: '12px 28px',
                borderRadius: 'var(--radius-full)',
                boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
              }}
            >
              Khám phá hộp mù từ 9k →
            </Link>
            <Link
              href="/goc-boc-tui"
              className="btn"
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                borderColor: 'rgba(255, 255, 255, 0.3)',
                fontWeight: '700',
                padding: '12px 24px',
                borderRadius: 'var(--radius-full)',
                backdropFilter: 'blur(6px)',
              }}
            >
              Góc Unbox thực tế
            </Link>
          </div>
        </div>

        {/* 2. Story Section */}
        <section style={{
          background: '#FFFFFF',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-2xl)',
          border: '1px solid var(--border-light)',
          marginBottom: 'var(--space-2xl)',
          boxShadow: 'var(--shadow-sm)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(124, 58, 237, 0.1)',
              color: 'var(--cta-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div>
              <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--accent-pink)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Khởi nguồn từ đam mê
              </span>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '26px', margin: 0, color: 'var(--text-primary)' }}>
                Câu Chuyện Của Bóc Là Mê
              </h2>
            </div>
          </div>

          <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '15.5px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <p>
              Tụi mình là một nhóm bạn trẻ sinh sống và học tập tại Hà Nội. Câu chuyện của <strong>Bóc Là Mê</strong> bắt đầu rất giản dị: sau những giờ học trên giảng đường hay tăng ca mệt nhoài, cả nhóm thường rủ nhau tụ tập ở quán trà đá, mỗi đứa cầm một chiếc túi mù, hộp mù nhỏ xíu để cùng unbox.
            </p>
            <p>
              Cảm giác tim đập thình thịch khi từ từ bóc từng nếp seal niêm phong, rồi vỡ òa hét lên sung sướng khi bóc trúng mẫu Secret hiếm — hoặc lỡ bóc trúng một bé biểu cảm meme hài hước thì cả bàn cùng phá lên cười. Niềm vui tuy nhỏ nhưng xả stress cực đỉnh!
            </p>
            <p>
              Thế nhưng, khi tìm mua hộp mù trên thị trường, tụi mình từng nhiều lần hụt hẫng:
            </p>
            <div style={{
              background: '#FFF5F5',
              borderLeft: '4px solid #EF4444',
              padding: '12px 18px',
              borderRadius: '0 var(--radius-md) var(--radius-md) 0',
              color: '#991B1B',
              fontSize: '14.5px',
              lineHeight: 1.6,
            }}>
              Có nơi bán giá quá đắt đỏ so với túi tiền học sinh, sinh viên; có nơi bao bì bị bẹp rúm khi ship đến; và đáng buồn nhất là có những shop đã dùng đèn pin công suất lớn soi trộm hoặc cân tiểu ly chọn sẵn mẫu hiếm từ trước.
            </div>
            <p>
              Chính vì vậy, tụi mình quyết định tự lập nên <strong>BÓC LÀ MÊ</strong>. Tụi mình muốn tạo nên một địa chỉ mua hộp mù thật chân thành: giá thành mềm nhất có thể (chỉ từ 9.000đ), đóng gói chống va đập nhiều lớp và cam kết <strong>100% nguyên seal chuẩn xưởng</strong> để ai cũng được trải nghiệm trọn vẹn cảm giác hồi hộp công bằng nhất.
            </p>
          </div>
        </section>

        {/* 3. Mission & Vision */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
          {/* Mission */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(236, 72, 153, 0.1)',
                color: 'var(--accent-pink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 14 14" />
                </svg>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0 }}>
                Sứ Mệnh Của Chúng Mình
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '15px', marginBottom: '12px' }}>
              Gói ghém niềm vui bất ngờ và sự thư giãn tích cực vào từng chiếc hộp nhỏ, mang đến cho bạn nụ cười sau một ngày dài.
            </p>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '14.5px', margin: 0 }}>
              <li><strong>Giá rẻ cho mọi người:</strong> Blindbox chất lượng không nhất thiết phải đắt. Học sinh, sinh viên đều có thể tự thưởng cho mình.</li>
              <li><strong>Bảo vệ sự hồi hộp:</strong> Không gian lận, không lọc mẫu, đảm bảo xác suất trúng mẫu Secret chia đều cho tất cả.</li>
              <li><strong>Chăm chút từng đơn hàng:</strong> Dù bạn mua 1 hộp hay nguyên set, tụi mình luôn bọc hàng cẩn thận như gửi quà cho người thân.</li>
            </ul>
          </div>

          {/* Vision */}
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-xl)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.1)',
                color: 'var(--accent-green)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', margin: 0 }}>
                Tầm Nhìn Của Bóc Là Mê
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '15px', marginBottom: '12px' }}>
              Trở thành tiệm Blindbox & Đồ chơi nghệ thuật được các bạn trẻ Hà Nội yêu mến và tin tưởng nhất.
            </p>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '14.5px', margin: 0 }}>
              <li><strong>Cộng đồng unbox văn minh:</strong> Nơi các bạn trẻ thoải mái chia sẻ video đập hộp, review nhân vật và giao lưu kết bạn.</li>
              <li><strong>Cầu nối trao đổi nhân vật:</strong> Hỗ trợ các bạn tìm kiếm những bé mô hình còn thiếu để hoàn thiện trọn vẹn bộ sưu tập.</li>
              <li><strong>Luôn cập nhật xu hướng:</strong> Liên tục bổ sung các bộ sưu tập hot hit như Capybara, Meme Brainrot, Zootopia, Labubu...</li>
            </ul>
          </div>
        </div>

        {/* 4. Culture & 4 Core Values */}
        <section style={{
          background: '#FFFFFF',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-2xl)',
          border: '1px solid var(--border-light)',
          marginBottom: 'var(--space-2xl)',
          boxShadow: 'var(--shadow-sm)',
        }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto var(--space-2xl)' }}>
            <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--cta-primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Giá trị cốt lõi
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', margin: '6px 0 10px', color: 'var(--text-primary)' }}>
              Văn Hóa Làm Việc & Cam Kết
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
              Tại Bóc Là Mê, tụi mình không nói những lời hoa mỹ sáo rỗng. Dưới đây là 4 nguyên tắc tụi mình luôn tuân thủ mỗi ngày:
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-lg)' }}>
            {/* Value 1 */}
            <div style={{
              background: '#F8F9FC',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-lg)',
              border: '1px solid var(--border-light)',
            }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🔒</div>
              <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>
                1. Tuyệt Đối Nguyên Seal
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                Hộp mới 100% niêm phong từ xưởng. Tụi mình <strong>nói KHÔNG</strong> với việc soi đèn, bóc lén hoặc tráo mẫu hiếm trước khi giao.
              </p>
            </div>

            {/* Value 2 */}
            <div style={{
              background: '#F8F9FC',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-lg)',
              border: '1px solid var(--border-light)',
            }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>📦</div>
              <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>
                2. Bọc Hàng Có Tâm
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                Mỗi đơn hàng đều được quấn tối thiểu <strong>3 lớp bóng khí chống sốc</strong> và đóng thùng carton cứng cáp để hộp đến tay bạn luôn nguyên vẹn, không móp méo.
              </p>
            </div>

            {/* Value 3 */}
            <div style={{
              background: '#F8F9FC',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-lg)',
              border: '1px solid var(--border-light)',
            }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🚀</div>
              <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>
                3. Freeship 100% Hà Nội
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                Dù bạn chỉ đặt 1 hộp lẻ 9k hay mua cả set 24 hộp, Bóc Là Mê vẫn hỗ trợ <strong>miễn phí vận chuyển tận tay</strong> tại toàn bộ khu vực Hà Nội.
              </p>
            </div>

            {/* Value 4 */}
            <div style={{
              background: '#F8F9FC',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-lg)',
              border: '1px solid var(--border-light)',
            }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🤝</div>
              <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>
                4. Đổi Trả Dễ Dàng
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                Nếu không may kiện hàng bị nứt vỡ mô hình do vận chuyển, bạn chỉ cần quay video mở hộp và nhắn tin cho shop — tụi mình sẽ <strong>đổi mới ngay lập tức</strong> mà không làm khó dễ.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Contact & Connect Box */}
        <div style={{
          background: '#FAF5FF',
          border: '2px dashed #D8B4FE',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-2xl) var(--space-xl)',
          textAlign: 'center',
        }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', marginBottom: '10px', color: 'var(--cta-primary)' }}>
            Ghé Thăm & Trò Chuyện Cùng Tụi Mình
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '560px', margin: '0 auto 20px', lineHeight: 1.6 }}>
            Bạn cần tư vấn mẫu blindbox hợp mệnh, muốn mua số lượng lớn làm quà sinh nhật, hay chỉ đơn giản muốn khoe bé Secret vừa bóc được? Nhắn cho tụi mình nhé!
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
            <SocialLinks className="footer-social" />
          </div>

          <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
            <span>📞 Hotline / Zalo: <strong style={{ color: 'var(--text-primary)' }}>0335 677 228</strong></span>
            <span>✉️ Email: <strong style={{ color: 'var(--text-primary)' }}>boclame@gmail.com</strong></span>
            <span>📍 Khu vực: <strong style={{ color: 'var(--text-primary)' }}>Hà Nội, Việt Nam</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
