import Link from 'next/link';
import Image from 'next/image';
import SocialLinks from '@/components/SocialLinks';

export const metadata = {
  title: 'Câu Chuyện Thương Hiệu & Sứ Mệnh – BÓC LÀ MÊ',
  description: 'Khám phá câu chuyện thương hiệu BÓC LÀ MÊ: Vì sao chúng tôi chỉ bán hộp mù nguyên seal từ xưởng, không soi đèn, không cân hộp và freeship 100% nội thành Hà Nội.',
};

export default function AboutPage() {
  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '1040px' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          <span>/</span>
          <span style={{ color: 'var(--ink)', fontWeight: '700' }}>Câu chuyện thương hiệu</span>
        </nav>

        <div className="page-hero-band">
          <h1>Câu Chuyện Thương Hiệu BÓC LÀ MÊ</h1>
          <p style={{ marginBottom: '24px' }}>
            Ra đời từ sự thất vọng khi từng mua phải những hộp mù bị soi đèn, cân ký và tráo mẫu Secret. Bóc Là Mê được lập nên tại Hà Nội để trả lại giá trị nguyên bản nhất của Blindbox: sự bất ngờ công bằng cho tất cả mọi người.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/san-pham" className="btn btn-primary">
              Xem các mẫu từ 9k
            </Link>
            <Link href="/faq" className="btn btn-outline">
              Giải đáp thắc mắc
            </Link>
          </div>
        </div>

        {/* Key Numbers */}
        <div className="story-metrics" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: '56px' }}>
          <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)' }}>
            <div className="story-metric-value" style={{ color: 'var(--accent)' }}>100%</div>
            <div className="story-metric-label">Nguyên seal trực tiếp từ xưởng</div>
          </div>
          <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)' }}>
            <div className="story-metric-value">0đ</div>
            <div className="story-metric-label">Freeship toàn bộ nội thành Hà Nội</div>
          </div>
          <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)' }}>
            <div className="story-metric-value" style={{ color: 'var(--accent)' }}>48h</div>
            <div className="story-metric-label">Đổi mới 1-1 nếu lỗi vận chuyển</div>
          </div>
          <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)' }}>
            <div className="story-metric-value">2–4h</div>
            <div className="story-metric-label">Giao nhanh hỏa tốc trong ngày</div>
          </div>
        </div>

        {/* Editorial Brand Story */}
        <section style={{ background: '#FFFFFF', padding: '40px 32px', borderRadius: 'var(--radius-md)', marginBottom: '48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '40px', alignItems: 'center', marginBottom: '40px' }}>
            <div>
              <h2 style={{ fontSize: 'var(--t-h2)', marginBottom: '16px' }}>
                Vì sao phải là “Nguyên Seal Tuyệt Đối”?
              </h2>
              <p style={{ color: 'var(--ink-body)', lineHeight: 1.7, marginBottom: '14px' }}>
                Chúng tôi bắt đầu chơi Art Toy và hộp mù Blindbox từ những ngày phong trào mới nhen nhóm ở Hà Nội. Cảm giác cầm chiếc hộp nhỏ trên tay, lắc nhẹ nghe tiếng va chạm lách cách rồi hồi hộp rạch từng đường keo là niềm vui giải tỏa áp lực vô giá sau giờ học và làm việc.
              </p>
              <p style={{ color: 'var(--ink-body)', lineHeight: 1.7 }}>
                Thế nhưng, thị trường dần xuất hiện những mặt trái: dùng đèn pin soi xuyên vỏ, cân tiểu ly phân loại trọng lượng để rút sạch các mẫu hiếm (Secret), chỉ để lại mẫu thường cho khách mua sau. Bóc Là Mê ra đời để bảo vệ sự công bằng và niềm vui khui hộp đúng nghĩa.
              </p>
              <blockquote className="story-quote">
                “Nếu không thể đảm bảo một hộp mù nguyên vẹn và ngẫu nhiên tuyệt đối, chúng tôi thà không bán chiếc hộp đó.”
              </blockquote>
            </div>

            <div className="specimen-frame specimen-tone-sand">
              <div className="specimen-frame-media">
                <Image
                  src="/images/product-capybara-display.jpg"
                  alt="Kệ hộp mù Capybara nguyên seal tại Bóc Là Mê Hà Nội"
                  width={480}
                  height={480}
                />
              </div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--t-small)', color: 'var(--muted)', marginTop: '12px' }}>
                Nguyên set 24 hộp Capybara nguyên seal niêm phong từ xưởng tại kho Hà Nội.
              </p>
            </div>
          </div>

          <h3 style={{ fontSize: 'var(--t-lead)', marginBottom: '20px' }}>
            Ba nguyên tắc bất di bất dịch của tiệm
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            <div style={{ background: 'var(--bg)', padding: '22px', borderRadius: 'var(--radius-sm)' }}>
              <h4 style={{ fontSize: 'var(--t-body)', marginBottom: '8px' }}>Niêm phong và bọc chống sốc 3 lớp</h4>
              <p style={{ fontSize: 'var(--t-body)', color: 'var(--ink-body)', lineHeight: 1.6 }}>
                Hộp từ xưởng đóng thùng thế nào, đến tay bạn nguyên vẹn như thế — quấn thêm 3 lớp bóng khí bảo vệ góc hộp trước khi giao.
              </p>
            </div>

            <div style={{ background: 'var(--bg)', padding: '22px', borderRadius: 'var(--radius-sm)' }}>
              <h4 style={{ fontSize: 'var(--t-body)', marginBottom: '8px' }}>Giá thực từ 9k – ai cũng có thể chơi</h4>
              <p style={{ fontSize: 'var(--t-body)', color: 'var(--ink-body)', lineHeight: 1.6 }}>
                Hộp mù không nhất thiết phải là thú vui đắt đỏ. Từ 9k bạn đã có thể sở hữu một mô hình meme vui nhộn để bàn học hay tặng bạn bè.
              </p>
            </div>

            <div style={{ background: 'var(--bg)', padding: '22px', borderRadius: 'var(--radius-sm)' }}>
              <h4 style={{ fontSize: 'var(--t-body)', marginBottom: '8px' }}>Đứng về phía khách hàng trong 48h</h4>
              <p style={{ fontSize: 'var(--t-body)', color: 'var(--ink-body)', lineHeight: 1.6 }}>
                Lỗi bể vỡ do vận chuyển hay lỗi sản xuất? Đổi mới 1-1 ngay trong 48 giờ, không vòng vo hay làm khó người mua.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          <div style={{ background: '#FFFFFF', padding: '28px', borderRadius: 'var(--radius-md)' }}>
            <h2 style={{ fontSize: 'var(--t-lead)', marginBottom: '10px' }}>Sứ Mệnh Phục Vụ</h2>
            <p style={{ fontWeight: '700', color: 'var(--ink)', marginBottom: '8px' }}>
              Bán hộp mù đúng giá, đúng chất, bảo vệ trọn vẹn niềm vui bất ngờ.
            </p>
            <p style={{ color: 'var(--ink-body)', lineHeight: 1.65 }}>
              Mang lại những giây phút háo hức thuần khiết nhất cho học sinh, sinh viên và dân văn phòng tại Hà Nội với chi phí hợp lý và dịch vụ giao nhanh miễn phí.
            </p>
          </div>

          <div style={{ background: '#FFFFFF', padding: '28px', borderRadius: 'var(--radius-md)' }}>
            <h2 style={{ fontSize: 'var(--t-lead)', marginBottom: '10px' }}>Tầm Nhìn Dài Hạn</h2>
            <p style={{ fontWeight: '700', color: 'var(--ink)', marginBottom: '8px' }}>
              Điểm đến tin cậy về Blindbox &amp; Art Toy mini tại Hà Nội.
            </p>
            <p style={{ color: 'var(--ink-body)', lineHeight: 1.65 }}>
              Xây dựng cộng đồng sưu tầm lành mạnh, liên tục cập nhật các dòng mô hình mới và là nơi người chơi yên tâm trao đổi mẫu trùng.
            </p>
          </div>
        </div>

        {/* Contact Block */}
        <div style={{ background: 'var(--surface)', padding: '36px 28px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'var(--t-lead)', marginBottom: '8px' }}>Đồng Hành Cùng Bóc Là Mê</h2>
          <p style={{ color: 'var(--ink-body)', maxWidth: '52ch', margin: '0 auto 18px', lineHeight: 1.6 }}>
            Cần tư vấn bộ sưu tập, kiểm tra đơn hàng hay hợp tác nhập sỉ? Kết nối với chúng tôi qua các kênh chính thức:
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px' }}>
            <SocialLinks />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontSize: 'var(--t-small)', color: 'var(--ink-body)' }}>
            <span>Hotline / Zalo: <strong style={{ color: 'var(--ink)' }}>0335 677 228</strong></span>
            <span>Email: <strong style={{ color: 'var(--ink)' }}>contact@boclame.shop</strong></span>
            <span>Địa bàn: <strong style={{ color: 'var(--ink)' }}>Nội thành Hà Nội</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
