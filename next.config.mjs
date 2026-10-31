/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/shop', destination: '/san-pham' },
      { source: '/product/:slug', destination: '/san-pham/:slug' },
      { source: '/checkout', destination: '/thanh-toan' },
      { source: '/tracking', destination: '/tra-cuu-don-hang' },
      { source: '/unbox', destination: '/goc-boc-tui' },
      { source: '/support', destination: '/chinh-sach' },
      { source: '/privacy', destination: '/chinh-sach' },
      { source: '/terms', destination: '/chinh-sach' },
      { source: '/about', destination: '/ve-chung-toi' },
      { source: '/about-us', destination: '/ve-chung-toi' },
    ];
  },
};

export default nextConfig;
