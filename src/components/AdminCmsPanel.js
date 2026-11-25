'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { products as defaultProducts } from '@/data/products';

function sectionsToText(sections = []) {
  return sections
    .map((s) => (s.heading ? `${s.heading}\n${s.body || ''}` : s.body || ''))
    .join('\n\n');
}

export default function AdminCmsPanel({ products = defaultProducts }) {
  const [subTab, setSubTab] = useState('blog'); // 'blog' | 'unbox' | 'reviews'
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');

  // Blog state
  const [posts, setPosts] = useState([]);
  const [editingSlug, setEditingSlug] = useState(null);
  const [uploadingBlogImg, setUploadingBlogImg] = useState(false);
  const blogFileRef = useRef(null);
  const [blogForm, setBlogForm] = useState({
    title: '',
    category: 'Kinh nghiệm chọn mua',
    readTime: '4 phút đọc',
    coverImage: '/images/products/capy-1.jpg',
    relatedSlug: products[0]?.slug || 'blindbox-hop-mu-bi-an-capybara',
    excerpt: '',
    content: '',
  });

  // Feedback state
  const [unboxList, setUnboxList] = useState([]);
  const [productReviews, setProductReviews] = useState([]);
  const [uploadingUnboxImg, setUploadingUnboxImg] = useState(false);
  const unboxFileRef = useRef(null);
  const [unboxForm, setUnboxForm] = useState({
    user: '',
    collection: products[0]?.collection || 'Bộ sưu tập Capybara Chill',
    figureName: '',
    stars: 5,
    image: '',
    text: '',
    verified: true,
  });

  const [reviewForm, setReviewForm] = useState({
    productId: products[0]?.id || 1,
    author: '',
    stars: 5,
    comment: '',
    verified: true,
  });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [blogRes, fbRes] = await Promise.all([
        fetch('/api/blog', { cache: 'no-store' }),
        fetch('/api/feedback?type=all&includeHidden=1', { cache: 'no-store' }),
      ]);
      if (blogRes.ok) setPosts(await blogRes.json());
      if (fbRes.ok) {
        const fb = await fbRes.json();
        setUnboxList(fb.unbox || []);
        setProductReviews(fb.productReviews || []);
      }
    } catch (err) {
      setStatusMsg('Không tải được dữ liệu CMS: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 4000);
  };

  const uploadImageFile = async (file, onDone, setBusy) => {
    if (!file) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.message || 'Tải ảnh thất bại.');
      onDone(data.url);
      flash('✓ Đã tải ảnh lên thành công.');
    } catch (err) {
      alert(err.message);
    } finally {
      setBusy(false);
    }
  };

  // === BLOG HANDLERS ===
  const resetBlogForm = () => {
    setEditingSlug(null);
    setBlogForm({
      title: '',
      category: 'Kinh nghiệm chọn mua',
      readTime: '4 phút đọc',
      coverImage: '/images/products/capy-1.jpg',
      relatedSlug: products[0]?.slug || 'blindbox-hop-mu-bi-an-capybara',
      excerpt: '',
      content: '',
    });
    if (blogFileRef.current) blogFileRef.current.value = '';
  };

  const handleSaveBlog = async (e) => {
    e.preventDefault();
    try {
      const method = editingSlug ? 'PATCH' : 'POST';
      const payload = editingSlug ? { ...blogForm, slug: editingSlug } : blogForm;
      const res = await fetch('/api/blog', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể lưu bài viết.');
      setPosts(data.posts || []);
      flash(editingSlug ? '✓ Đã cập nhật bài viết.' : '✓ Đã đăng bài viết mới lên trang Blog!');
      resetBlogForm();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditBlog = (post) => {
    setEditingSlug(post.slug);
    setBlogForm({
      title: post.title || '',
      category: post.category || 'Tin tức & Cẩm nang',
      readTime: post.readTime || '4 phút đọc',
      coverImage: post.coverImage || '/images/products/capy-1.jpg',
      relatedSlug: post.relatedSlug || products[0]?.slug || '',
      excerpt: post.excerpt || '',
      content: sectionsToText(post.sections || []),
    });
  };

  const handleDeleteBlog = async (slug, title) => {
    if (!confirm(`Xóa vĩnh viễn bài viết "${title}"?`)) return;
    try {
      const res = await fetch(`/api/blog?slug=${encodeURIComponent(slug)}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể xóa bài viết.');
      setPosts(data.posts || posts.filter((p) => p.slug !== slug));
      if (editingSlug === slug) resetBlogForm();
      flash('✓ Đã xóa bài viết.');
    } catch (err) {
      alert(err.message);
    }
  };

  // === FEEDBACK HANDLERS ===
  const handleAddUnbox = async (e) => {
    e.preventDefault();
    if (!unboxForm.image) {
      alert('Vui lòng tải ảnh feedback hoặc nhập đường dẫn ảnh.');
      return;
    }
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'unbox', ...unboxForm }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể thêm feedback.');
      setUnboxList((prev) => [data.item, ...prev]);
      setUnboxForm({
        user: '',
        collection: products[0]?.collection || 'Bộ sưu tập Capybara Chill',
        figureName: '',
        stars: 5,
        image: '',
        text: '',
        verified: true,
      });
      if (unboxFileRef.current) unboxFileRef.current.value = '';
      flash('✓ Đã thêm feedback mới vào Góc Unbox!');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddProductReview = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'product', ...reviewForm }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể thêm đánh giá.');
      setProductReviews((prev) => [data.item, ...prev]);
      setReviewForm((prev) => ({ ...prev, author: '', comment: '', stars: 5 }));
      flash('✓ Đã thêm đánh giá vào trang sản phẩm!');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleHide = async (type, item) => {
    try {
      const res = await fetch('/api/feedback', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, id: item.id, hidden: !item.hidden }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể cập nhật trạng thái.');
      if (type === 'unbox') {
        setUnboxList((prev) => prev.map((r) => (String(r.id) === String(item.id) ? data.item : r)));
      } else {
        setProductReviews((prev) => prev.map((r) => (String(r.id) === String(item.id) ? data.item : r)));
      }
      flash(data.item.hidden ? 'Đã ẩn feedback khỏi trang khách.' : '✓ Đã hiển thị lại feedback.');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteFeedback = async (type, id) => {
    if (!confirm('Xóa vĩnh viễn feedback này?')) return;
    try {
      const res = await fetch(`/api/feedback?type=${type}&id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể xóa feedback.');
      if (type === 'unbox') {
        setUnboxList((prev) => prev.filter((r) => String(r.id) !== String(id)));
      } else {
        setProductReviews((prev) => prev.filter((r) => String(r.id) !== String(id)));
      }
      flash('✓ Đã xóa feedback.');
    } catch (err) {
      alert(err.message);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: '8px',
    border: '1px solid var(--border-medium)',
    fontSize: '13.5px',
    background: '#FFFFFF',
  };

  return (
    <section
      style={{
        background: '#FFFFFF',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-xl)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-light)',
        marginBottom: 'var(--space-2xl)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '21px', margin: 0 }}>
            Quản Lý Bài Viết (Blog) &amp; Kiểm Soát Feedback
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', margin: '4px 0 0 0' }}>
            Thêm/sửa/xóa bài viết, tải ảnh bìa và duyệt, ẩn hoặc thêm mới feedback Góc Unbox &amp; Đánh giá sản phẩm.
          </p>
        </div>
        <button type="button" onClick={loadAll} className="btn btn-outline btn-sm" disabled={loading}>
          {loading ? 'Đang tải…' : '↻ Làm mới'}
        </button>
      </div>

      {statusMsg && (
        <div
          role="status"
          style={{
            padding: '10px 14px',
            marginBottom: '16px',
            borderRadius: '8px',
            background: '#ECFDF5',
            color: '#065F46',
            fontWeight: 700,
            fontSize: '13.5px',
          }}
        >
          {statusMsg}
        </div>
      )}

      {/* Sub-tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '22px' }}>
        <button
          type="button"
          onClick={() => setSubTab('blog')}
          className={`btn btn-sm ${subTab === 'blog' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Bài viết Blog ({posts.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('unbox')}
          className={`btn btn-sm ${subTab === 'unbox' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Feedback Góc Unbox ({unboxList.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab('reviews')}
          className={`btn btn-sm ${subTab === 'reviews' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Đánh giá sản phẩm ({productReviews.length})
        </button>
      </div>

      {/* === SUBTAB 1: BLOG CMS === */}
      {subTab === 'blog' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
          <form onSubmit={handleSaveBlog} style={{ background: '#F8FAFC', padding: '18px', borderRadius: '14px', border: '1px solid var(--border-light)', display: 'grid', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '16px' }}>
                {editingSlug ? '✏️ Chỉnh sửa bài viết' : '➕ Thêm bài viết mới'}
              </h3>
              {editingSlug && (
                <button type="button" onClick={resetBlogForm} className="btn btn-outline btn-xs" style={{ fontSize: '12px', padding: '4px 10px' }}>
                  Hủy sửa
                </button>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Tiêu đề bài viết *</label>
              <input
                type="text"
                required
                placeholder="VD: Cách bảo quản mô hình Capybara không bị trầy sơn"
                value={blogForm.title}
                onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Danh mục</label>
                <input
                  type="text"
                  value={blogForm.category}
                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Thời gian đọc</label>
                <input
                  type="text"
                  value={blogForm.readTime}
                  onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Ảnh bìa bài viết (Up ảnh từ máy hoặc dán URL)</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                <input
                  ref={blogFileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    uploadImageFile(
                      e.target.files?.[0],
                      (url) => setBlogForm((prev) => ({ ...prev, coverImage: url })),
                      setUploadingBlogImg
                    )
                  }
                />
                <button
                  type="button"
                  onClick={() => blogFileRef.current?.click()}
                  className="btn btn-secondary btn-sm"
                  disabled={uploadingBlogImg}
                >
                  {uploadingBlogImg ? 'Đang tải ảnh…' : '📷 Tải ảnh từ máy'}
                </button>
                <input
                  type="text"
                  placeholder="Hoặc dán đường dẫn ảnh..."
                  value={blogForm.coverImage}
                  onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })}
                  style={{ ...inputStyle, flex: 1, minWidth: '160px' }}
                />
              </div>
              {blogForm.coverImage && (
                <div style={{ height: '140px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)', background: '#FFF' }}>
                  <img src={blogForm.coverImage} alt="Xem trước ảnh bìa" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Sản phẩm gợi ý kèm bài</label>
              <select
                value={blogForm.relatedSlug}
                onChange={(e) => setBlogForm({ ...blogForm, relatedSlug: e.target.value })}
                style={inputStyle}
              >
                {products.map((p) => (
                  <option key={p.id} value={p.slug}>{p.shortName || p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Mô tả ngắn (Excerpt) *</label>
              <textarea
                rows="2"
                required
                placeholder="Tóm tắt 1–2 câu hiển thị ngoài thẻ bài viết..."
                value={blogForm.excerpt}
                onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Nội dung chi tiết (cách nhau 1 dòng trống để chia mục)</label>
              <textarea
                rows="6"
                required
                placeholder={"Tiêu đề mục 1\nNội dung đoạn 1...\n\nTiêu đề mục 2\nNội dung đoạn 2..."}
                value={blogForm.content}
                onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                style={inputStyle}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-sm" disabled={uploadingBlogImg}>
              {editingSlug ? 'Lưu thay đổi bài viết' : 'Đăng bài viết mới'}
            </button>
          </form>

          {/* Blog list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Danh sách bài viết đang hiển thị ({posts.length})</h3>
            {posts.map((post) => (
              <div
                key={post.slug}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-light)',
                  background: '#FFFFFF',
                  alignItems: 'center',
                }}
              >
                <img
                  src={post.coverImage || '/images/products/capy-1.jpg'}
                  alt={post.title}
                  style={{ width: '76px', height: '64px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--cta-primary)' }}>
                    {post.category} · {post.date}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)', margin: '2px 0' }}>
                    {post.title}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                    <Link href={`/blog/${post.slug}`} target="_blank" style={{ fontSize: '12px', fontWeight: 700, color: '#0284C7' }}>
                      Xem bài
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleEditBlog(post)}
                      style={{ fontSize: '12px', fontWeight: 700, color: 'var(--cta-primary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBlog(post.slug, post.title)}
                      style={{ fontSize: '12px', fontWeight: 700, color: '#DC2626', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* === SUBTAB 2: UNBOX FEEDBACK CMS === */}
      {subTab === 'unbox' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
          <form onSubmit={handleAddUnbox} style={{ background: '#F8FAFC', padding: '18px', borderRadius: '14px', border: '1px solid var(--border-light)', display: 'grid', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>➕ Admin thêm Feedback Góc Unbox</h3>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Tên khách hàng *</label>
              <input
                type="text"
                required
                placeholder="VD: Minh Anh (Cầu Giấy)"
                value={unboxForm.user}
                onChange={(e) => setUnboxForm({ ...unboxForm, user: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Bộ sưu tập</label>
                <select
                  value={unboxForm.collection}
                  onChange={(e) => setUnboxForm({ ...unboxForm, collection: e.target.value })}
                  style={inputStyle}
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.collection || p.name}>{p.shortName || p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Số sao</label>
                <select
                  value={unboxForm.stars}
                  onChange={(e) => setUnboxForm({ ...unboxForm, stars: Number(e.target.value) })}
                  style={inputStyle}
                >
                  {[5, 4, 3, 2, 1].map((s) => <option key={s} value={s}>{s} sao</option>)}
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Nhân vật / Mẫu bóc trúng *</label>
              <input
                type="text"
                required
                placeholder="VD: Capybara Đội Cam Secret"
                value={unboxForm.figureName}
                onChange={(e) => setUnboxForm({ ...unboxForm, figureName: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Ảnh chụp feedback *</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                <input
                  ref={unboxFileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    uploadImageFile(
                      e.target.files?.[0],
                      (url) => setUnboxForm((prev) => ({ ...prev, image: url })),
                      setUploadingUnboxImg
                    )
                  }
                />
                <button
                  type="button"
                  onClick={() => unboxFileRef.current?.click()}
                  className="btn btn-secondary btn-sm"
                  disabled={uploadingUnboxImg}
                >
                  {uploadingUnboxImg ? 'Đang tải ảnh…' : '📷 Tải ảnh feedback'}
                </button>
                <input
                  type="text"
                  placeholder="Hoặc đường dẫn ảnh..."
                  value={unboxForm.image}
                  onChange={(e) => setUnboxForm({ ...unboxForm, image: e.target.value })}
                  style={{ ...inputStyle, flex: 1, minWidth: '150px' }}
                />
              </div>
              {unboxForm.image && (
                <div style={{ height: '130px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-light)', background: '#FFF' }}>
                  <img src={unboxForm.image} alt="Xem trước feedback" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Nội dung cảm nhận *</label>
              <textarea
                rows="3"
                required
                placeholder="Cảm nhận của khách khi nhận và bóc hộp..."
                value={unboxForm.text}
                onChange={(e) => setUnboxForm({ ...unboxForm, text: e.target.value })}
                style={inputStyle}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-sm" disabled={uploadingUnboxImg}>
              Thêm vào Góc Unbox
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Tất cả Feedback Góc Unbox ({unboxList.length})</h3>
            {unboxList.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-light)',
                  background: item.hidden ? '#FEF2F2' : '#FFFFFF',
                  opacity: item.hidden ? 0.78 : 1,
                }}
              >
                <img
                  src={item.image}
                  alt={item.user}
                  style={{ width: '68px', height: '68px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '14px' }}>{item.user}</strong>
                    <span style={{ fontSize: '12px', color: '#D97706' }}>{'★'.repeat(item.stars || 5)}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--cta-primary)', fontWeight: 700 }}>
                    {item.figureName} · {item.hidden ? 'Đang ẩn' : 'Đang hiển thị'}
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '4px 0 8px' }}>{item.text}</p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => handleToggleHide('unbox', item)}
                      style={{ fontSize: '12px', fontWeight: 700, color: '#0F766E', background: '#CCFBF1', padding: '3px 9px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
                    >
                      {item.hidden ? 'Hiện lại' : 'Ẩn tạm'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteFeedback('unbox', item.id)}
                      style={{ fontSize: '12px', fontWeight: 700, color: '#DC2626', background: '#FEE2E2', padding: '3px 9px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
                    >
                      Xóa vĩnh viễn
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* === SUBTAB 3: PRODUCT REVIEWS CMS === */}
      {subTab === 'reviews' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'start' }}>
          <form onSubmit={handleAddProductReview} style={{ background: '#F8FAFC', padding: '18px', borderRadius: '14px', border: '1px solid var(--border-light)', display: 'grid', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>➕ Admin thêm Đánh giá sản phẩm</h3>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Sản phẩm</label>
              <select
                value={reviewForm.productId}
                onChange={(e) => setReviewForm({ ...reviewForm, productId: Number(e.target.value) })}
                style={inputStyle}
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.shortName || p.name} ({p.code})</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Tên khách hàng *</label>
                <input
                  type="text"
                  required
                  placeholder="VD: Hải Yến (Ba Đình)"
                  value={reviewForm.author}
                  onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Số sao</label>
                <select
                  value={reviewForm.stars}
                  onChange={(e) => setReviewForm({ ...reviewForm, stars: Number(e.target.value) })}
                  style={inputStyle}
                >
                  {[5, 4, 3, 2, 1].map((s) => <option key={s} value={s}>{s} sao</option>)}
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '12.5px', marginBottom: '4px' }}>Nội dung đánh giá *</label>
              <textarea
                rows="3"
                required
                placeholder="Nhập phản hồi của khách hàng..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                style={inputStyle}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-sm">
              Thêm đánh giá sản phẩm
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Tất cả Đánh giá sản phẩm ({productReviews.length})</h3>
            {productReviews.map((rev) => (
              <div
                key={rev.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-light)',
                  background: rev.hidden ? '#FEF2F2' : '#FFFFFF',
                  opacity: rev.hidden ? 0.78 : 1,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                  <div>
                    <strong style={{ fontSize: '14px' }}>{rev.author}</strong>{' '}
                    <span style={{ fontSize: '12px', color: 'var(--cta-primary)', fontWeight: 700 }}>· {rev.productName}</span>
                  </div>
                  <span style={{ fontSize: '12px', color: '#D97706' }}>{'★'.repeat(rev.stars || 5)} · {rev.date}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '6px 0 8px' }}>{rev.comment}</p>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 700, color: rev.hidden ? '#B91C1C' : '#059669' }}>
                    {rev.hidden ? 'Đang ẩn' : 'Đang hiển thị'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleHide('product', rev)}
                    style={{ fontSize: '12px', fontWeight: 700, color: '#0F766E', background: '#CCFBF1', padding: '3px 9px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
                  >
                    {rev.hidden ? 'Hiện lại' : 'Ẩn tạm'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteFeedback('product', rev.id)}
                    style={{ fontSize: '12px', fontWeight: 700, color: '#DC2626', background: '#FEE2E2', padding: '3px 9px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
                  >
                    Xóa vĩnh viễn
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
