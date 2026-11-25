import { products } from '@/data/products';
import { blogPosts } from '@/data/blog';

export default function sitemap() {
  const baseUrl = 'https://boclame.shop';
  const now = new Date();

  const staticRoutes = [
    '',
    '/san-pham',
    '/ve-chung-toi',
    '/goc-boc-tui',
    '/blog',
    '/chinh-sach',
    '/faq',
    '/lien-he',
    '/tra-cuu-don-hang',
    '/tai-khoan',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/san-pham' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/san-pham/${product.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
