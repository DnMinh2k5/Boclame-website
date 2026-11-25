import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { InventoryProvider } from '@/context/InventoryContext';
import { PersonalizationProvider } from '@/context/PersonalizationContext';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import FloatingChat from '@/components/FloatingChat';
import Analytics from '@/components/Analytics';

export const metadata = {
  metadataBase: new URL('https://boclame.shop'),
  title: {
    default: 'BÓC LÀ MÊ – Tiệm Hộp Mù Blind Box Mini Nguyên Seal Hà Nội',
    template: '%s | BÓC LÀ MÊ',
  },
  description: 'Shop túi mù blind box mini uy tín tại Hà Nội: Meme Brainrot 9k, Capybara 15k, Thần Tài 20k. Hàng nguyên seal 100%, freeship nội thành Hà Nội.',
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
  themeColor: '#D61F69',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/images/logo-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,500;0,600;0,700;0,800;0,900;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
      </head>
      <body>
        <AuthProvider>
          <InventoryProvider>
            <PersonalizationProvider>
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
            </PersonalizationProvider>
          </InventoryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
