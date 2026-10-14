'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { unboxReviews } from '@/data/products';

export default function UnboxCornerPage() {
  const [filterTag, setFilterTag] = useState('all');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  // Form states
  const [submitForm, setSubmitForm] = useState({
    name: '',
    collection: 'Mèo Mây – Mùa Hè',
    stars: 5,
    tag: 'Hình ẩn',
    review: '',
  });

  const [reviewsList, setReviewsList] = useState(unboxReviews);

  const filteredReviews = filterTag === 'all'
    ? reviewsList
    : filterTag === 'secret'
      ? reviewsList.filter(r => r.tag === 'Hình ẩn' || r.tag === 'Hình hiếm')
      : reviewsList.filter(r => r.tag === filterTag);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!submitForm.name || !submitForm.review) {
      alert('Vui lòng điền tên và cảm nhận bóc túi của bạn.');
      return;
    }

    const newRev = {
      id: Date.now(),
      user: submitForm.name,
      stars: parseInt(submitForm.stars),
      text: submitForm.review,
      image: '/images/product-capybara-display.jpg',
      tag: submitForm.tag,
      verified: true,
    };

    setReviewsList([newRev, ...reviewsList]);
    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setShowSubmitModal(false);
    }, 2000);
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
          <button
            onClick={() => setFilterTag('secret')}
            className={`btn btn-sm ${filterTag === 'secret' ? 'btn-primary' : 'btn-outline'}`}
          >
            Nhân vật hiếm
          </button>
          <button
            onClick={() => setFilterTag('Đã mua hàng')}
            className={`btn btn-sm ${filterTag === 'Đã mua hàng' ? 'btn-primary' : 'btn-outline'}`}
          >
            Cảm nhận khách hàng
          </button>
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
          <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Góc feedback đang được cập nhật</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px', lineHeight: '1.6' }}>
            Bọn mình sẽ sớm đăng các ảnh feedback thực tế từ các bạn đã mua túi mù tại Hà Nội. Bạn cũng có thể gửi ảnh bóc túi để xuất hiện tại đây nhé!
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowSubmitModal(true)}
          >
            Gửi ảnh & cảm nhận
          </button>
        </div>
      ) : (
        <div className="unbox-grid">
          {filteredReviews.map((rev) => (
            <div key={rev.id} className="unbox-card" style={{ boxShadow: 'var(--shadow-sm)' }}>
              <div className="unbox-image">
                <Image
                  src={rev.image}
                  alt={`Ảnh bóc túi của ${rev.user}`}
                  width={360}
                  height={360}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="unbox-info">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong className="unbox-user">{rev.user}</strong>
                  {rev.verified && (
                    <span style={{ fontSize: '12px', color: 'var(--accent-green)', fontWeight: '600' }}>
                      ✓ Đã mua tại shop
                    </span>
                  )}
                </div>
                <div className="unbox-stars">{'★'.repeat(rev.stars)}</div>
                <p className="unbox-desc">"{rev.text}"</p>
                <span className="unbox-tag">
                  {rev.tag}
                </span>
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
          background: 'rgba(30,27,46,0.7)',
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
            maxWidth: '520px',
            position: 'relative',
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
              }}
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
                <h3 style={{ fontSize: '22px', color: 'var(--accent-green)', marginBottom: '8px' }}>Gửi thành công!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Mã giảm giá <strong>BOCLAME20K</strong> đã được kích hoạt cho đơn hàng tiếp theo của bạn!</p>
              </div>
            ) : (
              <div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', marginBottom: '6px' }}>
                  Khoe Khoảnh Khắc Bóc Túi
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                  Chia sẻ cảm xúc để nhận ngay mã giảm giá 20.000đ từ BÓC LÀ MÊ!
                </p>

                <form onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <label>Tên hoặc biệt danh của bạn *</label>
                    <input
                      type="text"
                      placeholder="Ví dụ: Bé Mèo Cute"
                      value={submitForm.name}
                      onChange={(e) => setSubmitForm({ ...submitForm, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Bộ sưu tập bạn đã bóc</label>
                    <select
                      value={submitForm.collection}
                      onChange={(e) => setSubmitForm({ ...submitForm, collection: e.target.value })}
                    >
                      <option value="Mèo Mây – Mùa Hè">Mèo Mây – Mùa Hè</option>
                      <option value="Khủng Long – Kỷ Jura">Khủng Long – Kỷ Jura</option>
                      <option value="Thỏ Buồn – Giấc Mơ Hoa">Thỏ Buồn – Giấc Mơ Hoa</option>
                      <option value="Kỳ Lân – Phép Thuật">Kỳ Lân – Phép Thuật</option>
                      <option value="Gấu Mật Ong – Picnic">Gấu Mật Ong – Picnic</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Loại hình bạn bóc trúng</label>
                    <select
                      value={submitForm.tag}
                      onChange={(e) => setSubmitForm({ ...submitForm, tag: e.target.value })}
                    >
                      <option value="Hình ẩn">Hình ẩn (Secret)</option>
                      <option value="Hình hiếm">Hình hiếm (Rare)</option>
                      <option value="Đã mua hàng">Bản phổ thông (Common)</option>
                      <option value="Mua nguyên hộp">Full bộ nguyên hộp</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Cảm xúc khi xé túi mù *</label>
                    <textarea
                      rows="3"
                      placeholder="Kể về cảm giác hồi hộp của bạn, mô hình đẹp ra sao..."
                      value={submitForm.review}
                      onChange={(e) => setSubmitForm({ ...submitForm, review: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '8px', marginTop: 'var(--space-lg)' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                      Đăng khoảnh khắc & Nhận quà
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setShowSubmitModal(false)}>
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
