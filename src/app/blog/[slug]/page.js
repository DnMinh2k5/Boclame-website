'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts, getBlogPost } from '@/data/blog';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function BlogDetailPage({ params }) {
  const { slug } = use(params);
  const post = getBlogPost(slug) || blogPosts[0];
  const relatedProduct = products.find((p) => p.slug === post.relatedSlug) || products[0];
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug);
  const [copied, setCopied] = useState(false);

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
          <div className="blog-card-meta" style={{ marginBottom: '12px' }}>
            <span className="blog-cat-pill">{post.category}</span>
            <span>{post.date}</span>
            <span>· {post.readTime}</span>
          </div>

          <h1 className="blog-article-title">{post.title}</h1>
          <p className="blog-article-lead">{post.excerpt}</p>

          <div className="blog-article-cover">
            <Image
              src={post.coverImage}
              alt={post.title}
              width={780}
              height={460}
              priority
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div className="blog-article-sections">
            {post.sections.map((sec, i) => (
              <section key={i} className="blog-article-section">
                <h2>{sec.heading}</h2>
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
