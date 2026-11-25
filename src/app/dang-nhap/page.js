'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';
  const { user, login } = useAuth();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // If already logged in
  if (user) {
    return (
      <div className="login-page-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-avatar-badge" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {user.role === 'admin' ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              )}
            </div>
            <h1>Bạn đã đăng nhập</h1>
            <p className="login-user-info">
              {user.role === 'admin' ? 'Tài khoản Quản trị viên' : `Xin chào, ${user.name}`}
            </p>
            <p className="login-user-email">{user.email || user.phone}</p>
          </div>

          <div className="login-action-buttons">
            {user.role === 'admin' ? (
              <Link href="/admin" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Vào trang Quản trị Admin
              </Link>
            ) : (
              <Link href="/tai-khoan" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Vào góc cá nhân &amp; đơn hàng
              </Link>
            )}
            <Link href="/" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
              Về trang chủ cửa hàng
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setIsSubmitting(true);

    try {
      const res = await login(account, password);
      setSuccessMsg(res.message || 'Đăng nhập thành công!');
      
      setTimeout(() => {
        if (res.role === 'admin') {
          router.replace('/admin');
        } else {
          router.replace(redirectUrl);
        }
        router.refresh();
      }, 600);
    } catch (err) {
      setError(err.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        {/* Top brand icon */}
        <div className="login-header">
          <div className="login-icon-box">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <h1>{mode === 'login' ? 'Đăng nhập tài khoản' : 'Tạo tài khoản mới'}</h1>
          <p className="login-subtitle">
            {mode === 'login' 
              ? 'Dành cho khách hàng & ban quản trị Bóc Là Mê'
              : 'Đăng ký nhanh chóng để theo dõi đơn và tích lũy ưu đãi'}
          </p>
        </div>

        {/* Tab switch */}
        <div className="login-tabs">
          <button
            type="button"
            className={`login-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            className={`login-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            Đăng ký nhanh
          </button>
        </div>

        {error && (
          <div className="login-alert login-alert-error" role="alert">
            <span className="alert-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="login-alert login-alert-success" role="status">
            <span className="alert-icon">✓</span>
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          {mode === 'register' && (
            <div className="login-field">
              <label htmlFor="login-fullname">Họ và tên của bạn</label>
              <div className="input-wrap">
                <input
                  id="login-fullname"
                  type="text"
                  placeholder="Ví dụ: Nguyễn Văn A"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            </div>
          )}

          <div className="login-field">
            <label htmlFor="login-account">Email hoặc Số điện thoại</label>
            <div className="input-wrap">
              <svg className="field-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <input
                id="login-account"
                type="text"
                placeholder="contact@boclame.shop hoặc 0912xxx..."
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="login-field">
            <div className="field-label-row">
              <label htmlFor="login-password">Mật khẩu</label>
              {mode === 'login' && (
                <Link href="/tra-cuu-don-hang" className="forgot-password-link">
                  Quên mật khẩu?
                </Link>
              )}
            </div>
            <div className="input-wrap">
              <svg className="field-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Nhập mật khẩu của bạn"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
              />
              <button
                type="button"
                className="toggle-password-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary login-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="submit-loading">
                <span className="loading-spinner"></span> Đang xác thực...
              </span>
            ) : (
              mode === 'login' ? 'Đăng nhập ngay' : 'Đăng ký tài khoản'
            )}
          </button>
        </form>

        {/* Footnote tips */}
        <div className="login-footer-tips">
          <div className="tip-item">
            <span className="tip-dot">✓</span>
            <span>Khách hàng có thể tra cứu đơn hàng nhanh mà không bắt buộc tạo tài khoản.</span>
          </div>
          <div className="tip-item">
            <span className="tip-dot">✓</span>
            <span>Quản trị viên đăng nhập bằng tài khoản admin để vào thẳng Dashboard.</span>
          </div>
        </div>

        <div className="login-back-home">
          <Link href="/">← Quay lại trang chủ Bóc Là Mê</Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="login-page-container"><div className="login-card" style={{ textAlign: 'center', padding: '60px' }}>Đang tải...</div></div>}>
      <LoginContent />
    </Suspense>
  );
}
