'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

export default function Analytics() {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-BOCLAME2026';
  const pathname = usePathname();
  const lastPathRef = useRef('');

  useEffect(() => {
    if (!pathname || pathname === lastPathRef.current) return;
    lastPathRef.current = pathname;

    // Gửi sự kiện ghi nhận lượt xem trang vào hệ thống phân tích nội bộ
    try {
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: pathname,
          referrer: typeof document !== 'undefined' ? document.referrer : '',
          screenWidth: typeof window !== 'undefined' ? window.innerWidth : 0,
        }),
      }).catch(() => {});
    } catch {}

    // Gửi sự kiện sang Google Analytics 4 (nếu đã nạp script)
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('config', GA_ID, {
        page_path: pathname,
        site_name: 'BÓC LÀ MÊ Blindbox',
      });
    }
  }, [pathname, GA_ID]);

  return (
    <>
      {/* Google Analytics 4 Script */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', {
              page_path: window.location.pathname,
              site_name: 'BÓC LÀ MÊ Blindbox',
            });
          `,
        }}
      />
    </>
  );
}
