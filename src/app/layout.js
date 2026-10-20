import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { InventoryProvider } from '@/context/InventoryContext';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import FloatingChat from '@/components/FloatingChat';
import Analytics from '@/components/Analytics';

export const metadata = {
  title: 'BÓC LÀ MÊ – Túi Mù Blind Box Mini Giá Rẻ Hà Nội',
  description: 'Shop túi mù blind box uy tín tại Hà Nội. Giá từ 9k/hộp: Brainrot, Capybara, Thần Tài. Bán lẻ, combo 3, combo 6, nguyên set 24 hộp. Freeship 100% nội thành Hà Nội.',
  keywords: 'túi mù, blind box, hộp mù, capybara, brainrot, thần tài, bóc là mê, hà nội freeship',
  icons: {
    icon: '/images/logo-icon.png',
    apple: '/images/logo-icon.png',
  },
  openGraph: {
    title: 'BÓC LÀ MÊ – Túi Mù Blind Box Mini Giá Rẻ Hà Nội',
    description: 'Chỉ từ 9k/hộp. Hàng nguyên seal 100%, freeship nội thành Hà Nội. Bóc là mê!',
    type: 'website',
    locale: 'vi_VN',
  },
};

export const viewport = {
  themeColor: '#7C3AED',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="icon" type="image/png" href="/images/logo-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <InventoryProvider>
            <CartProvider>
              <div className="site-wrapper">
                <Header />
                <main id="main-content">
                  {children}
                </main>
                <Footer />
                <CartDrawer />
                <FloatingChat />
                <MobileBottomNav />
              </div>
              <Analytics />
            </CartProvider>
          </InventoryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
