/**
 * XORAZM AI — Sarlavha Komponenti (Header Component)
 * Asosiy navigatsiya va joriy suhbat ma'lumotlari
 */

import { useState } from 'react';
import { Icon } from '../ui/Icon.jsx';
import { Button } from '../ui/Button.jsx';
import { Tooltip } from '../ui/Tooltip.jsx';
import { exportConversation } from '../../utils/helpers.js';
import { EXPORT_FORMATS } from '../../utils/constants.js';

/**
 * Eksport menyusi (Export menu)
 */
function ExportMenu({ messages, conversationTitle, onClose }) {
  const handleExport = (format) => {
    exportConversation(messages, format, conversationTitle || 'xorazm-suhbat');
    onClose();
  };

  return (
    <div
      style={{
        position: 'absolute',
        right: 0,
        top: 'calc(100% + 8px)',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border-light)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 'var(--z-dropdown)',
        minWidth: '200px',
        overflow: 'hidden',
        animation: 'scaleInTop 0.15s ease forwards',
      }}
    >
      {/* Sarlavha */}
      <div
        style={{
          padding: '10px 16px 8px',
          borderBottom: '1px solid var(--color-border-light)',
          fontSize: '11px',
          fontWeight: '600',
          color: 'var(--color-text-muted)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        Eksport formati
      </div>

      {/* Format ro'yxati */}
      {EXPORT_FORMATS.map(format => (
        <button
          key={format.id}
          onClick={() => handleExport(format.id)}
          style={{
            width: '100%',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '13px',
            color: 'var(--color-text-secondary)',
            fontFamily: 'var(--font-sans)',
            cursor: 'pointer',
            background: 'transparent',
            border: 'none',
            textAlign: 'left',
            transition: 'background var(--transition-fast)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
            e.currentTarget.style.color = 'var(--color-text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--color-text-secondary)';
          }}
        >
          <Icon name="export" size={14} color="var(--color-text-muted)" />
          <div>
            <div style={{ fontWeight: '500' }}>{format.label}</div>
          </div>
        </button>
      ))}
    </div>
  );
}

/**
 * Asosiy Header komponenti
 */
export function Header({
  activeConversation,
  messages,
  isThinking,
  isStreaming,
  onMobileMenuToggle,
  onNewConversation,
  onStopStreaming,
}) {
  const [exportOpen, setExportOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasMessages = messages && messages.length > 0;
  const isBusy = isThinking || isStreaming;

  return (
    <header
      style={{
        height: 'var(--header-height)',
        borderBottom: '1px solid var(--color-border-light)',
        background: 'rgba(255, 253, 247, 0.95)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: '12px',
        flexShrink: 0,
        position: 'relative',
        zIndex: 'var(--z-raised)',
      }}
    >
      {/* Mobil menyu tugmasi (Mobile menu button) */}
      <div className="show-on-mobile" style={{ display: 'none' }}>
        <Button
          variant="ghost"
          size="icon"
          icon="menu"
          onClick={onMobileMenuToggle}
          title="Menyuni ochish"
        />
      </div>

      {/* Joriy suhbat sarlavhasi (Current conversation title) */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        {activeConversation ? (
          <>
            {/* Model belgisi (Model badge) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--color-bg-gold-tint)',
                border: '1px solid var(--color-border-gold-light)',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'linear-gradient(135deg, var(--color-gold-primary), #B8860B)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: '9px',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: '700',
                    color: 'white',
                  }}
                >
                  X
                </span>
              </div>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: '600',
                  color: 'var(--color-text-gold-dark)',
                  letterSpacing: '0.03em',
                }}
              >
                xorazm-1
              </span>
            </div>

            {/* Suhbat nomi */}
            <div style={{ minWidth: 0 }}>
              <h1
                style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: 'var(--color-text-primary)',
                  lineHeight: '1.2',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  margin: 0,
                }}
              >
                {activeConversation.title}
              </h1>
              {/* Holat indikatori (Status indicator) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  marginTop: '2px',
                }}
              >
                {isBusy ? (
                  <>
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: 'var(--color-gold-primary)',
                        animation: 'pulse 1s ease-in-out infinite',
                      }}
                    />
                    <span
                      style={{
                        fontSize: '11px',
                        color: 'var(--color-text-gold)',
                        fontWeight: '500',
                      }}
                    >
                      {isThinking ? 'Fikrlayapti...' : 'Yozmoqda...'}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="status-dot" style={{ width: '6px', height: '6px' }} />
                    <span
                      style={{
                        fontSize: '11px',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {messages.length > 0 ? `${messages.length} xabar` : 'Tayyor'}
                    </span>
                  </>
                )}
              </div>
            </div>
          </>
        ) : (
          // Suhbat tanlanmagan (No conversation selected)
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                background: 'linear-gradient(135deg, var(--color-gold-primary), #B8860B)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-gold)',
              }}
            >
              <Icon name="sparkle" size={16} color="white" />
            </div>
            <div>
              <h1
                style={{
                  fontSize: '15px',
                  fontWeight: '700',
                  color: 'var(--color-text-primary)',
                  margin: 0,
                  letterSpacing: '-0.01em',
                }}
              >
                XORAZM AI
              </h1>
              <div
                style={{
                  fontSize: '11px',
                  color: 'var(--color-text-muted)',
                  letterSpacing: '0.05em',
                }}
              >
                Milliy Sun'iy Intellekt
              </div>
            </div>
          </div>
        )}
      </div>

      {/* O'ng tomondagi harakatlar (Right actions) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          flexShrink: 0,
        }}
      >
        {/* To'xtatish tugmasi (Stop streaming button) */}
        {isStreaming && (
          <Button
            variant="danger"
            size="sm"
            icon="stop"
            onClick={onStopStreaming}
          >
            <span className="hide-on-mobile">To'xtatish</span>
          </Button>
        )}

        {/* Eksport tugmasi (Export button) */}
        {hasMessages && !isBusy && (
          <div style={{ position: 'relative' }}>
            <Tooltip content="Eksport qilish" position="bottom" delay={300}>
              <Button
                variant="ghost"
                size="icon"
                icon="download"
                onClick={() => setExportOpen(prev => !prev)}
                title="Eksport qilish"
              />
            </Tooltip>

            {exportOpen && (
              <>
                <div
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 'calc(var(--z-dropdown) - 1)',
                  }}
                  onClick={() => setExportOpen(false)}
                />
                <ExportMenu
                  messages={messages}
                  conversationTitle={activeConversation?.title}
                  onClose={() => setExportOpen(false)}
                />
              </>
            )}
          </div>
        )}

        {/* Yangi suhbat (New chat shortcut) */}
        <Tooltip content="Yangi suhbat" position="bottom" delay={300}>
          <Button
            variant="secondary"
            size="sm"
            icon="plus"
            onClick={onNewConversation}
          >
            <span className="hide-on-mobile">Yangi</span>
          </Button>
        </Tooltip>
      </div>
    </header>
  );
}

export default Header;
