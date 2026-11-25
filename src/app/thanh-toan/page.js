'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useInventory } from '@/context/InventoryContext';
import { useAuth } from '@/context/AuthContext';
import { usePersonalization } from '@/context/PersonalizationContext';
import { formatPrice } from '@/data/products';

const BANK_INFO = {
  bankId: 'TPB',
  bankName: 'TPBank (Ngân hàng TMCP Tiên Phong)',
  accountNo: '00001210180',
  accountName: 'HOANG CHI PHUOC',
  accountDisplayName: 'HOANG CHI PHUOC',
  staticQrImage: '/images/qr-thanh-toan.jpg',
};

export default function CheckoutPage() {
  const { items, totalPrice, removeItem, updateQuantity, clearCart, closeCart } = useCart();
  const { refreshInventory } = useInventory();
  const { user } = useAuth();
  const { recordOrder } = usePersonalization();

  useEffect(() => {
    closeCart();
  }, [closeCart]);

  // Form fields
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    province: 'Hà Nội',
    note: '',
  });

  useEffect(() => {
    if (user && user.role === 'customer') {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        phone: prev.phone || user.phone || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  const [shippingMethod, setShippingMethod] = useState('standard'); // standard (25k), express (40k)
  const [paymentMethod, setPaymentMethod] = useState('cod'); // cod, qr, momo, vnpay
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  // Order submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [copiedKey, setCopiedKey] = useState('');
  const [qrViewMode, setQrViewMode] = useState('dynamic'); // 'dynamic' | 'static'

  const handleCopy = (text, key) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2000);
    }
  };

  const shippingCost = 0; // Luôn miễn phí vận chuyển tại Hà Nội
  const discount = appliedCoupon === 'BOCLAME10'
    ? Math.round(totalPrice * 0.1)
    : appliedCoupon === 'BOCLAME20K'
      ? Math.min(totalPrice, 20000)
    : 0;
  const finalTotal = Math.max(0, totalPrice - discount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (['BOCLAME10', 'FREESHIP', 'BOCLAME20K'].includes(couponCode.trim().toUpperCase())) {
      setAppliedCoupon(couponCode.trim().toUpperCase());
      setCouponApplied(true);
    } else {
      setAppliedCoupon('');
      setCouponApplied(false);
      alert('Mã giảm giá không hợp lệ. Hãy thử BOCLAME10, BOCLAME20K hoặc FREESHIP.');
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.');
      return;
    }

    if (!/^0\d{9}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      alert('Vui lòng nhập số điện thoại Việt Nam gồm 10 chữ số.');
      return;
    }

    if (items.length === 0) {
      alert('Giỏ hàng của bạn đang trống! Vui lòng chọn sản phẩm trước.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: formData,
          items: items.map((item) => ({
            id: item.id,
            productId: item.productId || (typeof item.id === 'string' && item.id.includes('-') ? Number(item.id.split('-')[0]) : Number(item.id)),
            packOption: item.packOption || (typeof item.id === 'string' && item.id.includes('-') ? item.id.split('-')[1] : 'single'),
            packLabel: item.packLabel || '',
            quantity: item.quantity,
            price: item.price,
            name: item.name,
            unitsPerPack: item.unitsPerPack || 1,
          })),
          shippingMethod,
          paymentMethod,
          couponCode: appliedCoupon,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Không thể tạo đơn hàng.');
      clearCart();
      refreshInventory();
      recordOrder(result.order);
      setOrderCompleted(result.order);
      try {
        const utmCampaign = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('blm_utm_campaign') || '' : '';
        const utmSource = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('blm_utm_source') || '' : '';
        fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ eventName: 'purchase', utmSource, utmCampaign }),
        }).catch(() => {});
      } catch {}
    } catch (error) {
      setSubmitError(error.message || 'Có lỗi khi gửi đơn. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // If order completed successfully
  if (orderCompleted) {
    const isQr = orderCompleted.paymentMethod === 'qr';
    const qrUrl = isQr
      ? `https://img.vietqr.io/image/${BANK_INFO.bankId}-${BANK_INFO.accountNo}-compact2.png?amount=${orderCompleted.total}&addInfo=${encodeURIComponent(orderCompleted.orderId)}&accountName=${encodeURIComponent(BANK_INFO.accountName)}`
      : null;

    return (
      <div className="container" style={{ padding: 'var(--space-4xl) var(--space-md)', maxWidth: '680px' }}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-3xl) var(--space-xl)',
          textAlign: 'center',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--border-light)'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            background: 'rgba(43, 196, 168, 0.12)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto var(--space-md)'
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', color: 'var(--accent-green)', marginBottom: '8px' }}>
            Đặt Hàng Thành Công!
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: 'var(--space-xl)' }}>
            Cảm ơn bạn đã tin tưởng <strong>BÓC LÀ MÊ</strong>! {isQr ? 'Vui lòng hoàn tất chuyển khoản bên dưới để shop đóng gói bọc chống sốc gửi ngay nhé.' : 'Túi mù của bạn đang được chuyển đến khâu đóng gói bọc chống sốc.'}
          </p>

          {/* QR Transfer Box if customer selected QR */}
          {isQr && (
            <div style={{
              background: '#FAF5FF',
              border: '2px solid #E9D5FF',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-lg)',
              marginBottom: 'var(--space-xl)',
              textAlign: 'center',
            }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(124, 58, 237, 0.1)', color: 'var(--cta-primary)', padding: '5px 14px', borderRadius: '20px', fontWeight: '800', fontSize: '13px', marginBottom: '12px' }}>
                <span>⚡ QUÉT MÃ VIETQR TPBANK THANH TOÁN 24/7</span>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.5 }}>
                Mở App ngân hàng bất kỳ để quét mã. Số tiền và mã đơn hàng đã được điền sẵn chính xác!
              </p>

              {/* Mode Switcher: Dynamic VietQR or Original TPBank Card */}
              <div style={{ display: 'inline-flex', background: '#EDE9FE', padding: '4px', borderRadius: '10px', gap: '4px', marginBottom: '14px', maxWidth: '100%', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => setQrViewMode('dynamic')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    border: 'none',
                    cursor: 'pointer',
                    background: qrViewMode === 'dynamic' ? '#FFFFFF' : 'transparent',
                    color: qrViewMode === 'dynamic' ? 'var(--cta-primary)' : 'var(--text-secondary)',
                    boxShadow: qrViewMode === 'dynamic' ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  ⚡ QR Tự Điền Tiền ({formatPrice(orderCompleted.total)})
                </button>
                <button
                  type="button"
                  onClick={() => setQrViewMode('static')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    border: 'none',
                    cursor: 'pointer',
                    background: qrViewMode === 'static' ? '#FFFFFF' : 'transparent',
                    color: qrViewMode === 'static' ? 'var(--cta-primary)' : 'var(--text-secondary)',
                    boxShadow: qrViewMode === 'static' ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  📷 Thẻ QR Gốc TPBank
                </button>
              </div>

              {/* QR Image Display */}
              <div style={{
                display: 'inline-block',
                background: '#FFFFFF',
                padding: '14px',
                borderRadius: '16px',
                boxShadow: '0 8px 24px rgba(124, 58, 237, 0.12)',
                marginBottom: '16px',
                border: '1px solid #E2E8F0',
                maxWidth: '100%',
              }}>
                <Image
                  src={qrViewMode === 'dynamic' ? qrUrl : BANK_INFO.staticQrImage}
                  alt="Mã VietQR TPBank - HOANG CHI PHUOC"
                  width={260}
                  height={qrViewMode === 'dynamic' ? 260 : 380}
                  style={{
                    width: qrViewMode === 'dynamic' ? '230px' : '230px',
                    height: 'auto',
                    maxHeight: '380px',
                    objectFit: 'contain',
                    borderRadius: '8px',
                    margin: '0 auto',
                  }}
                  unoptimized
                />
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px', fontWeight: '600' }}>
                  {qrViewMode === 'dynamic'
                    ? 'Napas 247 • Tự động điền số tiền & mã đơn'
                    : 'Thẻ QR chính thức • TPBank HOANG CHI PHUOC'}
                </div>
              </div>

              {/* Bank Account Details Table */}
              <div style={{ background: '#FFFFFF', borderRadius: '12px', padding: '14px', border: '1px solid #E2E8F0', textAlign: 'left', maxWidth: '420px', margin: '0 auto 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px dashed #E2E8F0' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Ngân hàng:</span>
                  <strong style={{ fontSize: '13px' }}>{BANK_INFO.bankName}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px dashed #E2E8F0' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Chủ tài khoản:</span>
                  <strong style={{ fontSize: '13px', color: 'var(--cta-primary)' }}>{BANK_INFO.accountDisplayName}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px dashed #E2E8F0' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Số tài khoản:</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <strong style={{ fontSize: '14px', letterSpacing: '0.5px' }}>{BANK_INFO.accountNo}</strong>
                    <button
                      type="button"
                      onClick={() => handleCopy(BANK_INFO.accountNo, 'stk')}
                      style={{ fontSize: '11px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}
                    >
                      {copiedKey === 'stk' ? '✓ Đã chép' : 'Sao chép'}
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px dashed #E2E8F0' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Số tiền:</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <strong style={{ fontSize: '15px', color: 'var(--accent-pink)' }}>{formatPrice(orderCompleted.total)}</strong>
                    <button
                      type="button"
                      onClick={() => handleCopy(String(orderCompleted.total), 'amount')}
                      style={{ fontSize: '11px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}
                    >
                      {copiedKey === 'amount' ? '✓ Đã chép' : 'Sao chép'}
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Nội dung CK:</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <strong style={{ fontSize: '14px', color: 'var(--accent-green)', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>{orderCompleted.orderId}</strong>
                    <button
                      type="button"
                      onClick={() => handleCopy(orderCompleted.orderId, 'code')}
                      style={{ fontSize: '11px', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}
                    >
                      {copiedKey === 'code' ? '✓ Đã chép' : 'Sao chép'}
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={`https://m.me/61595107913027?text=${encodeURIComponent(`Chào shop, mình vừa chuyển khoản đơn hàng ${orderCompleted.orderId} (${formatPrice(orderCompleted.total)}). Shop kiểm tra giúp mình nhé!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ background: '#006AFF', color: '#FFF', borderColor: '#006AFF', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700' }}
                >
                  💬 Nhắn tin báo shop qua Messenger
                </a>
              </div>
            </div>
          )}

          <div style={{ background: 'var(--bg-primary)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-xl)', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Mã đơn hàng:</span>
              <strong style={{ color: 'var(--cta-primary)', fontSize: '17px' }}>{orderCompleted.orderId}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Người nhận:</span>
              <span>{orderCompleted.customer.fullName} ({orderCompleted.customer.phone})</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Địa chỉ:</span>
              <span>{orderCompleted.customer.address}, {orderCompleted.customer.province}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Hình thức thanh toán:</span>
              <strong style={{ color: isQr ? 'var(--cta-primary)' : 'var(--text-primary)' }}>
                {orderCompleted.paymentMethod === 'cod' && 'Thanh toán khi nhận hàng (COD)'}
                {orderCompleted.paymentMethod === 'qr' && 'Chuyển khoản VietQR ngân hàng'}
                {orderCompleted.paymentMethod === 'momo' && 'Ví điện tử MoMo'}
                {orderCompleted.paymentMethod === 'vnpay' && 'Cổng thanh toán VNPAY'}
              </strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-medium)', paddingTop: '8px', marginTop: '8px' }}>
              <span style={{ fontWeight: '700' }}>Tổng thanh toán:</span>
              <strong style={{ color: 'var(--accent-pink)', fontSize: '20px', fontFamily: 'var(--font-heading)' }}>
                {formatPrice(orderCompleted.total)}
              </strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href={`/tra-cuu-don-hang?code=${orderCompleted.orderId}&phone=${orderCompleted.customer.phone}`}
              className="btn btn-primary"
            >
              Tra cứu tiến độ đơn hàng
            </Link>
            <Link href="/san-pham" className="btn btn-outline">
              Tiếp tục mua hàng
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) var(--space-md)' }}>
      {/* Title */}
      <div style={{ marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', marginBottom: '8px' }}>
          Thanh Toán Đơn Hàng
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
          Đặt hàng nhanh không cần tài khoản • Bảo mật thông tin tuyệt đối
        </p>
      </div>

      <div className="checkout-grid">
        {/* Left column: Customer Details, Shipping, Payment */}
        <form onSubmit={handleSubmitOrder} className="checkout-form">
          {submitError && <p role="alert" style={{ color: '#B42318', background: '#FEF3F2', padding: '12px 14px', borderRadius: '10px' }}>{submitError}</p>}
          {/* 1. Customer Information */}
          <div className="checkout-section">
            <h2 className="checkout-section-title">
              1. Thông Tin Nhận Hàng
            </h2>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fullName">Họ và tên người nhận *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Ví dụ: Nguyễn Văn An"
                  value={formData.fullName}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Số điện thoại nhận hàng *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Ví dụ: 0987654321"
                  value={formData.phone}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email (nhận mã tra cứu & thông báo vận chuyển)</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="email@example.com"
                value={formData.email}
                onChange={handleFormChange}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="province">Khu vực giao hàng *</label>
                <select
                  id="province"
                  name="province"
                  value={formData.province}
                  onChange={handleFormChange}
                >
                  <option value="Hà Nội">Hà Nội (Giao nhanh nội thành)</option>
                </select>
                <small style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                  Lưu ý: Shop hiện chỉ hỗ trợ giao hàng tại khu vực Hà Nội.
                </small>
              </div>
              <div className="form-group">
                <label htmlFor="address">Địa chỉ chi tiết (Số nhà, đường, phường/xã, quận) *</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Ví dụ: Số 18 ngõ 25 phố Trần Đại Nghĩa, Hai Bà Trưng"
                  value={formData.address}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="note">Ghi chú cho shop / bưu tá (tùy chọn)</label>
              <textarea
                id="note"
                name="note"
                rows="2"
                placeholder="Ví dụ: Giao giờ hành chính, gọi trước khi đến..."
                value={formData.note}
                onChange={handleFormChange}
              />
            </div>
          </div>

          {/* 2. Shipping Methods */}
          <div className="checkout-section">
            <h2 className="checkout-section-title">
              2. Phương Thức Vận Chuyển
            </h2>

            <div className="payment-methods">
              <label className="payment-method selected">
                <input
                  type="radio"
                  name="shipping"
                  value="freeship_hn"
                  checked={true}
                  readOnly
                />
                <div style={{ flex: 1 }}>
                  <div className="payment-method-name">Giao hàng tiêu chuẩn Hà Nội (Freeship 100%)</div>
                  <div className="payment-method-desc">Đóng gói bọc bóng khí chống va đập, miễn phí ship toàn bộ đơn hàng</div>
                </div>
                <strong style={{ color: 'var(--accent-green)' }}>MIỄN PHÍ (0đ)</strong>
              </label>
            </div>
          </div>

          {/* 3. Payment Methods */}
          <div className="checkout-section">
            <h2 className="checkout-section-title">
              3. Hình Thức Thanh Toán
            </h2>

            <div className="payment-methods">
              <label className={`payment-method ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(43, 196, 168, 0.1)', color: 'var(--accent-green)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M6 12h.01M18 12h.01" />
                  </svg>
                </div>
                <div>
                  <div className="payment-method-name">Thanh toán khi nhận hàng (COD)</div>
                  <div className="payment-method-desc">Kiểm tra kiện hàng nguyên vẹn trước khi trả tiền cho bưu tá</div>
                </div>
              </label>

              <label className={`payment-method ${paymentMethod === 'qr' ? 'selected' : ''}`} style={{ cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="payment"
                  value="qr"
                  checked={paymentMethod === 'qr'}
                  onChange={() => setPaymentMethod('qr')}
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(124, 58, 237, 0.1)', color: 'var(--cta-primary)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="payment-method-name" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span>Chuyển khoản VietQR Ngân hàng</span>
                    <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-green)', padding: '2px 8px', borderRadius: '4px', fontWeight: '800' }}>Khuyên dùng • Miễn phí 24/7</span>
                  </div>
                  <div className="payment-method-desc">Quét mã QR qua app ngân hàng bất kỳ (TPBank, MB, VCB, Techcombank, MoMo...). Điền sẵn số tiền & mã đơn</div>
                </div>
              </label>

              <label className={`payment-method ${paymentMethod === 'momo' ? 'selected' : ''}`} style={{ opacity: 0.6 }}>
                <input
                  type="radio"
                  name="payment"
                  value="momo"
                  disabled
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M7 15h0M2 9.5h20" />
                  </svg>
                </div>
                <div>
                  <div className="payment-method-name">Ví điện tử MoMo · Sắp mở</div>
                  <div className="payment-method-desc">Khả dụng khi shop kết nối tài khoản thanh toán</div>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-buy btn-lg"
            style={{ width: '100%', fontSize: '18px' }}
            disabled={isSubmitting || items.length === 0}
            id="btn-submit-order"
          >
            {isSubmitting ? 'Đang xác nhận đơn hàng...' : `Xác nhận đặt hàng • ${formatPrice(finalTotal)}`}
          </button>
        </form>

        {/* Right column: Order Summary */}
        <div>
          <div className="order-summary">
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: 'var(--space-md)' }}>
              Đơn Hàng ({items.length} món)
            </h2>

            {items.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-xl) 0', color: 'var(--text-muted)' }}>
                <p style={{ marginBottom: '16px' }}>Chưa có sản phẩm nào trong giỏ hàng</p>
                <Link href="/san-pham" className="btn btn-secondary btn-sm">
                  Quay lại xem sản phẩm
                </Link>
              </div>
            ) : (
              <div>
                <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: 'var(--space-md)' }}>
                  {items.map((item) => (
                    <div key={item.id} className="order-item">
                      <div className="order-item-image">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={64}
                          height={64}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div className="order-item-name">{item.name}</div>
                        <div className="order-item-qty">
                          Số lượng: {item.quantity} × {formatPrice(item.price)}
                        </div>
                      </div>
                      <div className="order-item-price">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Coupon input */}
                <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px', marginBottom: 'var(--space-md)' }}>
                  <input
                    type="text"
                    placeholder="Mã giảm giá (thử: BOCLAME10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    style={{ flex: 1, padding: '10px 12px', border: '1px solid var(--border-medium)', borderRadius: 'var(--radius-md)', fontSize: '14px' }}
                  />
                  <button type="submit" className="btn btn-outline btn-sm">
                    Áp dụng
                  </button>
                </form>

                {couponApplied && (
                  <div style={{ fontSize: '13px', color: 'var(--accent-green)', fontWeight: '600', marginBottom: 'var(--space-md)' }}>
                    ✓ Đã áp dụng mã giảm giá thành công!
                  </div>
                )}

                {/* Totals */}
                <div className="order-totals">
                  <div className="order-row">
                    <span style={{ color: 'var(--text-secondary)' }}>Tạm tính:</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="order-row">
                    <span style={{ color: 'var(--text-secondary)' }}>Phí vận chuyển:</span>
                    <span>{shippingCost === 0 ? 'Miễn phí' : formatPrice(shippingCost)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="order-row">
                      <span style={{ color: 'var(--accent-pink)' }}>Giảm giá:</span>
                      <span style={{ color: 'var(--accent-pink)' }}>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="order-row total">
                    <span>Tổng cộng:</span>
                    <span className="order-row-value">{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: 'var(--accent-green)' }}>
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span>Đơn hàng được bảo mật bởi BÓC LÀ MÊ. Bạn có quyền kiểm tra bao bì niêm phong trước khi thanh toán.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
