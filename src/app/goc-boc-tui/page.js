'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { products as defaultProducts, unboxReviews as initialReviews } from '@/data/products';
import { useAuth } from '@/context/AuthContext';

export default function UnboxCornerPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [filterTag, setFilterTag] = useState('all');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [allProducts, setAllProducts] = useState(defaultProducts);

  // Form states
  const [submitForm, setSubmitForm] = useState({
    name: '',
    collection: defaultProducts[0]?.collection || defaultProducts[0]?.name || 'Bộ sưu tập Capybara Chill',
    figureName: '',
    stars: 5,
    image: '',
    review: '',
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const fileInputRef = useRef(null);

  const [reviewsList, setReviewsList] = useState(initialReviews);

  // Fetch dynamic products from API if any were added by admin
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setAllProducts(data);
          setSubmitForm(prev => ({
            ...prev,
            collection: prev.collection || data[0]?.collection || data[0]?.name,
          }));
        }
      })
      .catch(() => {});
  }, []);

  // Load live reviews from server API
  useEffect(() => {
    fetch('/api/feedback?type=unbox', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) {
          setReviewsList(data);
        }
      })
      .catch(() => {});
  }, []);

  const handleAdminDeleteFeedback = async (id) => {
    if (!confirm('Xóa bài feedback này khỏi Góc Unbox?')) return;
    try {
      const res = await fetch(`/api/feedback?type=unbox&id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể xóa feedback.');
      setReviewsList((prev) => prev.filter((r) => String(r.id) !== String(id)));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleImageFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show immediate local preview via FileReader
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target.result);
    };
    reader.readAsDataURL(file);

    // Upload to server
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setSubmitForm(prev => ({ ...prev, image: data.url }));
      } else {
        // Fallback to data URL preview if upload had serverless filesystem restrictions
        setSubmitForm(prev => ({ ...prev, image: reader.result || '' }));
      }
    } catch {
      // Keep local preview data URL as fallback
      setSubmitForm(prev => ({ ...prev, image: reader.result || '' }));
    } finally {
      setUploadingImage(false);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview('');
    setSubmitForm(prev => ({ ...prev, image: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const filteredReviews = filterTag === 'all'
    ? reviewsList
    : reviewsList.filter(r => r.collection === filterTag || r.figureName === filterTag || r.tag === filterTag);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!submitForm.name.trim()) {
      alert('Vui lòng nhập họ tên hoặc biệt danh của bạn.');
      return;
    }
    if (!submitForm.figureName.trim()) {
      alert('Vui lòng nhập tên mô hình / nhân vật bạn đã bóc trúng.');
      return;
    }
    const finalImg = submitForm.image || imagePreview;
    if (!finalImg) {
      alert('Vui lòng tải lên ảnh chụp mô hình túi mù bạn vừa bóc.');
      return;
    }
    if (!submitForm.review.trim()) {
      alert('Vui lòng chia sẻ cảm xúc của bạn khi xé túi mù.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'unbox',
          user: submitForm.name.trim(),
          collection: submitForm.collection,
          figureName: submitForm.figureName.trim(),
          stars: parseInt(submitForm.stars) || 5,
          text: submitForm.review.trim(),
          image: finalImg,
          verified: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Không thể gửi feedback lúc này.');

      setReviewsList((prev) => [data.item, ...prev]);
      setSubmittedMessage(true);
      setTimeout(() => {
        setSubmittedMessage(false);
        setShowSubmitModal(false);
        setSubmitForm({
          name: '',
          collection: allProducts[0]?.collection || allProducts[0]?.name || 'Bộ sưu tập Capybara Chill',
          figureName: '',
          stars: 5,
          image: '',
          review: '',
        });
        setImagePreview('');
        if (fileInputRef.current) fileInputRef.current.value = '';
      }, 1800);
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: 'var(--space-3xl) var(--space-md)' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
        <div style={{ display: 'inline-block', padding: '4px 14px', background: 'rgba(255, 92, 154, 0.1)', color: 'var(--accent-pink)', fontWeight: '700', borderRadius: 'var(--radius-full)', fontSize: '13px', marginBottom: '8px' }}>
          FEEDBACK KHÁCH HÀNG
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', marginBottom: '8px' }}>
          Góc Bóc Túi Mù
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '580px', margin: '0 auto var(--space-lg)' }}>
          Chia sẻ niềm vui tự tay xé túi mù và khoe những nhân vật xinh xắn bạn bóc được!
        </p>

        <div style={{ display: 'inline-flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="button"
            className="btn btn-primary btn-md"
            onClick={() => setShowSubmitModal(true)}
            id="btn-open-submit-unbox"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <span>Gửi ảnh bóc túi của bạn</span>
          </button>
          {isAdmin && (
            <Link href="/admin?tab=cms" className="btn btn-outline btn-md">
              Quản lý Feedback (Admin)
            </Link>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      {reviewsList.length > 0 && (
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: 'var(--space-2xl)' }}>
          <button
            onClick={() => setFilterTag('all')}
            className={`btn btn-sm ${filterTag === 'all' ? 'btn-primary' : 'btn-outline'}`}
          >
            Tất cả ({reviewsList.length})
          </button>
          {allProducts.map((p) => {
            const collName = p.collection || p.name;
            const count = reviewsList.filter(r => r.collection === collName).length;
            if (count === 0) return null;
            return (
              <button
                key={p.id}
                onClick={() => setFilterTag(collName)}
                className={`btn btn-sm ${filterTag === collName ? 'btn-primary' : 'btn-outline'}`}
              >
                {p.shortName || p.name} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Reviews Grid */}
      {filteredReviews.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-3xl) var(--space-md)', background: '#FFFFFF', borderRadius: 'var(--radius-xl)', maxWidth: '540px', margin: '0 auto', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px', color: 'var(--text-muted)' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Chưa có bài khoe túi mù nào</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px', lineHeight: '1.6' }}>
            Bạn vừa bóc được mô hình xinh? Hãy là người đầu tiên khoe ảnh bóc túi để nhận ngay mã ưu đãi 20.000đ từ shop nhé!
          </p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowSubmitModal(true)}
          >
            Gửi ảnh & cảm nhận đầu tiên
          </button>
        </div>
      ) : (
        <div className="unbox-grid">
          {filteredReviews.map((rev) => (
            <div key={rev.id} className="unbox-card" style={{ boxShadow: 'var(--shadow-sm)', overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
              <div className="unbox-image" style={{ position: 'relative', height: '240px', background: '#F8F9FC' }}>
                <img
                  src={rev.image}
                  alt={`Ảnh bóc túi của ${rev.user}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="unbox-info" style={{ padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <strong className="unbox-user" style={{ fontSize: '16px' }}>{rev.user}</strong>
                  {rev.verified && (
                    <span style={{ fontSize: '12px', color: 'var(--accent-green)', fontWeight: '600' }}>
                      ✓ Đã mua tại shop
                    </span>
                  )}
                </div>
                {rev.collection && (
                  <div style={{ fontSize: '12px', color: 'var(--cta-primary)', fontWeight: '600', marginBottom: '4px' }}>
                    {rev.collection}
                  </div>
                )}
                {rev.figureName && (
                  <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
                    Bóc trúng: <span style={{ color: 'var(--accent-pink)' }}>{rev.figureName}</span>
                  </div>
                )}
                <div className="unbox-stars" style={{ color: '#F59E0B', fontSize: '14px', marginBottom: '8px' }}>
                  {'★'.repeat(rev.stars || 5)}
                </div>
                <p className="unbox-desc" style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{rev.text}"</p>
                {isAdmin && (
                  <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      onClick={() => handleAdminDeleteFeedback(rev.id)}
                      style={{ fontSize: '12px', fontWeight: 700, color: '#DC2626', background: '#FEF2F2', padding: '4px 10px', borderRadius: '6px' }}
                    >
                      Xóa feedback
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Submission Modal */}
      {showSubmitModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15,23,42,0.7)',
          zIndex: 500,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
        }}>
          <div style={{
            background: '#FFF',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-2xl)',
            width: '100%',
            maxWidth: '540px',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          }}>
            <button
              onClick={() => setShowSubmitModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                fontSize: '22px',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                lineHeight: 1,
              }}
              aria-label="Đóng"
            >
              ✕
            </button>

            {submittedMessage ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-xl) 0' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(43, 196, 168, 0.12)', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '22px', color: 'var(--accent-green)', marginBottom: '8px' }}>Gửi ảnh thành công!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Khoảnh khắc bóc túi của bạn đã xuất hiện trên trang! Mã giảm giá <strong>BOCLAME20K</strong> đã sẵn sàng cho đơn tiếp theo.</p>
              </div>
            ) : (
              <div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', marginBottom: '6px' }}>
                  Khoe Khoảnh Khắc Bóc Túi
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                  Chia sẻ cảm xúc mở seal để nhận ngay mã giảm giá 20.000đ từ BÓC LÀ MÊ!
                </p>

                <form onSubmit={handleFormSubmit}>
                  {/* Field 1: Họ tên */}
                  <div className="form-group" style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', marginBottom: '6px' }}>
                      Tên hoặc biệt danh của bạn *
                    </label>
                    <input
                      type="text"
                      placeholder="Ví dụ: Bé Mèo Cute, Hằng Nga..."
                      value={submitForm.name}
                      onChange={(e) => setSubmitForm({ ...submitForm, name: e.target.value })}
                      required
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '14px' }}
                    />
                  </div>

                  {/* Field 2: Bộ sưu tập từ danh sách sản phẩm */}
                  <div className="form-group" style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', marginBottom: '6px' }}>
                      Bộ sưu tập bạn đã bóc *
                    </label>
                    <select
                      value={submitForm.collection}
                      onChange={(e) => setSubmitForm({ ...submitForm, collection: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '14px', background: '#FFF' }}
                    >
                      {allProducts.map((p) => (
                        <option key={p.id} value={p.collection || p.name}>
                          {p.name} ({p.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Field 3: Mô hình bóc được (người dùng tự điền chữ vào) */}
                  <div className="form-group" style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', marginBottom: '6px' }}>
                      Tên mô hình / nhân vật bạn bóc được *
                    </label>
                    <input
                      type="text"
                      placeholder="Ví dụ: Capybara tắm bồn, Thần Tài ôm thỏi vàng, Skibidi..."
                      value={submitForm.figureName}
                      onChange={(e) => setSubmitForm({ ...submitForm, figureName: e.target.value })}
                      required
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '14px' }}
                    />
                  </div>

                  {/* Field 4: Tải ảnh chụp mô hình thực tế */}
                  <div className="form-group" style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', marginBottom: '6px' }}>
                      Hình ảnh chụp mô hình bạn vừa bóc *
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleImageFileChange}
                      style={{ display: 'none' }}
                    />
                    {imagePreview ? (
                      <div style={{ position: 'relative', width: '100%', height: '180px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-medium)', background: '#F8F9FC' }}>
                        <img
                          src={imagePreview}
                          alt="Xem trước ảnh bóc túi"
                          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                        <div style={{ position: 'absolute', bottom: '8px', right: '8px', display: 'flex', gap: '6px' }}>
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="btn btn-secondary btn-xs"
                            style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 2px 4px rgba(0,0,0,0.15)', fontSize: '12px', padding: '4px 10px' }}
                            disabled={uploadingImage}
                          >
                            {uploadingImage ? 'Đang tải…' : 'Đổi ảnh khác'}
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="btn btn-outline btn-xs"
                            style={{ background: 'rgba(255,255,255,0.95)', color: '#DC2626', borderColor: '#DC2626', fontSize: '12px', padding: '4px 10px' }}
                            disabled={uploadingImage}
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        style={{
                          border: '2px dashed var(--border-medium)',
                          borderRadius: '10px',
                          padding: '24px 16px',
                          textAlign: 'center',
                          cursor: 'pointer',
                          background: 'var(--bg-primary)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <div style={{ color: 'var(--cta-primary)', marginBottom: '8px' }}>
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto' }}>
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                            <circle cx="12" cy="13" r="4" />
                          </svg>
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '2px' }}>
                          Bấm để tải ảnh từ điện thoại / máy tính
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                          Hỗ trợ chụp trực tiếp hoặc tải ảnh JPG, PNG, WEBP
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field 5: Số sao */}
                  <div className="form-group" style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', marginBottom: '6px' }}>
                      Mức độ hài lòng ({submitForm.stars} sao)
                    </label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setSubmitForm({ ...submitForm, stars: star })}
                          style={{
                            fontSize: '26px',
                            color: star <= submitForm.stars ? '#F59E0B' : '#CBD5E1',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '0 4px',
                            lineHeight: 1,
                          }}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Field 6: Cảm nhận */}
                  <div className="form-group" style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '13px', marginBottom: '6px' }}>
                      Cảm xúc khi xé túi mù *
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Kể về cảm giác hồi hộp của bạn, mô hình đẹp ra sao, độ nét chi tiết..."
                      value={submitForm.review}
                      onChange={(e) => setSubmitForm({ ...submitForm, review: e.target.value })}
                      required
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '14px' }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '8px', marginTop: 'var(--space-lg)' }}>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ flex: 1, justifyContent: 'center' }}
                      disabled={uploadingImage || submitting}
                    >
                      {uploadingImage ? 'Đang tải ảnh lên…' : submitting ? 'Đang lưu…' : 'Đăng ảnh & Nhận mã 20k'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setShowSubmitModal(false)}
                      disabled={uploadingImage}
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Call to shop */}
      <div style={{ textAlign: 'center', marginTop: 'var(--space-4xl)', padding: 'var(--space-2xl)', background: 'var(--bg-white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-light)' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', marginBottom: '8px' }}>
          Bạn Đã Sẵn Sàng Bóc Túi Của Riêng Mình?
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
          Hàng ngàn túi mù nguyên seal đang chờ bạn khám phá hôm nay.
        </p>
        <Link href="/san-pham" className="btn btn-buy btn-lg">
          Chọn túi mù yêu thích ngay →
        </Link>
      </div>
    </div>
  );
}
