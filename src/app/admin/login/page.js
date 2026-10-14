'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dang-nhap?redirect=/admin');
  }, [router]);

  return (
    <div className="container" style={{ maxWidth: '480px', paddingTop: 'var(--space-4xl)', paddingBottom: 'var(--space-4xl)', textAlign: 'center' }}>
      <p style={{ color: 'var(--text-secondary)' }}>Đang chuyển hướng đến trang đăng nhập hệ thống...</p>
    </div>
  );
}
