'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();

  return (
    <nav className="mobile-bottom-nav">
      <Link href="/" className={pathname === '/' ? 'active' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        Trang chủ
      </Link>
      <Link href="/san-pham" className={pathname.startsWith('/san-pham') || pathname.startsWith('/shop') ? 'active' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
        Túi mù
      </Link>
      <Link href="/goc-boc-tui" className={pathname === '/goc-boc-tui' || pathname === '/unbox' ? 'active' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        Unbox
      </Link>
      <Link href="/tra-cuu-don-hang" className={pathname === '/tra-cuu-don-hang' || pathname === '/tracking' ? 'active' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
          <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
        </svg>
        Đơn hàng
      </Link>
      <button
        type="button"
        onClick={openCart}
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
          padding: '8px 4px',
          fontSize: '11px',
          fontWeight: 600,
          color: 'var(--text-muted)',
          background: 'none',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
        </svg>
        Giỏ hàng
        {totalItems > 0 && (
          <span style={{
            position: 'absolute',
            top: '2px',
            right: 'calc(50% - 18px)',
            minWidth: '16px',
            height: '16px',
            background: 'var(--accent-pink)',
            color: '#fff',
            fontSize: '10px',
            fontWeight: 700,
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 3px',
          }}>
            {totalItems}
          </span>
        )}
      </button>
    </nav>
  );
}
