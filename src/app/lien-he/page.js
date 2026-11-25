'use client';

import { useState } from 'react';
import Link from 'next/link';
import SocialLinks from '@/components/SocialLinks';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Tư vấn đặt hàng',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('Vui lòng nhập họ tên và số điện thoại liên hệ.');
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '1080px' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          <span>/</span>
          <span style={{ color: 'var(--ink)', fontWeight: '700' }}>Liên hệ</span>
        </nav>

        <div className="page-hero-band">
          <h1>Liên Hệ Với Bóc Là Mê</h1>
          <p>
            Cần tư vấn chọn mẫu blindbox, đặt combo số lượng lớn hoặc kiểm tra nhanh tiến độ giao hàng nội thành Hà Nội? Kết nối với tiệm qua kênh thuận tiện nhất cho bạn.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '40px',
          alignItems: 'start',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 style={{ fontSize: 'var(--t-lead)' }}>Thông Tin Cửa Hàng</h2>

            <div style={{ background: '#FFFFFF', padding: '22px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--t-small)', color: 'var(--muted)', marginBottom: '4px' }}>
                Hotline / Zalo hỗ trợ
              </div>
              <a href="tel:0335677228" style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--t-lead)', fontWeight: '800', color: 'var(--ink)' }}>
                0335 677 228
              </a>
              <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-body)', marginTop: '6px' }}>
                Trực tuyến từ 8:00 – 22:30 hàng ngày (kể cả Thứ 7 và Chủ Nhật).
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '22px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--t-small)', color: 'var(--muted)', marginBottom: '4px' }}>
                Email chính thức
              </div>
              <a href="mailto:contact@boclame.shop" style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--t-lead)', fontWeight: '700', color: 'var(--accent)' }}>
                contact@boclame.shop
              </a>
              <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-body)', marginTop: '6px' }}>
                Hỗ trợ đơn hàng, bảo hành 48h và hợp tác nhập sỉ.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '22px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--t-small)', color: 'var(--muted)', marginBottom: '4px' }}>
                Khu vực giao hàng
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--t-body)', fontWeight: '700', color: 'var(--ink)' }}>
                Nội thành Hà Nội
              </div>
              <p style={{ fontSize: 'var(--t-small)', color: 'var(--ink-body)', marginTop: '6px' }}>
                Giao nhanh 2–4 giờ trong ngày, miễn phí ship 100% mọi đơn hàng.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--t-body)', marginBottom: '12px' }}>Kênh Mạng Xã Hội</h3>
              <SocialLinks />
            </div>
          </div>

          <div style={{ background: '#FFFFFF', padding: '32px', borderRadius: 'var(--radius-md)' }}>
            <h2 style={{ fontSize: 'var(--t-lead)', marginBottom: '8px' }}>Gửi Tin Nhắn Nhanh</h2>
            <p style={{ fontSize: 'var(--t-body)', color: 'var(--ink-body)', marginBottom: '24px' }}>
              Để lại thông tin, đội ngũ Bóc Là Mê sẽ liên hệ lại với bạn trong vòng 15 phút.
            </p>

            {formSubmitted ? (
              <div style={{ background: 'var(--accent-soft)', color: 'var(--ink)', padding: '24px', borderRadius: 'var(--radius-sm)' }}>
                <h3 style={{ fontSize: 'var(--t-lead)', marginBottom: '8px' }}>Đã nhận được yêu cầu của bạn</h3>
                <p style={{ fontSize: 'var(--t-body)', marginBottom: '16px' }}>
                  Cảm ơn bạn đã nhắn tin. Đội ngũ Bóc Là Mê sẽ phản hồi qua số điện thoại hoặc email bạn vừa cung cấp.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="btn btn-primary btn-sm"
                >
                  Gửi thêm tin nhắn mới
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">Họ và tên *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Ví dụ: Hoàng Minh Quân"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-phone">Số điện thoại / Zalo *</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="0912xxxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">Chủ đề cần hỗ trợ</label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    <option value="Tư vấn đặt hàng">Tư vấn chọn mẫu hộp mù / combo</option>
                    <option value="Kiểm tra đơn hàng">Kiểm tra tiến độ đơn hàng Hà Nội</option>
                    <option value="Bảo hành đổi trả">Bảo hành / Đổi mới sản phẩm lỗi</option>
                    <option value="Đặt sỉ số lượng lớn">Hợp tác nhập sỉ / Nguyên thùng</option>
                    <option value="Góp ý phản hồi">Góp ý dịch vụ</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Nội dung tin nhắn</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Mô tả chi tiết câu hỏi hoặc yêu cầu của bạn..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  Gửi yêu cầu hỗ trợ
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
