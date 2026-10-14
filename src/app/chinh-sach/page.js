import Link from 'next/link';

export const metadata = {
  title: 'Chính Sách & Cam Kết – BÓC LÀ MÊ',
  description: 'Cam kết 100% nguyên seal niêm phong, chính sách bảo hành 1 đổi 1 trong 48h và quy cách đóng gói chống sốc 3 lớp an toàn.',
};

export default function PolicyPage() {
  return (
    <div className="container" style={{ padding: 'var(--space-3xl) var(--space-md)', maxWidth: '840px' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', marginBottom: '8px' }}>
          Chính Sách & Cam Kết Bán Hàng
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
          Tại <strong>BÓC LÀ MÊ</strong>, chúng tôi coi trọng sự hồi hộp, niềm vui bất ngờ và sự công bằng của mỗi khách hàng!
        </p>
      </div>

      <div style={{ background: '#FFFFFF', padding: 'var(--space-2xl)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2xl)' }}>
        {/* Section 1 */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>🔒</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px' }}>1. Cam Kết Nguyên Seal 100%</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '12px' }}>
            Mỗi chiếc túi mù (blind bag) và hộp mù (blind box) bán ra tại BÓC LÀ MÊ đều được nhập khẩu chính ngạch từ các studio sản xuất mô hình uy tín. Chúng tôi cam kết tuyệt đối:
          </p>
          <ul style={{ paddingLeft: '24px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <li><strong>Không soi đèn pin công suất lớn</strong> để xem trước mẫu bên trong.</li>
            <li><strong>Không rạch mép hay khoét lỗ</strong> ở đáy túi hoặc góc hộp.</li>
            <li><strong>Không sử dụng cân tiểu ly</strong> để chọn lọc hay tráo đổi mẫu Secret.</li>
            <li>Mọi đơn hàng đều được bốc ngẫu nhiên từ kho, đảm bảo xác suất trúng mẫu hiếm hoàn toàn tự nhiên và công bằng cho mọi khách hàng.</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>📦</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px' }}>2. Quy Chuẩn Đóng Gói Chống Va Đập</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '12px' }}>
            Chúng tôi hiểu rằng hộp mô hình móp méo sẽ làm giảm niềm vui của người sưu tầm. Vì vậy, quy trình đóng gói tại BÓC LÀ MÊ tuân thủ nghiêm ngặt:
          </p>
          <ul style={{ paddingLeft: '24px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <li>Quấn tối thiểu <strong>3 lớp màng bóng khí chống sốc (bubble wrap)</strong>.</li>
            <li>Đặt trong thùng carton 3 lớp cứng cáp, chèn xốp hoặc giấy nén để tránh xô lệch.</li>
            <li>Dán băng keo niêm phong thương hiệu <strong>BÓC LÀ MÊ</strong> ở miệng thùng.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>🛡️</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px' }}>3. Chính Sách Đổi Trả Trong 48 Giờ</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '12px' }}>
            Vì đặc thù của sản phẩm túi mù bất ngờ, shop <strong>không áp dụng trả hàng nếu quý khách không thích mẫu figure vừa bóc ra</strong>. Tuy nhiên, shop luôn bảo vệ tối đa quyền lợi của bạn trong các trường hợp sau:
          </p>
          <ul style={{ paddingLeft: '24px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <li><strong>Lỗi kỹ thuật từ nhà sản xuất:</strong> Figure bị gãy chi tiết, thiếu phụ kiện, sai lệch màu nghiêm trọng.</li>
            <li><strong>Hư hại do vận chuyển:</strong> Túi mù bên trong bị rách toác sẵn trước khi bạn khui kiện hàng.</li>
          </ul>
          <div style={{ marginTop: '14px', padding: '14px', background: 'rgba(255, 92, 154, 0.08)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--accent-pink)', fontSize: '14px', color: 'var(--text-primary)' }}>
            <strong>Lưu ý quan trọng:</strong> Quý khách vui lòng quay lại video clip unbox mở kiện hàng liền mạch từ lúc chưa cắt băng dính niêm phong ngoài thùng carton đến khi xé túi mù để được hỗ trợ 1 đổi 1 hoặc hoàn tiền nhanh nhất trong vòng 48h.
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>🚚</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px' }}>4. Vận Chuyển & Giao Hàng</h2>
          </div>
          <ul style={{ paddingLeft: '24px', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            <li><strong>Khu vực phục vụ:</strong> Shop hiện tại <strong>chỉ nhận giao hàng trong khu vực Hà Nội</strong>.</li>
            <li><strong>Phí vận chuyển:</strong> <strong style={{ color: 'var(--accent-green)' }}>Miễn phí vận chuyển 100% (Freeship)</strong> cho tất cả các đơn hàng, không giới hạn giá trị.</li>
            <li><strong>Thời gian giao:</strong> Đơn hàng sẽ được bọc chống sốc kỹ càng và giao nhanh chóng tận tay bạn.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '28px' }}>💳</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px' }}>5. Phương Thức Thanh Toán Linh Hoạt</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            BÓC LÀ MÊ hỗ trợ đa dạng phương thức thanh toán an toàn: Tiền mặt khi nhận hàng (COD), Chuyển khoản QR ngân hàng 24/7 không mất phí, Ví điện tử MoMo, Thẻ ATM/Visa nội địa.
          </p>
        </section>

        <div style={{ textAlign: 'center', paddingTop: 'var(--space-md)', borderTop: '1px solid var(--border-light)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-md)', fontSize: '14px' }}>
            Mọi thắc mắc cần giải đáp, đừng ngần ngại liên hệ với chúng tôi qua Zalo hoặc Hotline 1900 6868.
          </p>
          <Link href="/san-pham" className="btn btn-primary">
            Quay lại mua sắm ngay
          </Link>
        </div>
      </div>
    </div>
  );
}
