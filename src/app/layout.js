import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { InventoryProvider } from '@/context/InventoryContext';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';

export const metadata = {
  title: 'BÓC LÀ MÊ – Thế Giới Blindbox Hộp Mù Bí Ẩn Chính Hãng',
  description: 'Shop blindbox hộp mù uy tín số 1 Việt Nam. Đồng giá 19.000đ/Hộp: Capybara, Zootopia, Meme Brainrot, Thần Tài. Hàng nguyên seal 100%, giao hỏa tốc toàn quốc.',
  keywords: 'hộp mù, blindbox, túi mù, capybara, zootopia, brainrot, thần tài, bóc là mê',
  icons: {
    icon: '/images/logo-icon.png',
    apple: '/images/logo-icon.png',
  },
  openGraph: {
    title: 'BÓC LÀ MÊ – Thế Giới Blindbox Hộp Mù Bí Ẩn',
    description: 'Chỉ 19.000đ/Hộp. Bên trong có gì? Chỉ có bạn mới biết! Đặt mua ngay, giao tận tay nguyên seal 100%.',
    type: 'website',
    locale: 'vi_VN',
  },
};

export const viewport = {
  themeColor: '#7C4DFF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="icon" type="image/png" href="/images/logo-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <InventoryProvider>
          <CartProvider>
            <div className="site-wrapper">
              <Header />
              <main id="main-content">
                {children}
              </main>
              <Footer />
              <CartDrawer />
              <MobileBottomNav />
            </div>
          </CartProvider>
        </InventoryProvider>
      </body>
    </html>
  );
}
