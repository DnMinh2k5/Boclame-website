'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { products, formatPrice } from '@/data/products';
import SocialLinks from '@/components/SocialLinks';

export default function Header() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const { totalItems, openCart } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('mobile-menu-active');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('mobile-menu-active');
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('mobile-menu-active');
    };
  }, [mobileMenuOpen]);

  const searchResults = searchQuery.trim()
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.collection.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      router.push(`/san-pham?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      {announcementVisible && (
        <div className="announcement-bar">
          <span>CHỈ GIAO HÀ NỘI • MIỄN PHÍ VẬN CHUYỂN 100% • CAM KẾT 100% NGUYÊN SEAL</span>
          <button
            className="close-btn"
            onClick={() => setAnnouncementVisible(false)}
            aria-label="Đóng thông báo"
          >
            ×
          </button>
        </div>
      )}

      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          {/* Logo */}
          <Link href="/" className="logo brand-logo-link" id="header-logo">
            <Image
              src="/images/logo-icon.png"
              alt="Bóc Là Mê Logo"
              width={38}
              height={38}
              priority
              className="header-brand-icon"
              style={{ objectFit: 'contain', borderRadius: '10px' }}
            />
            <span className="brand-title">
              BÓC LÀ MÊ
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="nav-desktop">
            <Link href="/san-pham">Cửa hàng</Link>
            <Link href="/ve-chung-toi">Về chúng tôi</Link>
            <Link href="/goc-boc-tui">Góc Unbox</Link>
            <Link href="/chinh-sach">Cam kết</Link>
            <Link href="/tra-cuu-don-hang">Tra cứu đơn</Link>
          </nav>

          <SocialLinks className="header-social-links" />

          {/* Header Actions */}
          <div className="header-actions">
            <button
              className="header-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm"
              id="header-btn-search"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>

            {/* Auth Button */}
            {user ? (
              <div className="header-user-status">
                {user.role === 'admin' ? (
                  <Link href="/admin" className="header-admin-pill" title="Vào bảng điều khiển Admin" id="header-admin-link">
                    <span className="admin-status-dot"></span>
                    <span className="admin-pill-text">Admin</span>
                  </Link>
                ) : (
                  <Link href="/tra-cuu-don-hang" className="header-customer-pill" title="Tài khoản khách hàng">
                    <span className="customer-avatar-dot">👤</span>
                    <span className="customer-pill-text">{user.name?.split(' ')[0] || 'Tài khoản'}</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="header-logout-icon"
                  title="Đăng xuất"
                  aria-label="Đăng xuất"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </button>
              </div>
            ) : (
              <Link
                href="/dang-nhap"
                className="header-user-btn"
                aria-label="Đăng nhập tài khoản"
                id="header-btn-login"
                title="Đăng nhập"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="header-btn-label">Đăng nhập</span>
              </Link>
            )}

            <button
              className="header-btn header-cart-btn"
              onClick={openCart}
              aria-label="Giỏ hàng"
              id="header-btn-cart"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </button>

            <button
              className="header-btn menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menu"
              id="header-btn-mobile-menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-topbar">
          <div className="mobile-menu-brand">
            <Image
              src="/images/logo-icon.png"
              alt="Bóc Là Mê Logo"
              width={28}
              height={28}
              style={{ objectFit: 'contain', borderRadius: '8px' }}
            />
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--cta-primary)', fontSize: '18px' }}>
              BÓC LÀ MÊ
            </span>
          </div>
          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Đóng menu"
          >
            ✕
          </button>
        </div>

        {/* User Card in Mobile Menu */}
        {user ? (
          <div className="mobile-user-panel">
            <div className="mobile-user-header">
              <span className="mobile-user-avatar" style={{ fontSize: '14px', fontWeight: '700' }}>
                {user.role === 'admin' ? 'AD' : (user.name?.[0] || 'U')}
              </span>
              <div>
                <div className="mobile-user-name">{user.role === 'admin' ? 'Quản Trị Viên' : user.name}</div>
                <div className="mobile-user-meta">{user.email || user.phone}</div>
              </div>
            </div>
            <div className="mobile-user-links">
              {user.role === 'admin' ? (
                <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="mobile-user-link-btn primary">
                  Bảng điều khiển Admin
                </Link>
              ) : (
                <Link href="/tra-cuu-don-hang" onClick={() => setMobileMenuOpen(false)} className="mobile-user-link-btn primary">
                  Đơn hàng của tôi
                </Link>
              )}
              <button
                type="button"
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="mobile-user-link-btn secondary"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        ) : (
          <div className="mobile-user-panel">
            <Link
              href="/dang-nhap"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-login-banner-btn"
            >
              <span>Đăng nhập / Đăng ký</span>
              <span className="arrow">→</span>
            </Link>
          </div>
        )}

        <nav>
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>Trang chủ</Link>
          <Link href="/san-pham" onClick={() => setMobileMenuOpen(false)}>Tất cả hộp mù</Link>
          <Link href="/ve-chung-toi" onClick={() => setMobileMenuOpen(false)}>Về chúng tôi (Câu chuyện & Sứ mệnh)</Link>
          <Link href="/goc-boc-tui" onClick={() => setMobileMenuOpen(false)}>Góc Bóc Túi</Link>
          <Link href="/tra-cuu-don-hang" onClick={() => setMobileMenuOpen(false)}>Tra cứu đơn hàng</Link>
          <Link href="/chinh-sach" onClick={() => setMobileMenuOpen(false)}>Cam kết & Đổi trả</Link>
        </nav>
        <div className="mobile-social-block">
          <strong>Theo dõi Bóc Là Mê</strong>
          <SocialLinks className="mobile-social-links" />
        </div>
      </div>

      {/* Search Overlay */}
      <div
        className={`search-overlay ${searchOpen ? 'open' : ''}`}
        onClick={() => setSearchOpen(false)}
      >
        <div className="search-container" onClick={e => e.stopPropagation()}>
          <form onSubmit={handleSearchSubmit} className="search-input-wrap">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8E89A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Tìm túi mù (Mèo Mây, Khủng Long, Thỏ Buồn, Kỳ Lân...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus={searchOpen}
            />
            <button type="button" className="search-close" onClick={() => setSearchOpen(false)}>×</button>
          </form>

          {/* Quick results preview */}
          {searchResults.length > 0 && (
            <div style={{ marginTop: 'var(--space-md)', maxHeight: '280px', overflowY: 'auto' }}>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px' }}>Gợi ý nhanh:</div>
              {searchResults.map((item) => (
                <Link
                  key={item.id}
                  href={`/san-pham/${item.slug}`}
                  onClick={() => setSearchOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 0',
                    borderBottom: '1px solid var(--border-light)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '44px', height: '44px', borderRadius: '8px', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '600', fontSize: '14px' }}>{item.name}</div>
                    <div style={{ color: 'var(--accent-pink)', fontSize: '13px', fontWeight: '700' }}>{formatPrice(item.price)}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
