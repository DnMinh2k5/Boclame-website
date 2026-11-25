'use client';

import { useState } from 'react';

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  const PAGE_ID = '61595107913027';
  const MESSENGER_URL = `https://m.me/${PAGE_ID}`;
  const ZALO_PHONE = '0335677228';
  const HOTLINE = '0335 677 228';

  return (
    <>
      {isOpen && (
        <div
          className="floating-chat-popup"
          role="dialog"
          aria-label="Kênh hỗ trợ trực tuyến Bóc Là Mê"
        >
          <div className="floating-chat-head">
            <div className="floating-chat-head-info">
              <div className="floating-chat-avatar" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div>
                <div className="floating-chat-title">Hỗ Trợ Bóc Là Mê</div>
                <div className="floating-chat-status">Trực tuyến · Phản hồi 1–2 phút</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng bảng chat"
              className="floating-chat-close"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="floating-chat-body">
            <p className="floating-chat-desc">
              Cần tư vấn mẫu hộp mù, combo ưu đãi hay kiểm tra đơn hàng Hà Nội? Chọn kênh bên dưới:
            </p>

            <div className="floating-chat-links">
              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="floating-chat-link primary"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.03 2 11c0 2.87 1.5 5.43 3.84 7.04v3.46l3.32-1.82c.9.25 1.86.38 2.84.38 5.52 0 10-4.03 10-9s-4.48-9-10-9zm1.05 12.15l-2.61-2.78-5.1 2.78 5.61-5.95 2.67 2.78 5.04-2.78-5.61 5.95z"/>
                </svg>
                <div style={{ flex: 1 }}>
                  <div>Chat qua Messenger</div>
                  <small>Mở trò chuyện trực tiếp Fanpage</small>
                </div>
                <span>→</span>
              </a>

              <a
                href={`https://zalo.me/${ZALO_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="floating-chat-link"
              >
                <span className="floating-chat-zalo">Z</span>
                <div style={{ flex: 1 }}>
                  <div>Nhắn tin Zalo</div>
                  <small>Tư vấn nhanh qua Zalo tiệm</small>
                </div>
                <span>→</span>
              </a>

              <a href={`tel:${ZALO_PHONE}`} className="floating-chat-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div style={{ flex: 1 }}>
                  <div>Gọi Hotline: {HOTLINE}</div>
                  <small>Hỗ trợ hỏa tốc nội thành Hà Nội</small>
                </div>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="floating-chat-trigger-wrap">
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="floating-chat-tooltip"
          >
            Tư vấn đặt hàng
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          aria-label="Mở kênh hỗ trợ trực tuyến"
          className="floating-chat-btn"
        >
          {isOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.03 2 11c0 2.87 1.5 5.43 3.84 7.04v3.46l3.32-1.82c.9.25 1.86.38 2.84.38 5.52 0 10-4.03 10-9s-4.48-9-10-9zm1.05 12.15l-2.61-2.78-5.1 2.78 5.61-5.95 2.67 2.78 5.04-2.78-5.61 5.95z"/>
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
