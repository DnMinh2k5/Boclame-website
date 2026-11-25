'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/data/blog';
import NewsletterSection from '@/components/NewsletterSection';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const categories = ['all', ...Array.from(new Set(blogPosts.map((p) => p.category)))];

  const filteredPosts =
    selectedCategory === 'all'
      ? blogPosts
      : blogPosts.filter((p) => p.category === selectedCategory);

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) var(--space-md) var(--space-4xl)' }}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <span className="separator">/</span>
        <span style={{ color: 'var(--ink)', fontWeight: 600 }}>Blog &amp; Cẩm nang Blindbox</span>
      </nav>

      <div className="page-hero-band">
        <h1>Blog &amp; Cẩm Nang Sưu Tầm Hộp Mù</h1>
        <p>
          Chia sẻ kinh nghiệm kiểm tra hộp nguyên seal, mẹo chọn combo tiết kiệm, cập nhật xu hướng blindbox mini tại Hà Nội và câu chuyện hậu trường từ Bóc Là Mê.
        </p>
      </div>

      <div className="filter-pills" style={{ marginBottom: '28px' }} role="group" aria-label="Lọc bài viết">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === 'all' ? `Tất cả (${blogPosts.length})` : cat}
          </button>
        ))}
      </div>

      <div className="blog-grid">
        {filteredPosts.map((post) => (
          <article key={post.slug} className="blog-card">
            <Link href={`/blog/${post.slug}`} className="blog-card-media">
              <Image
                src={post.coverImage}
                alt={post.title}
                width={520}
                height={340}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Link>
            <div className="blog-card-body">
              <div className="blog-card-meta">
                <span className="blog-cat-pill">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="blog-card-title">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="blog-card-excerpt">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="story-link" style={{ marginTop: 'auto' }}>
                Đọc bài viết →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div style={{ marginTop: '56px' }}>
        <NewsletterSection compact />
      </div>
    </div>
  );
}
