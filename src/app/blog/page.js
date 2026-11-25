'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { blogPosts as initialBlogPosts } from '@/data/blog';
import { useAuth } from '@/context/AuthContext';
import NewsletterSection from '@/components/NewsletterSection';

export default function BlogPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [posts, setPosts] = useState(initialBlogPosts);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [deletingSlug, setDeletingSlug] = useState('');

  useEffect(() => {
    fetch('/api/blog', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setPosts(data);
      })
      .catch(() => {});
  }, []);

  const categories = ['all', ...Array.from(new Set(posts.map((p) => p.category)))];

  const filteredPosts =
    selectedCategory === 'all'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  const handleQuickDelete = async (slug, title) => {
    if (!confirm(`Xóa bài viết "${title}"?`)) return;
    setDeletingSlug(slug);
    try {
      const res = await fetch(`/api/blog?slug=${encodeURIComponent(slug)}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể xóa bài viết.');
      setPosts((prev) => prev.filter((p) => p.slug !== slug));
    } catch (err) {
      alert(err.message);
    } finally {
      setDeletingSlug('');
    }
  };

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) var(--space-md) var(--space-4xl)' }}>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <span className="separator">/</span>
        <span style={{ color: 'var(--ink)', fontWeight: 600 }}>Blog &amp; Cẩm nang Blindbox</span>
      </nav>

      <div className="page-hero-band" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1>Blog &amp; Cẩm Nang Sưu Tầm Hộp Mù</h1>
          <p>
            Chia sẻ kinh nghiệm kiểm tra hộp nguyên seal, mẹo chọn combo tiết kiệm, cập nhật xu hướng blindbox mini tại Hà Nội và câu chuyện hậu trường từ Bóc Là Mê.
          </p>
        </div>
        {isAdmin && (
          <Link href="/admin?tab=cms" className="btn btn-primary btn-sm">
            + Thêm / Quản lý bài viết (Admin)
          </Link>
        )}
      </div>

      <div className="filter-pills" style={{ marginBottom: '28px' }} role="group" aria-label="Lọc bài viết">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === 'all' ? `Tất cả (${posts.length})` : cat}
          </button>
        ))}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="account-empty-card">
          <h3>Chưa có bài viết nào trong mục này</h3>
          <p>Quản trị viên có thể đăng bài viết mới và tải ảnh bìa trực tiếp trong trang Quản trị.</p>
          {isAdmin && (
            <Link href="/admin?tab=cms" className="btn btn-primary btn-sm">
              + Viết bài mới ngay
            </Link>
          )}
        </div>
      ) : (
        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="blog-card">
              <Link href={`/blog/${post.slug}`} className="blog-card-media">
                <img
                  src={post.coverImage || '/images/products/capy-1.jpg'}
                  alt={post.title}
                  loading="lazy"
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
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: 'auto' }}>
                  <Link href={`/blog/${post.slug}`} className="story-link">
                    Đọc bài viết →
                  </Link>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleQuickDelete(post.slug, post.title)}
                      disabled={deletingSlug === post.slug}
                      style={{ fontSize: '12.5px', fontWeight: 700, color: '#DC2626', background: '#FEF2F2', padding: '4px 10px', borderRadius: '6px' }}
                    >
                      {deletingSlug === post.slug ? 'Đang xóa…' : 'Xóa bài'}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div style={{ marginTop: '56px' }}>
        <NewsletterSection compact source="Blog Cẩm nang" />
      </div>
    </div>
  );
}
