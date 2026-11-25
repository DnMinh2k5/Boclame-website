'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { blogPosts as initialBlogPosts, getBlogPost } from '@/data/blog';
import { products } from '@/data/products';
import { useAuth } from '@/context/AuthContext';
import ProductCard from '@/components/ProductCard';

export default function BlogDetailPage({ params }) {
  const { slug } = use(params);
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [posts, setPosts] = useState(initialBlogPosts);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch('/api/blog', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setPosts(data);
      })
      .catch(() => {});
  }, []);

  const post = posts.find((p) => p.slug === slug) || getBlogPost(slug) || posts[0];
  const relatedProduct = products.find((p) => p.slug === post.relatedSlug) || products[0];
  const otherPosts = posts.filter((p) => p.slug !== post.slug);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) var(--space-md) var(--space-4xl)' }}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <span className="separator">/</span>
        <Link href="/blog">Blog</Link>
        <span className="separator">/</span>
        <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{post.title}</span>
      </nav>

      <div className="blog-detail-layout">
        <article className="blog-article">
          <div className="blog-card-meta" style={{ marginBottom: '12px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="blog-cat-pill">{post.category}</span>
              <span>{post.date}</span>
              <span>· {post.readTime}</span>
            </div>
            {isAdmin && (
              <Link href="/admin?tab=cms" style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--accent)' }}>
                Quản lý bài trong Admin →
              </Link>
            )}
          </div>

          <h1 className="blog-article-title">{post.title}</h1>
          <p className="blog-article-lead">{post.excerpt}</p>

          <div className="blog-article-cover">
            <img
              src={post.coverImage || '/images/products/capy-1.jpg'}
              alt={post.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div className="blog-article-sections">
            {(post.sections || []).map((sec, i) => (
              <section key={i} className="blog-article-section">
                {sec.heading && <h2>{sec.heading}</h2>}
                <p>{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="blog-share-bar">
            <span>Chia sẻ bài viết này:</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" onClick={handleCopyLink} className="btn btn-secondary btn-sm">
                {copied ? '✓ Đã sao chép link' : 'Sao chép liên kết'}
              </button>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://boclame.shop/blog/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                Chia sẻ Facebook
              </a>
            </div>
          </div>
        </article>

        <aside className="blog-aside">
          <div className="blog-aside-box">
            <h3 style={{ fontSize: '17px', marginBottom: '14px' }}>Bộ sưu tập liên quan</h3>
            <ProductCard product={relatedProduct} />
          </div>

          <div className="blog-aside-box" style={{ marginTop: '24px' }}>
            <h3 style={{ fontSize: '17px', marginBottom: '12px' }}>Bài viết khác</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {otherPosts.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="blog-aside-link">
                  <strong>{item.title}</strong>
                  <span>{item.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
