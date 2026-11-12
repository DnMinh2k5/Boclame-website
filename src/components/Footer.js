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
              <div className="logo" style={{ color: 'var(--cta-primary)', fontSize: '22px', fontWeight: '800' }}>
                BÓC LÀ MÊ
              </div>
            </Link>
            <p className="footer-slogan">
              Bóc là mê, xé là dính.<br />
              Chuyên hộp mù blindbox giá rẻ tại Hà Nội. Nguyên seal 100%, freeship toàn bộ đơn.
            </p>
            <SocialLinks className="footer-social" />
          </div>

          {/* Shopping */}
          <div>
            <h4 className="footer-heading">Bộ Sưu Tập Blindbox</h4>
            <div className="footer-links">
              <Link href="/san-pham">Tất cả sản phẩm</Link>
              <Link href="/san-pham?category=capybara">Hộp mù Capybara (15k)</Link>
              <Link href="/san-pham?category=brainrot">Meme Brainrot (9k)</Link>
              <Link href="/san-pham?category=thantai">Thần Tài May Mắn (20k)</Link>
              <Link href="/san-pham?category=zootopia">Zootopia Vui Nhộn</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="footer-heading">Về Bóc Là Mê</h4>
            <div className="footer-links">
              <Link href="/ve-chung-toi">Câu chuyện & Sứ mệnh</Link>
              <Link href="/chinh-sach">Cam kết nguyên seal 100%</Link>
              <Link href="/chinh-sach#returns">Chính sách đổi trả</Link>
              <Link href="/chinh-sach#shipping">Chỉ ship Hà Nội - Freeship</Link>
              <Link href="/tra-cuu-don-hang">Tra cứu đơn hàng</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-heading">Liên Hệ Shop</h4>
            <div className="footer-contact-item">
              <span className="footer-dot">•</span>
              <a href="https://www.facebook.com/profile.php?id=61595107913027" target="_blank" rel="noopener noreferrer">Fanpage Facebook</a>
            </div>
            <div className="footer-contact-item">
              <span className="footer-dot">•</span>
              <a href="https://www.tiktok.com/@boc_la_me?lang=vi-VN" target="_blank" rel="noopener noreferrer">TikTok: @boc_la_me</a>
            </div>
            <div className="footer-contact-item">
              <span className="footer-dot">•</span>
              <a href="https://www.instagram.com/boc_la_me/" target="_blank" rel="noopener noreferrer">Instagram: @boc_la_me</a>
            </div>
            <div className="footer-contact-item">
              <span className="footer-dot">•</span>
              <a href="tel:0335677228">Hotline / Zalo: <strong>0335 677 228</strong></a>
            </div>
            <div className="footer-contact-item">
              <span className="footer-dot">•</span>
              <a href="mailto:contact@boclame.shop">contact@boclame.shop</a>
            </div>
            <div className="footer-contact-item">
              <span className="footer-dot">•</span>
              <span>Hà Nội (Chỉ giao nội thành Hà Nội)</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <span className="footer-copyright">
            © 2026 BÓC LÀ MÊ - Shop Hộp Mù Blindbox Hà Nội.
          </span>
          <div className="footer-payment">
            <span className="pay-icon">COD Nhận Hàng</span>
            <span className="pay-icon">QR Chuyển Khoản</span>
            <span className="pay-icon">Freeship Hà Nội</span>
          </div>
          <div className="footer-legal">
            <Link href="/chinh-sach">Bảo mật</Link>
            <Link href="/chinh-sach">Điều khoản</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
