'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { usePersonalization } from '@/context/PersonalizationContext';
import { products, formatPrice } from '@/data/products';
import SocialLinks from '@/components/SocialLinks';

const NAV_LINKS = [
  { href: '/san-pham', label: 'Cửa hàng' },
  { href: '/ve-chung-toi', label: 'Câu chuyện' },
  { href: '/goc-boc-tui', label: 'Góc Unbox' },
  { href: '/blog', label: 'Blog' },
  { href: '/chinh-sach', label: 'Cam kết' },
  { href: '/faq', label: 'FAQ' },
  { href: '/lien-he', label: 'Liên hệ' },
  { href: '/tra-cuu-don-hang', label: 'Tra cứu đơn' },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const { totalItems, openCart } = useCart();
  const { user, logout } = useAuth();
  const { wishlistCount } = usePersonalization();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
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
      {announcementVisible && (
        <div className="announcement-bar">
          <span>Chỉ giao nội thành Hà Nội · Freeship toàn bộ đơn · Cam kết nguyên seal từ xưởng</span>
          <button
            type="button"
            className="close-btn"
            onClick={() => setAnnouncementVisible(false)}
            aria-label="Đóng thông báo"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          <Link href="/" className="logo brand-logo-link" id="header-logo">
            <Image
              src="/images/logo-icon.png"
              alt="Bóc Là Mê Logo"
              width={34}
              height={34}
              priority
              className="header-brand-icon"
              style={{ objectFit: 'contain', width: '34px', height: '34px' }}
            />
            <span className="brand-title">BÓC LÀ MÊ</span>
          </Link>

          <nav className="nav-desktop" aria-label="Điều hướng chính">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'nav-link-active' : ''}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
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

            {user ? (
              <div className="header-user-status">
                {user.role === 'admin' ? (
                  <Link href="/admin" className="header-admin-pill" title="Vào bảng điều khiển Admin" id="header-admin-link">
                    <span className="admin-status-dot"></span>
                    <span className="admin-pill-text">Admin</span>
                  </Link>
                ) : (
                  <Link href="/tai-khoan" className="header-customer-pill" title="Tài khoản & Yêu thích">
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

            <Link
              href="/tai-khoan"
              className="header-btn header-cart-btn"
              aria-label="Danh sách yêu thích và tài khoản"
              title="Sản phẩm yêu thích & Lịch sử xem"
              id="header-btn-wishlist"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="cart-badge">{wishlistCount}</span>
              )}
            </Link>

            <button
              type="button"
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
              type="button"
              className="header-btn menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu"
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

      {mobileMenuOpen && (
        <>
          <div
            className="mobile-menu-overlay open"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="mobile-menu open" role="dialog" aria-modal="true" aria-label="Menu điều hướng">
            <div className="mobile-menu-topbar">
              <div className="mobile-menu-brand">
                <Image
                  src="/images/logo-icon.png"
                  alt="Bóc Là Mê Logo"
                  width={28}
                  height={28}
                  style={{ objectFit: 'contain', width: '28px', height: '28px' }}
                />
                <span className="mobile-menu-title">BÓC LÀ MÊ</span>
              </div>
              <button
                type="button"
                className="mobile-menu-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {user ? (
              <div className="mobile-user-panel">
                <div className="mobile-user-header">
                  <span className="mobile-user-avatar">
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
                    <Link href="/tai-khoan" onClick={() => setMobileMenuOpen(false)} className="mobile-user-link-btn primary">
                      Tài khoản &amp; Đơn hàng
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

            <nav aria-label="Menu di động">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>Trang chủ</Link>
              <Link href="/san-pham" onClick={() => setMobileMenuOpen(false)}>Cửa hàng hộp mù</Link>
              <Link href="/ve-chung-toi" onClick={() => setMobileMenuOpen(false)}>Câu chuyện thương hiệu</Link>
              <Link href="/goc-boc-tui" onClick={() => setMobileMenuOpen(false)}>Góc Unbox</Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog &amp; Cẩm nang</Link>
              <Link href="/tai-khoan" onClick={() => setMobileMenuOpen(false)}>Yêu thích &amp; Đã xem ({wishlistCount})</Link>
              <Link href="/chinh-sach" onClick={() => setMobileMenuOpen(false)}>Cam kết &amp; Bảo hành</Link>
              <Link href="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ - Câu hỏi thường gặp</Link>
              <Link href="/lien-he" onClick={() => setMobileMenuOpen(false)}>Liên hệ với tiệm</Link>
              <Link href="/tra-cuu-don-hang" onClick={() => setMobileMenuOpen(false)}>Tra cứu đơn hàng</Link>
            </nav>

            <div className="mobile-social-block">
              <strong>Theo dõi Bóc Là Mê</strong>
              <SocialLinks className="mobile-social-links" />
            </div>
          </div>
        </>
      )}

      {searchOpen && (
        <div
          className="search-overlay open"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Tìm kiếm sản phẩm"
        >
          <div className="search-container" onClick={e => e.stopPropagation()}>
            <form onSubmit={handleSearchSubmit} className="search-input-wrap">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Tìm kiếm: Capybara, Meme Brainrot, Thần Tài..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="button" className="search-close" onClick={() => setSearchOpen(false)} aria-label="Đóng tìm kiếm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </form>

            {searchResults.length > 0 && (
              <div className="search-results-list">
                <div className="search-results-label">Gợi ý nhanh:</div>
                {searchResults.map((item) => (
                  <Link
                    key={item.id}
                    href={`/san-pham/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="search-result-item"
                  >
                    <img src={item.image} alt={item.name} />
                    <div style={{ flex: 1 }}>
                      <div className="search-result-name">{item.name}</div>
                      <div className="search-result-price">{formatPrice(item.price)}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
