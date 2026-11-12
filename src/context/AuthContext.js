'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    async function checkAuth() {
      try {
        // 1. Check if Admin session is active
        const res = await fetch('/admin/session');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setUser({
              role: 'admin',
              name: 'Admin Bóc Là Mê',
              email: data.user?.email || 'contact@boclame.shop',
            });
            setLoading(false);
            return;
          }
        }

        // 2. Check customer in localStorage
        const storedCustomer = localStorage.getItem('blm_customer');
        if (storedCustomer) {
          try {
            const parsed = JSON.parse(storedCustomer);
            setUser({
              role: 'customer',
              ...parsed,
            });
          } catch {
            localStorage.removeItem('blm_customer');
          }
        }
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  // Login handler
  const login = useCallback(async (account, password, pin = '') => {
    const cleanAccount = String(account ?? '').trim();
    const cleanPassword = String(password ?? '');

    if (!cleanAccount) {
      throw new Error('Vui lòng nhập email hoặc số điện thoại.');
    }
    if (!cleanPassword) {
      throw new Error('Vui lòng nhập mật khẩu.');
    }

    // 1. First, check if this is an Admin login
    try {
      const adminRes = await fetch('/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanAccount,
          password: cleanPassword,
          pin: pin || undefined,
        }),
      });

      if (adminRes.ok) {
        const adminData = await adminRes.json();
        const adminUser = {
          role: 'admin',
          name: 'Admin Bóc Là Mê',
          email: cleanAccount,
        };
        setUser(adminUser);
        localStorage.removeItem('blm_customer');
        return {
          success: true,
          role: 'admin',
          redirect: '/admin',
          message: 'Chào mừng trở lại, Quản trị viên!'
        };
      } else if (adminRes.status === 429) {
        throw new Error('Bạn đã thử quá nhiều lần. Hãy chờ 15 phút rồi thử lại.');
      }
    } catch (err) {
      if (err.message.includes('15 phút')) {
        throw err;
      }
    }

    // 2. If not admin credentials, authenticate as Customer
    // Check registered customers in localStorage or accept valid customer login
    const isPhone = /(84|0[3|5|7|8|9])+([0-9]{8})\b/.test(cleanAccount);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanAccount);

    if (!isPhone && !isEmail && cleanAccount.length < 3) {
      throw new Error('Email hoặc số điện thoại chưa đúng định dạng.');
    }

    if (cleanPassword.length < 4) {
      throw new Error('Mật khẩu cần ít nhất 4 ký tự.');
    }

    // Check customer database in localStorage
    const savedCustomers = JSON.parse(localStorage.getItem('blm_accounts') || '[]');
    const existing = savedCustomers.find(
      c => (c.account.toLowerCase() === cleanAccount.toLowerCase() || c.phone === cleanAccount || c.email === cleanAccount)
    );

    if (existing) {
      if (existing.password !== cleanPassword) {
        throw new Error('Mật khẩu không chính xác.');
      }
      const customerUser = {
        role: 'customer',
        name: existing.name || 'Khách hàng thân thiết',
        phone: existing.phone || (isPhone ? cleanAccount : ''),
        email: existing.email || (isEmail ? cleanAccount : ''),
      };
      setUser(customerUser);
      localStorage.setItem('blm_customer', JSON.stringify(customerUser));
      return {
        success: true,
        role: 'customer',
        redirect: '/',
        message: `Chào mừng ${customerUser.name} đã quay trở lại!`
      };
    }

    // If new customer logging in with credentials, register automatically
    const newCustomer = {
      account: cleanAccount,
      password: cleanPassword,
      name: isPhone ? `Khách ${cleanAccount.slice(-4)}` : cleanAccount.split('@')[0],
      phone: isPhone ? cleanAccount : '',
      email: isEmail ? cleanAccount : '',
      createdAt: new Date().toISOString(),
    };
    savedCustomers.push(newCustomer);
    localStorage.setItem('blm_accounts', JSON.stringify(savedCustomers));

    const customerUser = {
      role: 'customer',
      name: newCustomer.name,
      phone: newCustomer.phone,
      email: newCustomer.email,
    };
    setUser(customerUser);
    localStorage.setItem('blm_customer', JSON.stringify(customerUser));

    return {
      success: true,
      role: 'customer',
      redirect: '/',
      message: `Chào mừng bạn gia nhập Bóc Là Mê!`
    };
  }, []);

  // Logout handler
  const logout = useCallback(async () => {
    try {
      if (user?.role === 'admin') {
        await fetch('/admin/session', { method: 'DELETE' });
      }
    } catch (e) {
      console.error('Logout error:', e);
    }
    localStorage.removeItem('blm_customer');
    setUser(null);
    router.push('/');
    router.refresh();
  }, [user, router]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
