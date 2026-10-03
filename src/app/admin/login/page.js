'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch('/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password'),
          pin: formData.get('pin'),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Đăng nhập chưa thành công.');
      router.replace('/admin');
      router.refresh();
    } catch (loginError) {
      setError(loginError.message || 'Không thể kết nối. Vui lòng thử lại.');
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container" style={{ maxWidth: '480px', paddingTop: 'var(--space-4xl)', paddingBottom: 'var(--space-4xl)' }}>
      <section style={{ background: '#FFF', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', padding: 'var(--space-2xl)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <div style={{ fontSize: '42px', marginBottom: '8px' }}>🔐</div>
          <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Đăng nhập quản trị</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Nhập tài khoản, mật khẩu và mã xác thực 4 số.</p>
        </div>

        <p style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
          <Link href="/" style={{ color: 'var(--cta-primary)', fontWeight: 700 }}>← Về cửa hàng</Link>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-email">Email quản trị</label>
            <input id="admin-email" name="email" type="email" autoComplete="username" required />
          </div>
          <div className="form-group">
            <label htmlFor="admin-password">Mật khẩu</label>
            <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
          </div>
          <div className="form-group">
            <label htmlFor="admin-pin">Mã xác thực 4 số</label>
            <input id="admin-pin" name="pin" type="password" inputMode="numeric" pattern="[0-9]{4}" minLength={4} maxLength={4} autoComplete="one-time-code" required />
          </div>

          {error && <p role="alert" style={{ color: '#B42318', fontSize: '14px', marginBottom: 'var(--space-md)' }}>{error}</p>}

          <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ width: '100%' }}>
            {isSubmitting ? 'Đang xác thực...' : 'Đăng nhập'}
          </button>
        </form>
      </section>
    </div>
  );
}
