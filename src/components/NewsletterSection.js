'use client';

import { useState } from 'react';

export default function NewsletterSection({ compact = false, source = 'Trang chủ' }) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string, voucher?: string }
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: clean, source }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Không thể đăng ký lúc này.');
      setStatus({ type: 'success', text: data.message, voucher: data.voucher || 'BOCLAME10' });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyVoucher = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('BOCLAME10');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`newsletter-band ${compact ? 'compact' : ''}`}>
      <div className="newsletter-copy">
        <span className="newsletter-kicker">Bản tin ưu đãi · Email Marketing</span>
        <h3>Nhận thông báo đợt hàng mới &amp; mã giảm 10%</h3>
        <p>
          Đăng ký email để nhận tin sớm nhất khi về mẫu Thần Tài, Capybara đợt mới và nhận ngay mã giảm giá <strong>BOCLAME10</strong> cho đơn tiếp theo.
        </p>
      </div>

      <div className="newsletter-form-wrap">
        <form onSubmit={handleSubmit} className="newsletter-form">
          <label htmlFor={`newsletter-email-${compact ? 'c' : 'h'}`} className="visually-hidden">
            Địa chỉ email nhận ưu đãi
          </label>
          <input
            id={`newsletter-email-${compact ? 'c' : 'h'}`}
            type="email"
            required
            placeholder="Nhập email của bạn (vd: tenban@gmail.com)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
          />
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Đang gửi…' : 'Nhận mã -10%'}
          </button>
        </form>

        {status && (
          <div
            role={status.type === 'error' ? 'alert' : 'status'}
            className={`newsletter-status ${status.type}`}
          >
            <span>{status.text}</span>
            {status.voucher && (
              <button
                type="button"
                onClick={handleCopyVoucher}
                className="newsletter-copy-btn"
              >
                {copied ? '✓ Đã copy BOCLAME10' : 'Copy BOCLAME10'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
