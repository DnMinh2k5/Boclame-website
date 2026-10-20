'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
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
  const [lookupMessage, setLookupMessage] = useState('');

  const handleTrack = async (codeToUse, phoneToUse) => {
    const c = (codeToUse || orderCode).trim().toUpperCase();
    const p = (phoneToUse || phone).trim();

    if (!c || !p) {
      alert('Vui lòng nhập cả Mã đơn hàng và Số điện thoại đặt hàng.');
      return;
    }

    setLoading(true);
    setSearched(true);
    setLookupMessage('');
    setTrackingResult(null);
    try {
      const response = await fetch(`/api/orders/track?code=${encodeURIComponent(c)}&phone=${encodeURIComponent(p)}`, { cache: 'no-store' });
      const matched = await response.json();
      if (!response.ok) throw new Error(matched.message || 'Không thể tra cứu đơn hàng.');
      const statusMap = {
        pending: 'Chờ tiếp nhận đơn',
        processing: 'Đang đóng gói chống sốc',
        delivering: 'Đang vận chuyển',
        completed: 'Đã giao hàng thành công',
        cancelled: 'Đơn đã hủy',
      };
      setTrackingResult({
        orderCode: matched.orderId,
        status: statusMap[matched.status] || 'Đang xử lý đơn',
        carrier: ['delivering', 'completed'].includes(matched.status) ? 'Đang cập nhật' : 'Chưa bàn giao',
        shipper: 'Thông tin vận chuyển sẽ cập nhật sau khi shop bàn giao đơn',
        estimatedDelivery: matched.status === 'completed' ? 'Đã nhận hàng' : 'Chưa có ngày dự kiến',
        items: (matched.items || []).map((item) => ({
          name: item.name,
          qty: item.quantity || 1,
          price: formatPrice(item.price || 0),
        })),
        timeline: [
          { time: new Date(matched.createdAt).toLocaleString('vi-VN'), title: 'Đơn hàng được tiếp nhận', desc: 'Shop đã nhận được đơn hàng của bạn.', done: true },
          { time: 'Tiếp theo', title: 'Đang chuẩn bị đơn hàng', desc: 'Shop đang kiểm tra và đóng gói sản phẩm.', done: ['processing', 'delivering', 'completed'].includes(matched.status) },
          { time: 'Sau khi bàn giao', title: 'Đơn vị vận chuyển tiếp nhận', desc: 'Thông tin vận chuyển sẽ cập nhật khi shop bàn giao đơn.', done: ['delivering', 'completed'].includes(matched.status) },
          { time: 'Giao hàng', title: 'Phát tới tay người nhận', desc: 'Đơn hàng hoàn tất.', done: matched.status === 'completed' },
        ],
      });
    } catch (error) {
      setLookupMessage(error.message || 'Có lỗi khi tra cứu đơn. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialCode && initialPhone) {
      handleTrack(initialCode, initialPhone);
    }
  }, [initialCode, initialPhone]);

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
        <div className="tracking-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--primary)' }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        </div>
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
              {loading ? 'Đang tra cứu...' : 'Tra cứu ngay'}
            </button>
          </div>
        </form>
      </div>

      {lookupMessage && <p role="alert" style={{ textAlign: 'center', marginTop: 'var(--space-lg)', color: 'var(--accent-pink)' }}>{lookupMessage}</p>}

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
            <div className="tracking-status-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(43, 196, 168, 0.1)', color: 'var(--accent-green)', flexShrink: 0 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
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
            Cần hỗ trợ thay đổi địa chỉ hoặc giờ nhận hàng? Liên hệ Hotline/Zalo <strong style={{ color: 'var(--cta-primary)' }}>0335 677 228</strong> hoặc <a href="https://m.me/61595107913027" target="_blank" rel="noopener noreferrer" style={{ color: '#006AFF', fontWeight: '700', textDecoration: 'underline' }}>Chat Messenger với shop</a>.
          </div>
        </div>
      )}

      {searched && !trackingResult && !lookupMessage && !loading && (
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
