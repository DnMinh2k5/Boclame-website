'use client';

import { useState } from 'react';
import Link from 'next/link';

const FAQ_CATEGORIES = [
  {
    id: 'san-pham',
    category: 'Sản Phẩm & Quy Cách Hộp Mù',
    items: [
      {
        q: 'Hộp mù (Blindbox) tại Bóc Là Mê có bị soi đèn hay cân trước không?',
        a: 'Cam kết 100% không. Mọi hộp mù và túi mù đều giữ nguyên seal niêm phong trực tiếp từ xưởng sản xuất. Tiệm tuyệt đối không soi đèn pin công suất lớn, không khoét lỗ đáy hộp và không cân tiểu ly chọn mẫu Secret. Bạn tự tay khui seal và trải nghiệm trọn vẹn sự bất ngờ.'
      },
      {
        q: 'Hiện tại tiệm có những bộ sưu tập nào và mức giá ra sao?',
        a: 'Tiệm phân phối 4 bộ sưu tập chính: Meme Brainrot 9.000đ/hộp, Capybara Chill 15.000đ/hộp, Zootopia Vui Nhộn 15.000đ/hộp và Thần Tài May Mắn 20.000đ/hộp. Mua theo combo 3 hộp, 6 hộp hoặc nguyên set 24 hộp luôn tiết kiệm hơn.'
      },
      {
        q: 'Tỉ lệ mở trúng mẫu hiếm (Secret) là bao nhiêu?',
        a: 'Tỉ lệ trúng mẫu Secret tuân theo quy chuẩn của nhà sản xuất (thường từ 1/24 đến 1/72 tùy dòng). Vì toàn bộ kiện hàng được bốc ngẫu nhiên nguyên seal từ kho, cơ hội trúng Secret hoàn toàn tự nhiên và công bằng.'
      }
    ]
  },
  {
    id: 'van-chuyen',
    category: 'Vận Chuyển & Giao Hàng Hà Nội',
    items: [
      {
        q: 'Tiệm có giao hàng đi các tỉnh thành ngoài Hà Nội không?',
        a: 'Hiện tại Bóc Là Mê tập trung phục vụ riêng khu vực nội thành Hà Nội để đảm bảo tốc độ giao hỏa tốc trong ngày (2–4 tiếng) và áp dụng miễn phí vận chuyển 100% cho tất cả đơn hàng.'
      },
      {
        q: 'Phí vận chuyển tại Hà Nội được tính như thế nào?',
        a: 'Miễn phí vận chuyển (Freeship 100%) cho mọi đơn hàng nội thành Hà Nội, không phân biệt giá trị đơn và không yêu cầu điều kiện áp mã.'
      },
      {
        q: 'Tôi có được đồng kiểm hàng trước khi thanh toán không?',
        a: 'Có. Khi shipper giao tới, bạn được kiểm tra tình trạng nguyên vẹn của hộp carton bọc ngoài và tem niêm phong trước khi thanh toán tiền mặt (COD).'
      }
    ]
  },
  {
    id: 'doi-tra',
    category: 'Đổi Trả & Bảo Hành',
    items: [
      {
        q: 'Nếu hộp hoặc mô hình bị bể vỡ do vận chuyển thì xử lý ra sao?',
        a: 'Tiệm bảo hành 1 đổi 1 miễn phí trong vòng 48 giờ đối với các trường hợp mô hình bị gãy, vỡ hoặc thiếu phụ kiện do vận chuyển hay lỗi sản xuất. Bạn chỉ cần quay lại video clip liền mạch lúc mở kiện hàng và gửi qua Zalo hoặc Fanpage.'
      },
      {
        q: 'Bóc ra mẫu trùng hoặc không đúng ý thích có được đổi sang mẫu khác không?',
        a: 'Vì đặc thù ngẫu nhiên của hộp mù blindbox, tiệm không hỗ trợ đổi trả nếu mẫu mở ra không hợp sở thích cá nhân. Tuy nhiên bạn có thể kết nối với cộng đồng khách hàng của tiệm để trao đổi mẫu trùng.'
      }
    ]
  },
  {
    id: 'thanh-toan',
    category: 'Thanh Toán & Đặt Hàng',
    items: [
      {
        q: 'Tiệm hỗ trợ những phương thức thanh toán nào?',
        a: 'Bạn có thể chọn thanh toán tiền mặt khi nhận hàng (COD) hoặc chuyển khoản quét mã QR ngân hàng 24/7. Hoàn toàn không phát sinh thêm phụ phí.'
      },
      {
        q: 'Đặt hàng có bắt buộc phải đăng ký tài khoản không?',
        a: 'Không cần. Bạn chỉ mất 30 giây điền họ tên, số điện thoại và địa chỉ tại Hà Nội là hoàn tất đơn hàng.'
      }
    ]
  }
];

export default function FAQPage() {
  const [openKey, setOpenKey] = useState('san-pham-0');

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '940px' }}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          <span>/</span>
          <span style={{ color: 'var(--ink)', fontWeight: '700' }}>Câu hỏi thường gặp</span>
        </nav>

        <div className="page-hero-band">
          <h1>Giải Đáp Thắc Mắc (FAQ)</h1>
          <p>
            Mọi thông tin bạn cần biết về quy chuẩn nguyên seal 100%, thời gian giao hỏa tốc nội thành Hà Nội và chính sách bảo hành 1 đổi 1 trong 48 giờ tại Bóc Là Mê.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {FAQ_CATEGORIES.map((group) => (
            <section key={group.id}>
              <h2 style={{ fontSize: 'var(--t-lead)', marginBottom: '16px' }}>
                {group.category}
              </h2>
              <div className="faq-list">
                {group.items.map((item, idx) => {
                  const key = `${group.id}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div key={key} className={`accordion ${isOpen ? 'open' : ''}`}>
                      <button
                        type="button"
                        className="accordion-header"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                      >
                        <span>{item.q}</span>
                        <span className="accordion-icon" aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </span>
                      </button>
                      <div className="accordion-body">
                        <div className="accordion-inner">
                          <div className="accordion-content">{item.a}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div style={{
          marginTop: '56px',
          background: 'var(--ink)',
          color: '#FFFFFF',
          padding: '40px 28px',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'flex-start',
        }}>
          <h2 style={{ fontSize: 'var(--t-h2)', color: '#FFFFFF' }}>
            Vẫn còn thắc mắc cần tư vấn ngay?
          </h2>
          <p style={{ color: '#D4DCE0', maxWidth: '54ch', lineHeight: 1.6 }}>
            Đội ngũ Bóc Là Mê trực tuyến từ 8:00 đến 22:30 mỗi ngày qua Hotline, Zalo và Messenger.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '4px' }}>
            <Link href="/lien-he" className="btn btn-primary">
              Mở trang Liên hệ
            </Link>
            <a href="tel:0335677228" className="btn btn-secondary">
              Gọi Hotline: 0335 677 228
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
