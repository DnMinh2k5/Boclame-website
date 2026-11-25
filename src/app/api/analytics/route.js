import { NextResponse } from 'next/server';

// Bộ nhớ lưu trữ thống kê truy cập web & chiến dịch Marketing (UTM) thời gian thực
let analyticsData = {
  totalPageviews: 1485,
  uniqueVisitors: 612,
  devices: {
    mobile: 1145, // ~77%
    desktop: 282,  // ~19%
    tablet: 58,    // ~4%
  },
  sources: {
    facebook: 638,  // Fanpage, quảng cáo & Messenger
    tiktok: 462,    // Kênh video @boc_la_me
    direct: 215,    // Quét QR code / gõ link trực tiếp
    instagram: 112, // Kênh @boc_la_me
    google: 58,     // Tìm kiếm tự nhiên
  },
  campaigns: {
    'fb_blindbox_hanoi': { name: 'Facebook Ads – Freeship Hà Nội', channel: 'Facebook', visits: 418, purchases: 21 },
    'tiktok_unbox_9k': { name: 'TikTok Short – Bóc Brainrot 9k', channel: 'TikTok', visits: 356, purchases: 16 },
    'email_boclame10': { name: 'Email Newsletter – Mã BOCLAME10', channel: 'Email', visits: 124, purchases: 7 },
    'direct_organic': { name: 'Truy cập tự nhiên & QR quầy', channel: 'Direct', visits: 215, purchases: 4 },
  },
  pages: {
    '/': 782,
    '/san-pham': 394,
    '/goc-boc-tui': 188,
    '/blog': 96,
    '/thanh-toan': 74,
    '/tra-cuu-don-hang': 47,
  },
  events: {
    view_item: 512,
    add_to_cart: 228,
    begin_checkout: 118,
    purchase: 48,
  },
  recentVisits: [
    { time: 'Vừa xong', path: '/', device: 'Mobile (iPhone 15)', source: 'Facebook Messenger', location: 'Hà Nội' },
    { time: '2 phút trước', path: '/san-pham', device: 'Mobile (Samsung S23)', source: 'TikTok', location: 'Hà Nội' },
    { time: '5 phút trước', path: '/thanh-toan', device: 'Mobile (iPhone 13)', source: 'Facebook', location: 'Hà Nội' },
    { time: '8 phút trước', path: '/blog', device: 'Desktop (Windows)', source: 'Email', location: 'Hà Nội' },
    { time: '14 phút trước', path: '/san-pham/blindbox-hop-mu-bi-an-capybara', device: 'Mobile (iPhone 14)', source: 'TikTok', location: 'Hà Nội' },
  ],
};

function detectSource(referrer, utmSource = '') {
  const combined = `${utmSource} ${referrer}`.toLowerCase();
  if (combined.includes('facebook') || combined.includes('fb') || combined.includes('messenger')) return 'facebook';
  if (combined.includes('tiktok')) return 'tiktok';
  if (combined.includes('instagram') || combined.includes('ig')) return 'instagram';
  if (combined.includes('google')) return 'google';
  return 'direct';
}

function detectDevice(userAgent = '', screenWidth = 0) {
  if (screenWidth > 0) {
    if (screenWidth < 768) return 'mobile';
    if (screenWidth <= 1024) return 'tablet';
    return 'desktop';
  }
  const ua = userAgent.toLowerCase();
  if (/mobile|android|iphone|ipod/.test(ua)) return 'mobile';
  if (/tablet|ipad/.test(ua)) return 'tablet';
  return 'desktop';
}

export async function GET() {
  const totalDev = analyticsData.devices.mobile + analyticsData.devices.desktop + analyticsData.devices.tablet || 1;
  const totalSrc = analyticsData.sources.facebook + analyticsData.sources.tiktok + analyticsData.sources.direct + analyticsData.sources.instagram + analyticsData.sources.google || 1;

  const responseData = {
    summary: {
      totalPageviews: analyticsData.totalPageviews,
      uniqueVisitors: analyticsData.uniqueVisitors,
      avgSessionDuration: '2m 45s',
      bounceRate: '28.4%',
      conversionRate: `${((analyticsData.events.purchase / (analyticsData.uniqueVisitors || 1)) * 100).toFixed(1)}%`,
    },
    deviceBreakdown: [
      { name: 'Điện thoại (Mobile)', percent: Math.round((analyticsData.devices.mobile / totalDev) * 100), count: analyticsData.devices.mobile, icon: '📱' },
      { name: 'Máy tính (Desktop/Laptop)', percent: Math.round((analyticsData.devices.desktop / totalDev) * 100), count: analyticsData.devices.desktop, icon: '💻' },
      { name: 'Máy tính bảng (Tablet)', percent: Math.round((analyticsData.devices.tablet / totalDev) * 100), count: analyticsData.devices.tablet, icon: '📟' },
    ],
    trafficSources: [
      { source: 'Facebook (Fanpage / Messenger)', count: analyticsData.sources.facebook, percent: Math.round((analyticsData.sources.facebook / totalSrc) * 100), color: '#1877F2' },
      { source: 'TikTok Video (@boc_la_me)', count: analyticsData.sources.tiktok, percent: Math.round((analyticsData.sources.tiktok / totalSrc) * 100), color: '#0F172A' },
      { source: 'Quét mã QR / Trực tiếp (Direct)', count: analyticsData.sources.direct, percent: Math.round((analyticsData.sources.direct / totalSrc) * 100), color: '#7C3AED' },
      { source: 'Instagram (@boc_la_me)', count: analyticsData.sources.instagram, percent: Math.round((analyticsData.sources.instagram / totalSrc) * 100), color: '#E1306C' },
      { source: 'Tìm kiếm Google (Organic)', count: analyticsData.sources.google, percent: Math.round((analyticsData.sources.google / totalSrc) * 100), color: '#10B981' },
    ],
    campaigns: Object.entries(analyticsData.campaigns).map(([key, item]) => ({
      id: key,
      ...item,
      conversionRate: item.visits > 0 ? `${((item.purchases / item.visits) * 100).toFixed(1)}%` : '0%',
    })),
    topPages: [
      { path: '/', title: 'Trang chủ – Giới thiệu Blind Box Mini', views: analyticsData.pages['/'] || 0 },
      { path: '/san-pham', title: 'Cửa hàng – Tất cả hộp mù Blindbox', views: analyticsData.pages['/san-pham'] || 0 },
      { path: '/goc-boc-tui', title: 'Góc Unbox – Review & Mẹo bóc túi', views: analyticsData.pages['/goc-boc-tui'] || 0 },
      { path: '/blog', title: 'Blog & Cẩm nang sưu tầm Blindbox', views: analyticsData.pages['/blog'] || 0 },
      { path: '/thanh-toan', title: 'Trang Thanh toán – VietQR & COD', views: analyticsData.pages['/thanh-toan'] || 0 },
      { path: '/tra-cuu-don-hang', title: 'Tra cứu hành trình đơn hàng', views: analyticsData.pages['/tra-cuu-don-hang'] || 0 },
    ],
    funnel: [
      { step: '1. Khách truy cập web', count: analyticsData.uniqueVisitors, rate: '100%', color: '#6366F1' },
      { step: '2. Xem chi tiết sản phẩm', count: analyticsData.events.view_item, rate: `${Math.round((analyticsData.events.view_item / analyticsData.uniqueVisitors) * 100)}%`, color: '#8B5CF6' },
      { step: '3. Bấm thêm vào giỏ hàng', count: analyticsData.events.add_to_cart, rate: `${Math.round((analyticsData.events.add_to_cart / analyticsData.uniqueVisitors) * 100)}%`, color: '#EC4899' },
      { step: '4. Vào trang thanh toán', count: analyticsData.events.begin_checkout, rate: `${Math.round((analyticsData.events.begin_checkout / analyticsData.uniqueVisitors) * 100)}%`, color: '#F59E0B' },
      { step: '5. Chốt đơn thành công', count: analyticsData.events.purchase, rate: `${Math.round((analyticsData.events.purchase / analyticsData.uniqueVisitors) * 100)}%`, color: '#10B981' },
    ],
    recentVisits: analyticsData.recentVisits,
    googleAnalytics: {
      trackingId: process.env.NEXT_PUBLIC_GA_ID || 'G-BOCLAME2026',
      status: 'Đang kích hoạt (Active)',
      platform: 'Google Analytics 4 (GA4) + UTM Tracking',
    },
  };

  return NextResponse.json(responseData);
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      path = '/',
      referrer = '',
      screenWidth = 0,
      eventName = '',
      utmSource = '',
      utmCampaign = '',
    } = body;

    if (!eventName) {
      analyticsData.totalPageviews += 1;
      const dev = detectDevice(req.headers.get('user-agent'), screenWidth);
      analyticsData.devices[dev] = (analyticsData.devices[dev] || 0) + 1;

      const src = detectSource(referrer, utmSource);
      analyticsData.sources[src] = (analyticsData.sources[src] || 0) + 1;

      const cleanPath = path.split('?')[0];
      analyticsData.pages[cleanPath] = (analyticsData.pages[cleanPath] || 0) + 1;

      if (utmCampaign) {
        const slugKey = String(utmCampaign).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || 'custom';
        if (!analyticsData.campaigns[slugKey]) {
          analyticsData.campaigns[slugKey] = {
            name: `Chiến dịch ${utmCampaign}`,
            channel: utmSource || src,
            visits: 0,
            purchases: 0,
          };
        }
        analyticsData.campaigns[slugKey].visits += 1;
      }

      analyticsData.recentVisits.unshift({
        time: 'Vừa xong',
        path: cleanPath,
        device: dev === 'mobile' ? 'Mobile' : dev === 'tablet' ? 'Tablet' : 'Desktop',
        source: utmCampaign
          ? `${utmSource || src} (${utmCampaign})`
          : src === 'facebook' ? 'Facebook' : src === 'tiktok' ? 'TikTok' : src === 'instagram' ? 'Instagram' : src === 'google' ? 'Google' : 'Direct/QR',
        location: 'Hà Nội',
      });
      if (analyticsData.recentVisits.length > 8) {
        analyticsData.recentVisits.pop();
      }
    }

    if (eventName && analyticsData.events[eventName] !== undefined) {
      analyticsData.events[eventName] += 1;
      if (eventName === 'purchase') {
        const key = utmCampaign
          ? String(utmCampaign).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40)
          : 'direct_organic';
        if (analyticsData.campaigns[key]) {
          analyticsData.campaigns[key].purchases += 1;
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
