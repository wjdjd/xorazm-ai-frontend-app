/**
 * XORAZM AI — Xabar Komponenti (Message Component)
 * Foydalanuvchi va AI xabarlarini ko'rsatadi
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { Icon } from '../ui/Icon.jsx';
import { Button } from '../ui/Button.jsx';
import { Tooltip } from '../ui/Tooltip.jsx';
import { copyToClipboard, formatMessageTime, parseMarkdown } from '../../utils/helpers.js';
import { MESSAGE_TYPES } from '../../utils/constants.js';

/**
 * Xabar harakatlari (Message Actions Toolbar)
 */
function MessageActions({ message, isUser, onEdit, onDelete, onRegenerate, onCopy }) {
  const [copyDone, setCopyDone] = useState(false);

  const handleCopy = useCallback(async () => {
    const ok = await onCopy(message.content);
    if (ok) {
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2000);
    }
  }, [message.content, onCopy]);

  return (
    <div
      className="msg-actions"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        padding: '3px 5px',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border-light)',
        boxShadow: 'var(--shadow-md)',
        animation: 'scaleIn 0.15s ease forwards',
        flexShrink: 0,
      }}
    >
      {/* Nusxalash (Copy) */}
      <Tooltip content={copyDone ? 'Nusxalandi!' : 'Nusxalash'} position="top" delay={200}>
        <button
          onClick={handleCopy}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: copyDone ? 'var(--color-success)' : 'var(--color-text-muted)',
            transition: 'all var(--transition-fast)',
          }}
          onMouseEnter={(e) => {
            if (!copyDone) e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
            if (!copyDone) e.currentTarget.style.color = 'var(--color-text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = copyDone ? 'var(--color-success)' : 'var(--color-text-muted)';
          }}
          aria-label="Nusxalash"
        >
          <Icon name={copyDone ? 'check' : 'copySimple'} size={14} />
        </button>
      </Tooltip>

      {/* Tahrirlash (Edit) - faqat foydalanuvchi xabariga */}
      {isUser && (
        <Tooltip content="Tahrirlash" position="top" delay={200}>
          <button
            onClick={() => onEdit(message.id)}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-muted)',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
              e.currentTarget.style.color = 'var(--color-text-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-text-muted)';
            }}
            aria-label="Tahrirlash"
          >
            <Icon name="editSimple" size={14} />
          </button>
        </Tooltip>
      )}

      {/* Qayta yaratish (Regenerate) - faqat AI xabariga */}
      {!isUser && (
        <Tooltip content="Qayta yaratish" position="top" delay={200}>
          <button
            onClick={onRegenerate}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-muted)',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
              e.currentTarget.style.color = 'var(--color-text-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--color-text-muted)';
            }}
            aria-label="Qayta yaratish"
          >
            <Icon name="refresh" size={14} />
          </button>
        </Tooltip>
      )}

      {/* O'chirish (Delete) */}
      <Tooltip content="O'chirish" position="top" delay={200}>
        <button
          onClick={() => onDelete(message.id)}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-text-muted)',
            transition: 'all var(--transition-fast)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-error-light)';
            e.currentTarget.style.color = 'var(--color-error)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--color-text-muted)';
          }}
          aria-label="O'chirish"
        >
          <Icon name="delete" size={14} />
        </button>
      </Tooltip>
    </div>
  );
}

/**
 * Tahrirlash rejimi (Edit mode for user messages)
 */
function EditableContent({ message, onSave, onCancel }) {
  const [value, setValue] = useState(message.content);
  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
    const len = value.length;
    textareaRef.current?.setSelectionRange(len, len);
  }, []);

  // Textarea o'lchamini moslashtirish
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  return (
    <div style={{ width: '100%' }}>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          width: '100%',
          minHeight: '60px',
          padding: '10px 14px',
          borderRadius: 'var(--radius-md)',
          border: '1.5px solid var(--color-border-gold)',
          background: 'rgba(255,255,255,0.95)',
          fontSize: '14px',
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-sans)',
          lineHeight: '1.6',
          resize: 'none',
          outline: 'none',
          boxShadow: '0 0 0 3px rgba(212, 160, 23, 0.1)',
          overflow: 'hidden',
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (value.trim()) onSave(message.id, value.trim());
          }
          if (e.key === 'Escape') onCancel();
        }}
      />
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginTop: '8px',
          justifyContent: 'flex-end',
        }}
      >
        <button
          onClick={onCancel}
          style={{
            padding: '6px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--color-border-light)',
            background: 'var(--color-bg-card)',
            fontSize: '12px',
            fontWeight: '500',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            transition: 'all var(--transition-fast)',
          }}
        >
          Bekor
        </button>
        <button
          onClick={() => value.trim() && onSave(message.id, value.trim())}
          disabled={!value.trim()}
          style={{
            padding: '6px 14px',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: 'linear-gradient(135deg, var(--color-gold-primary), #B8860B)',
            fontSize: '12px',
            fontWeight: '600',
            color: 'white',
            cursor: value.trim() ? 'pointer' : 'not-allowed',
            fontFamily: 'var(--font-sans)',
            opacity: value.trim() ? 1 : 0.6,
            transition: 'all var(--transition-fast)',
            boxShadow: 'var(--shadow-gold)',
          }}
        >
          Saqlash
        </button>
      </div>
    </div>
  );
}

/**
 * AI Avatar
 */
function AIAvatar() {
  return (
    <div
      style={{
        width: '36px',
        height: '36px',
        borderRadius: 'var(--radius-sm)',
        background: 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: 'var(--shadow-gold)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)',
        }}
      />
      <span
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '15px',
          fontWeight: '700',
          color: 'white',
          letterSpacing: '-0.02em',
        }}
      >
        X
      </span>
    </div>
  );
}

/**
 * Foydalanuvchi Avatar
 */
function UserAvatar() {
  return (
    <div
      style={{
        width: '34px',
        height: '34px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #4A4A4A 0%, #1A1A1A 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        color: 'white',
        fontSize: '13px',
        fontWeight: '600',
        border: '2px solid var(--color-border-light)',
      }}
    >
      S
    </div>
  );
}

/**
 * Asosiy Xabar Komponenti (Main Message Component)
 */
export function Message({
  message,
  isEditing,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  onRegenerate,
  isStreaming = false,
}) {
  const [hovered, setHovered] = useState(false);
  const isUser = message.role === MESSAGE_TYPES.USER || message.role === 'user';

  const handleCopy = useCallback(async (text) => {
    return await copyToClipboard(text);
  }, []);

  // Xabar bubble uslubi (Message bubble style)
  const bubbleStyle = isUser
    ? {
        background: 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)',
        color: 'var(--color-text-inverse)',
        borderRadius: 'var(--radius-user-msg)',
        padding: '12px 18px',
        maxWidth: '75%',
        boxShadow: hovered
          ? 'var(--shadow-gold-lg)'
          : 'var(--shadow-gold)',
        transform: hovered ? 'translateY(-1px)' : 'translateY(0)',
        transition: 'all var(--transition-fast)',
        position: 'relative',
        overflow: 'hidden',
      }
    : {
        background: 'var(--color-bg-card)',
        color: 'var(--color-text-primary)',
        borderRadius: 'var(--radius-ai-msg)',
        padding: '14px 18px',
        border: '1.5px solid var(--color-border-gold-light)',
        maxWidth: '100%',
        boxShadow: hovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        transform: hovered ? 'translateY(-1px)' : 'translateY(0)',
        transition: 'all var(--transition-fast)',
        position: 'relative',
      };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isUser ? 'row-reverse' : 'row',
        alignItems: 'flex-start',
        gap: '12px',
        padding: '4px 0',
        animation: 'slideInUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        maxWidth: isUser ? '100%' : 'var(--max-content-width)',
        width: '100%',
        alignSelf: isUser ? 'flex-end' : 'flex-start',
      }}
      className="gpu-accelerated"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Avatar */}
      <div
        style={{
          flexShrink: 0,
          opacity: hovered ? 1 : 0.85,
          transition: 'opacity var(--transition-fast)',
          marginTop: '2px',
        }}
      >
        {isUser ? <UserAvatar /> : <AIAvatar />}
      </div>

      {/* Xabar va harakatlar (Message content and actions) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: isUser ? 'flex-end' : 'flex-start',
          gap: '5px',
          flex: isUser ? '0 1 auto' : 1,
          maxWidth: isUser ? '75%' : '100%',
          minWidth: 0,
        }}
      >
        {/* Sarlavha qator (Header row) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexDirection: isUser ? 'row-reverse' : 'row',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: '600',
              color: isUser ? 'var(--color-text-gold-dark)' : 'var(--color-text-primary)',
            }}
          >
            {isUser ? 'Siz' : 'XORAZM AI'}
          </span>
          <span
            style={{
              fontSize: '11px',
              color: 'var(--color-text-muted)',
            }}
          >
            {formatMessageTime(message.timestamp)}
          </span>
          {message.edited && (
            <span
              style={{
                fontSize: '10px',
                color: 'var(--color-text-muted)',
                fontStyle: 'italic',
              }}
            >
              (tahrirlangan)
            </span>
          )}
        </div>

        {/* Xabar bubble */}
        {isEditing && isUser ? (
          <EditableContent
            message={message}
            onSave={onSaveEdit}
            onCancel={onCancelEdit}
          />
        ) : (
          <div style={bubbleStyle}>
            {/* Foydalanuvchi xabari uchun shimmer overlay */}
            {isUser && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)',
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Xabar matni (Message content) */}
            {isUser ? (
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: '1.65',
                  margin: 0,
                  fontWeight: '450',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {message.content}
              </p>
            ) : (
              <div
                style={{
                  fontSize: '14px',
                  lineHeight: '1.7',
                  wordBreak: 'break-word',
                }}
                dangerouslySetInnerHTML={{
                  __html: message.content
                    ? `<p style="margin:0">${parseMarkdown(message.content)}</p>`
                    : '',
                }}
              />
            )}

            {/* Streaming kursori (Streaming cursor) */}
            {isStreaming && !isUser && (
              <span
                style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '16px',
                  background: 'var(--color-gold-primary)',
                  marginLeft: '2px',
                  borderRadius: '1px',
                  animation: 'blink 0.8s ease-in-out infinite',
                  verticalAlign: 'text-bottom',
                }}
              />
            )}
          </div>
        )}

        {/* Xabar harakatlari (Message actions - hover da ko'rinadi) */}
        {!isEditing && hovered && !isStreaming && (
          <div className="hide-on-mobile">
            <MessageActions
              message={message}
              isUser={isUser}
              onEdit={onEdit}
              onDelete={onDelete}
              onRegenerate={onRegenerate}
              onCopy={handleCopy}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Message;
