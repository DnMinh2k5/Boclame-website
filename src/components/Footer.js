import Link from 'next/link';
import Image from 'next/image';
import SocialLinks from '@/components/SocialLinks';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none', marginBottom: '16px' }}>
              <Image
                src="/images/logo-icon.png"
                alt="Bóc Là Mê Logo"
                width={46}
                height={46}
                style={{ objectFit: 'contain', borderRadius: '8px' }}
              />
              <div className="logo" style={{ color: '#7C4DFF', fontSize: '22px' }}>
                BÓC LÀ MÊ<span className="question-mark">?</span>
              </div>
            </Link>
            <p className="footer-slogan">
              Bóc là mê, xé là dính.<br />
              Đồng giá 19.000đ/Hộp. Mỗi chiếc túi mù là một điều bất ngờ kỳ diệu chờ bạn khám phá.
            </p>
            <SocialLinks className="footer-social" />
          </div>

          {/* Shopping */}
          <div>
            <h4 className="footer-heading">Bộ Sưu Tập Blindbox</h4>
            <div className="footer-links">
              <Link href="/san-pham">Tất cả sản phẩm (4 Bộ)</Link>
              <Link href="/san-pham?category=capybara">Hội Capybara Chill (SP01)</Link>
              <Link href="/san-pham?category=zootopia">Hội Zootopia (SP02)</Link>
              <Link href="/san-pham?category=brainrot">Meme Brainrot Trendy (SP03)</Link>
              <Link href="/san-pham?category=thantai">Thần Tài Rước Lộc (SP04)</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="footer-heading">Hỗ Trợ & Chính Sách</h4>
            <div className="footer-links">
              <Link href="/chinh-sach">Cam kết nguyên seal 100%</Link>
              <Link href="/chinh-sach#returns">Chính sách đổi trả 48h</Link>
              <Link href="/chinh-sach#shipping">Quy cách đóng gói chống sốc</Link>
              <Link href="/tra-cuu-don-hang">Tra cứu hành trình đơn</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-heading">Liên Hệ Shop</h4>
            <div className="footer-contact-item">
              <span className="icon">👥</span>
              <a href="https://www.facebook.com/profile.php?id=61595107913027" target="_blank" rel="noopener noreferrer">Fanpage Facebook</a>
            </div>
            <div className="footer-contact-item">
              <span className="icon">🎵</span>
              <a href="https://www.tiktok.com/@boc_la_me?lang=vi-VN" target="_blank" rel="noopener noreferrer">TikTok: @boc_la_me</a>
            </div>
            <div className="footer-contact-item">
              <span className="icon">📸</span>
              <a href="https://www.instagram.com/boc_la_me/" target="_blank" rel="noopener noreferrer">Instagram: @boc_la_me</a>
            </div>
            <div className="footer-contact-item">
              <span className="icon">✉️</span>
              <a href="mailto:boclame@gmail.com">boclame@gmail.com</a>
            </div>
            <div className="footer-contact-item">
              <span className="icon">📍</span>
              <span>Hà Nội</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <span className="footer-copyright">
            © 2026 BÓC LÀ MÊ. Thế giới túi mù & blind bag chính hãng Việt Nam.
          </span>
          <div className="footer-payment">
            <span className="pay-icon">COD Nhận Hàng</span>
            <span className="pay-icon">QR Ngân Hàng</span>
            <span className="pay-icon">MoMo</span>
            <span className="pay-icon">VNPAY</span>
          </div>
          <div className="footer-legal">
            <Link href="/chinh-sach">Bảo mật</Link>
            <Link href="/chinh-sach">Điều khoản</Link>
            <Link href="/admin">Đăng nhập quản trị</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
