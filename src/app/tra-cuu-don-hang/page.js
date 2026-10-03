'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getStoredOrders } from '@/data/orders';
import { formatPrice } from '@/data/products';

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get('code') || '';
  const initialPhone = searchParams.get('phone') || '';

  const [orderCode, setOrderCode] = useState(initialCode);
  const [phone, setPhone] = useState(initialPhone);
  const [trackingResult, setTrackingResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTrack = (codeToUse, phoneToUse) => {
    const c = (codeToUse || orderCode).trim().toUpperCase();
    const p = (phoneToUse || phone).trim();

    if (!c || !p) {
      alert('Vui lòng nhập cả Mã đơn hàng và Số điện thoại đặt hàng.');
      return;
    }

    setLoading(true);
    setSearched(true);

    setTimeout(() => {
      const orders = getStoredOrders();
      const matched = orders.find(o =>
        o.orderId.toUpperCase() === c &&
        (o.customer?.phone?.replace(/\D/g, '') === p.replace(/\D/g, '') || !p)
      );

      if (matched) {
        const statusMap = {
          pending: 'Chờ tiếp nhận đơn ⏳',
          processing: 'Đang đóng gói chống sốc 📦',
          delivering: 'Đang vận chuyển hỏa tốc 🛵',
          completed: 'Đã giao hàng thành công 🎉',
          cancelled: 'Đơn đã hủy ❌'
        };

        setTrackingResult({
          orderCode: matched.orderId,
          phone: matched.customer.phone,
          customerName: matched.customer.fullName,
          status: statusMap[matched.status] || 'Đang xử lý đơn',
          carrier: matched.status === 'delivering' || matched.status === 'completed' ? 'Đang cập nhật' : 'Chưa bàn giao',
          shipper: 'Thông tin vận chuyển sẽ cập nhật sau khi shop bàn giao đơn',
          estimatedDelivery: matched.status === 'completed' ? 'Đã nhận hàng' : 'Chưa có ngày dự kiến',
          items: matched.items.map(i => ({
            name: i.name,
            qty: i.quantity || 1,
            price: formatPrice(i.price || 19000),
          })),
          timeline: [
            { time: matched.createdAt, title: 'Đơn hàng được khởi tạo', desc: 'Đã lưu thông tin người nhận và chuẩn bị bốc hộp niêm phong', done: true },
            { time: 'Tiếp theo', title: 'Kiểm tra & bọc chống sốc 3 lớp', desc: 'Shop đang chuẩn bị đơn hàng', done: matched.status !== 'pending' },
            { time: 'Sau khi bàn giao', title: 'Đơn vị vận chuyển tiếp nhận', desc: 'Thông tin giao hàng sẽ xuất hiện khi đơn được bàn giao', done: matched.status === 'delivering' || matched.status === 'completed' },
            { time: 'Giao hàng', title: 'Phát tới tay người nhận', desc: 'Kiểm tra hộp carton và nhận hàng', done: matched.status === 'completed' },
          ]
        });
      } else {
        setTrackingResult(null);
      }
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    if (initialCode && initialPhone) {
      handleTrack(initialCode, initialPhone);
    }
  }, [initialCode, initialPhone]);

  const loadSample = () => {
    setOrderCode('BLM-88219');
    setPhone('0987654321');
    handleTrack('BLM-88219', '0987654321');
  };

  return (
    <div className="container" style={{ padding: 'var(--space-3xl) var(--space-md)', maxWidth: '720px' }}>
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', marginBottom: '8px' }}>
          Tra Cứu Hành Trình Đơn Hàng
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
          Nhập số điện thoại và mã đơn để xem túi mù của bạn đang ở đâu trên đường đến tay bạn!
        </p>
      </div>

      {/* Search Form Card */}
      <div className="tracking-form-card">
        <div className="tracking-icon">📦</div>
        <form onSubmit={(e) => { e.preventDefault(); handleTrack(); }}>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label htmlFor="track-phone">Số điện thoại đặt hàng</label>
            <input
              type="tel"
              id="track-phone"
              placeholder="Ví dụ: 0987654321"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label htmlFor="track-code">Mã đơn hàng</label>
            <input
              type="text"
              id="track-code"
              placeholder="Ví dụ: BLM-88219"
              value={orderCode}
              onChange={(e) => setOrderCode(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 1 }}
              disabled={loading}
              id="btn-track-submit"
            >
              {loading ? '🔍 Đang tra cứu...' : 'Tra cứu ngay'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={loadSample}
              title="Điền dữ liệu mẫu để thử ngay"
            >
              Xem đơn mẫu
            </button>
          </div>
        </form>
      </div>

      {/* Result Section */}
      {trackingResult && (
        <div className="tracking-result">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-light)', paddingBottom: 'var(--space-md)', marginBottom: 'var(--space-lg)', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Mã đơn hàng:</span>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', color: 'var(--cta-primary)' }}>
                {trackingResult.orderCode}
              </h2>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Dự kiến giao:</span>
              <div style={{ fontWeight: '700', color: 'var(--accent-pink)' }}>
                {trackingResult.estimatedDelivery}
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="tracking-status">
            <div className="tracking-status-icon">🛵</div>
            <div>
              <div className="tracking-status-text">{trackingResult.status}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Đơn vị vận chuyển: {trackingResult.carrier} • Shipper: {trackingResult.shipper}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: 'var(--space-md)' }}>
              Nhật ký hành trình
            </h3>
            <div className="tracking-timeline">
              {trackingResult.timeline.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <div style={{
                    position: 'absolute',
                    left: '-26px',
                    top: '2px',
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: item.current ? 'var(--accent-green)' : 'var(--cta-primary)',
                    border: '3px solid #FFF',
                    boxShadow: '0 0 0 2px var(--border-medium)',
                  }} />
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>
                    {item.time}
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '15px', color: item.current ? 'var(--accent-green)' : 'var(--text-primary)' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Products in this order */}
          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 'var(--space-md)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: 'var(--space-sm)' }}>
              Sản phẩm trong kiện hàng
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {trackingResult.items.map((prod, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', padding: '6px 0', borderBottom: '1px dashed var(--border-light)' }}>
                  <span>{prod.name} (x{prod.qty})</span>
                  <strong>{prod.price}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Assistance */}
          <div style={{ marginTop: 'var(--space-xl)', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
            Cần hỗ trợ thay đổi địa chỉ hoặc giờ nhận hàng? Gọi ngay Hotline: <strong style={{ color: 'var(--cta-primary)' }}>1900 6868</strong>
          </div>
        </div>
      )}

      {searched && !trackingResult && !loading && (
        <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)', padding: 'var(--space-xl)', background: '#FFF', borderRadius: 'var(--radius-lg)' }}>
          <p style={{ color: 'var(--accent-pink)', fontWeight: '600' }}>Không tìm thấy đơn hàng với thông tin trên.</p>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Vui lòng kiểm tra lại số điện thoại hoặc mã đơn.</p>
        </div>
      )}
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: 'var(--space-4xl)', textAlign: 'center' }}>Đang tải trang tra cứu...</div>}>
      <TrackingContent />
    </Suspense>
  );
}
