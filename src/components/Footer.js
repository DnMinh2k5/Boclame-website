import Link from 'next/link';
import Image from 'next/image';
import SocialLinks from '@/components/SocialLinks';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-brand-link">
              <Image
                src="/images/logo-icon.png"
                alt="Bóc Là Mê Logo"
                width={40}
                height={40}
                style={{ objectFit: 'contain', width: '40px', height: '40px' }}
              />
              <span className="footer-brand-name">BÓC LÀ MÊ</span>
            </Link>
            <p className="footer-slogan">
              Tiệm hộp mù blindbox &amp; art toy mini tại Hà Nội. Cam kết 100% nguyên seal niêm phong, mở trúng ngẫu nhiên, freeship toàn bộ đơn nội thành.
            </p>
            <SocialLinks className="footer-social" />
          </div>

          <div>
            <h3 className="footer-heading">Bộ Sưu Tập</h3>
            <div className="footer-links">
              <Link href="/san-pham">Tất cả sản phẩm</Link>
              <Link href="/san-pham?category=brainrot">Meme Brainrot (9k)</Link>
              <Link href="/san-pham?category=capybara">Hộp mù Capybara (15k)</Link>
              <Link href="/san-pham?category=thantai">Thần Tài May Mắn (20k)</Link>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Về Bóc Là Mê</h3>
            <div className="footer-links">
              <Link href="/ve-chung-toi">Câu chuyện thương hiệu</Link>
              <Link href="/blog">Blog &amp; Cẩm nang</Link>
              <Link href="/tai-khoan">Yêu thích &amp; Đã xem</Link>
              <Link href="/chinh-sach">Cam kết nguyên seal</Link>
              <Link href="/faq">Câu hỏi thường gặp (FAQ)</Link>
              <Link href="/lien-he">Liên hệ hỗ trợ</Link>
              <Link href="/tra-cuu-don-hang">Tra cứu đơn hàng</Link>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Liên Hệ Tiệm</h3>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <a href="https://www.facebook.com/profile.php?id=61595107913027" target="_blank" rel="noopener noreferrer">Fanpage Facebook</a>
              </div>
              <div className="footer-contact-item">
                <a href="https://www.tiktok.com/@boc_la_me?lang=vi-VN" target="_blank" rel="noopener noreferrer">TikTok: @boc_la_me</a>
              </div>
              <div className="footer-contact-item">
                <a href="https://www.instagram.com/boc_la_me/" target="_blank" rel="noopener noreferrer">Instagram: @boc_la_me</a>
              </div>
              <div className="footer-contact-item">
                <a href="tel:0335677228">Hotline / Zalo: <strong>0335 677 228</strong></a>
              </div>
              <div className="footer-contact-item">
                <a href="mailto:contact@boclame.shop">contact@boclame.shop</a>
              </div>
              <div className="footer-contact-item">
                <span>Giao hỏa tốc nội thành Hà Nội</span>
              </div>
            </div>
          </div>
        </div>

        {/* Logo Bộ Công Thương căn chính giữa ở cuối trang */}
        <div className="footer-bocongthuong">
          <a
            href="http://online.gov.vn"
            target="_blank"
            rel="noopener noreferrer"
            title="Đã thông báo Bộ Công Thương - Website thương mại điện tử Bóc Là Mê"
            className="footer-bct-badge"
          >
            <Image
              src="/images/bo-cong-thuong.jpg"
              alt="Đã thông báo Bộ Công Thương"
              width={160}
              height={58}
              style={{ objectFit: 'contain', height: '44px', width: 'auto' }}
            />
          </a>
          <span className="footer-bct-caption">
            Website thương mại điện tử đã thông báo với Bộ Công Thương
          </span>
        </div>

        <div className="footer-bottom">
          <span className="footer-copyright">
            © 2026 BÓC LÀ MÊ – Tiệm Hộp Mù Blindbox Mini Hà Nội.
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
