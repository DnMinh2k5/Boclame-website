'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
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
          <span>🚚 Miễn phí vận chuyển toàn quốc đơn từ 300K • 🔒 100% Nguyên Seal Bí Mật • Đồng giá 19K/Hộp</span>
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
              style={{ objectFit: 'contain', borderRadius: '8px' }}
            />
            <span className="brand-title">
              BÓC LÀ MÊ<span className="question-mark">?</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="nav-desktop">
            <Link href="/san-pham">Cửa hàng</Link>
            <Link href="/san-pham?filter=new">Hàng mới</Link>
            <Link href="/san-pham?filter=sale">Ưu đãi</Link>
            <Link href="/goc-boc-tui">Góc Unbox</Link>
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

            <button
              className="header-btn"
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
      />
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <button
          className="mobile-menu-close"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Đóng menu"
        >
          ×
        </button>
        <nav>
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>🏠 Trang chủ</Link>
          <Link href="/san-pham" onClick={() => setMobileMenuOpen(false)}>🛍️ Tất cả túi mù</Link>
          <Link href="/san-pham?filter=new" onClick={() => setMobileMenuOpen(false)}>🆕 Hàng mới về</Link>
          <Link href="/goc-boc-tui" onClick={() => setMobileMenuOpen(false)}>📸 Góc Bóc Túi</Link>
          <Link href="/tra-cuu-don-hang" onClick={() => setMobileMenuOpen(false)}>📦 Tra cứu đơn hàng</Link>
          <Link href="/chinh-sach" onClick={() => setMobileMenuOpen(false)}>🛡️ Cam kết & Đổi trả</Link>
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
