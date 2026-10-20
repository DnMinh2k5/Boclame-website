'use client';

import { useState } from 'react';

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  // ID Fanpage Bóc Là Mê trên Facebook
  const PAGE_ID = '61595107913027';
  const MESSENGER_URL = `https://m.me/${PAGE_ID}`;
  const ZALO_PHONE = '0968123456';
  const HOTLINE = '0968 123 456';

  return (
    <>
      {/* Menu popup khi bấm mở */}
      {isOpen && (
        <div
          className="floating-chat-popup"
          role="dialog"
          aria-label="Kênh hỗ trợ trực tuyến Bóc Là Mê"
          style={{
            position: 'fixed',
            bottom: '95px',
            right: '24px',
            width: '320px',
            maxWidth: 'calc(100vw - 32px)',
            background: '#FFFFFF',
            borderRadius: '20px',
            boxShadow: '0 12px 36px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(0,0,0,0.06)',
            zIndex: 9999,
            overflow: 'hidden',
            animation: 'slideUpFade 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)',
              color: '#FFFFFF',
              padding: '16px 18px',
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                }}
              >
                🎁
              </div>
              <div>
                <div style={{ fontWeight: '800', fontSize: '15px' }}>BÓC LÀ MÊ Support</div>
                <div style={{ fontSize: '12px', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981', display: 'inline-block' }}></span>
                  Đang trực tuyến • Phản hồi 1-2 phút
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng bảng chat"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(0,0,0,0.15)',
                color: '#FFF',
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '14px',
                border: 'none',
              }}
            >
              ✕
            </button>
          </div>

          {/* Body Options */}
          <div style={{ padding: '14px 14px 16px' }}>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: 1.4 }}>
              Bạn cần tư vấn mẫu túi mù, đặt combo hay kiểm tra đơn hàng? Chọn kênh bên dưới nhé:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {/* Option 1: Messenger (Chính) */}
              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '11px 14px',
                  background: 'linear-gradient(135deg, #00B2FE 0%, #006AFF 100%)',
                  color: '#FFFFFF',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontWeight: '700',
                  fontSize: '14px',
                  boxShadow: '0 4px 12px rgba(0, 106, 255, 0.28)',
                  transition: 'transform 0.15s ease',
                }}
              >
                <div style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFFFFF">
                    <path d="M12 2C6.48 2 2 6.03 2 11c0 2.87 1.5 5.43 3.84 7.04v3.46l3.32-1.82c.9.25 1.86.38 2.84.38 5.52 0 10-4.03 10-9s-4.48-9-10-9zm1.05 12.15l-2.61-2.78-5.1 2.78 5.61-5.95 2.67 2.78 5.04-2.78-5.61 5.95z"/>
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div>Chat qua Messenger</div>
                  <small style={{ fontSize: '11px', opacity: 0.85, fontWeight: '400' }}>Mở app chat trực tiếp với Fanpage</small>
                </div>
                <span>→</span>
              </a>

              {/* Option 2: Zalo */}
              <a
                href={`https://zalo.me/${ZALO_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  background: '#F0F7FF',
                  color: '#0068FF',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontWeight: '700',
                  fontSize: '13px',
                  border: '1px solid #D0E4FF',
                }}
              >
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#0068FF', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '900' }}>
                  Z
                </div>
                <div style={{ flex: 1 }}>
                  <div>Nhắn tin Zalo</div>
                  <small style={{ fontSize: '11px', color: '#475569', fontWeight: '400' }}>Hỗ trợ nhanh qua Zalo tư vấn</small>
                </div>
                <span>→</span>
              </a>

              {/* Option 3: Hotline */}
              <a
                href={`tel:${ZALO_PHONE}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  background: '#F8F9FC',
                  color: 'var(--text-primary)',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontWeight: '700',
                  fontSize: '13px',
                  border: '1px solid var(--border-light)',
                }}
              >
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.12)', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  📞
                </div>
                <div style={{ flex: 1 }}>
                  <div>Gọi Hotline: {HOTLINE}</div>
                  <small style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '400' }}>Hỗ trợ hỏa tốc tại Hà Nội</small>
                </div>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Nút bấm nổi chính ở góc dưới */}
      <div
        className="floating-chat-trigger-wrap"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 9998,
        }}
      >
        {/* Bong bóng gợi ý khi chưa mở */}
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            className="floating-chat-tooltip"
            style={{
              position: 'absolute',
              bottom: '12px',
              right: '68px',
              background: '#0F172A',
              color: '#FFFFFF',
              padding: '6px 12px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: '700',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>Chat với shop 💬</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          aria-label="Mở kênh chat hỗ trợ Messenger"
          className="floating-chat-btn"
          style={{
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #00B2FE 0%, #006AFF 50%, #7C3AED 100%)',
            color: '#FFFFFF',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(0, 106, 255, 0.42)',
            cursor: 'pointer',
            transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
            position: 'relative',
          }}
        >
          {isOpen ? (
            <span style={{ fontSize: '22px', fontWeight: 'bold' }}>✕</span>
          ) : (
            <>
              {/* Icon Messenger */}
              <svg viewBox="0 0 24 24" width="30" height="30" fill="#FFFFFF">
                <path d="M12 2C6.48 2 2 6.03 2 11c0 2.87 1.5 5.43 3.84 7.04v3.46l3.32-1.82c.9.25 1.86.38 2.84.38 5.52 0 10-4.03 10-9s-4.48-9-10-9zm1.05 12.15l-2.61-2.78-5.1 2.78 5.61-5.95 2.67 2.78 5.04-2.78-5.61 5.95z"/>
              </svg>
              {/* Pulse dot thông báo */}
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  background: '#10B981',
                  border: '2px solid #FFFFFF',
                }}
              ></span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
