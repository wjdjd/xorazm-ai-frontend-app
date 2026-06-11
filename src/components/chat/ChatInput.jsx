/**
 * XORAZM AI — Chat Kirish Komponenti (Chat Input Component)
 * Matematik panel, fayl yuklash va textarea bilan to'liq kirish maydoni
 */

import { useState, useRef, useCallback, useEffect } from 'react';
import { Icon } from '../ui/Icon.jsx';
import { Tooltip } from '../ui/Tooltip.jsx';
import { useAutoResize } from '../../hooks/useAutoResize.js';
import { useClickOutside } from '../../hooks/useClickOutside.js';
import { MATH_SYMBOLS, ACCEPTED_FILE_TYPES } from '../../utils/constants.js';
import { fileToBase64 } from '../../utils/helpers.js';

/**
 * Matematik belgilar paneli (Math Symbols Panel)
 */
function MathPanel({ onInsert, visible }) {
  if (!visible) return null;

  return (
    <div
      style={{
        padding: '10px 14px',
        borderBottom: '1px solid var(--color-border-light)',
        background: 'rgba(255, 253, 247, 0.8)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '5px',
        alignItems: 'center',
        animation: 'slideInUp 0.2s ease forwards',
      }}
    >
      {/* Belgilar sarlavhasi */}
      <span
        style={{
          fontSize: '10px',
          fontWeight: '600',
          color: 'var(--color-text-muted)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginRight: '4px',
          flexShrink: 0,
        }}
      >
        Formulalar
      </span>

      {/* Matematik belgilar tugmalari */}
      {MATH_SYMBOLS.map((item) => (
        <Tooltip key={item.symbol} content={item.label} position="top" delay={300}>
          <button
            onClick={() => onInsert(item.symbol)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--color-bg-gold-tint)',
              border: '1px solid var(--color-border-gold-light)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-serif)',
              fontSize: '16px',
              color: 'var(--color-text-gold-dark)',
              fontWeight: '500',
              transition: 'all var(--transition-fast)',
              lineHeight: 1,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-bg-gold-tint-hover)';
              e.currentTarget.style.borderColor = 'var(--color-border-gold)';
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
              e.currentTarget.style.color = 'var(--color-gold-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
              e.currentTarget.style.borderColor = 'var(--color-border-gold-light)';
              e.currentTarget.style.transform = '';
              e.currentTarget.style.boxShadow = '';
              e.currentTarget.style.color = 'var(--color-text-gold-dark)';
            }}
            aria-label={item.label}
            title={item.label}
          >
            {item.symbol}
          </button>
        </Tooltip>
      ))}
    </div>
  );
}

/**
 * Fayl preview elementi (File Preview Item)
 */
function FilePreview({ file, onRemove }) {
  const isImage = file.type?.startsWith('image/');

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 8px',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--color-bg-gold-tint)',
        border: '1px solid var(--color-border-gold-light)',
        maxWidth: '140px',
        position: 'relative',
      }}
    >
      {isImage && file.preview ? (
        <img
          src={file.preview}
          alt=""
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '4px',
            objectFit: 'cover',
            flexShrink: 0,
          }}
        />
      ) : (
        <Icon name="file" size={14} color="var(--color-text-gold-dark)" />
      )}

      <span
        style={{
          fontSize: '11px',
          color: 'var(--color-text-secondary)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          flex: 1,
        }}
      >
        {file.name}
      </span>

      <button
        onClick={() => onRemove(file.id)}
        style={{
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: 'var(--color-text-muted)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          color: 'white',
          padding: 0,
        }}
        aria-label="Faylni o'chirish"
      >
        <Icon name="close" size={9} color="white" />
      </button>
    </div>
  );
}

/**
 * Harakatlar menyusi (Actions dropdown menu)
 */
function ActionsMenu({ onFileUpload, onClose, menuRef }) {
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileUpload(files);
      onClose();
    }
    e.target.value = '';
  };

  return (
    <div
      ref={menuRef}
      style={{
        position: 'absolute',
        bottom: 'calc(100% + 8px)',
        left: 0,
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border-light)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 'var(--z-dropdown)',
        minWidth: '200px',
        overflow: 'hidden',
        animation: 'scaleIn 0.15s ease forwards',
      }}
    >
      {/* Sarlavha */}
      <div
        style={{
          padding: '10px 16px 8px',
          borderBottom: '1px solid var(--color-border-light)',
          fontSize: '10px',
          fontWeight: '700',
          color: 'var(--color-text-muted)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        Fayl yuklash
      </div>

      {/* Rasm yuklash */}
      <input
        ref={imageInputRef}
        type="file"
        accept={ACCEPTED_FILE_TYPES.image.join(',')}
        multiple
        onChange={(e) => handleFileChange(e, 'image')}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
      <button
        onClick={() => imageInputRef.current?.click()}
        style={menuButtonStyle}
        onMouseEnter={menuButtonHover}
        onMouseLeave={menuButtonLeave}
      >
        <Icon name="fileImage" size={15} color="var(--color-text-muted)" />
        <div>
          <div style={{ fontWeight: '500', fontSize: '13px', color: 'var(--color-text-primary)' }}>
            Rasm yuklash
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '1px' }}>
            JPG, PNG, GIF, WebP
          </div>
        </div>
      </button>

      {/* Fayl yuklash */}
      <input
        ref={fileInputRef}
        type="file"
        accept={[...ACCEPTED_FILE_TYPES.document, ...ACCEPTED_FILE_TYPES.code].join(',')}
        multiple
        onChange={(e) => handleFileChange(e, 'file')}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        style={menuButtonStyle}
        onMouseEnter={menuButtonHover}
        onMouseLeave={menuButtonLeave}
      >
        <Icon name="file" size={15} color="var(--color-text-muted)" />
        <div>
          <div style={{ fontWeight: '500', fontSize: '13px', color: 'var(--color-text-primary)' }}>
            Hujjat yuklash
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '1px' }}>
            PDF, TXT, Markdown
          </div>
        </div>
      </button>

      {/* Divider */}
      <div style={{ height: '1px', background: 'var(--color-border-light)', margin: '4px 0' }} />

      {/* Kod fayli */}
      <button
        onClick={() => fileInputRef.current?.click()}
        style={menuButtonStyle}
        onMouseEnter={menuButtonHover}
        onMouseLeave={menuButtonLeave}
      >
        <Icon name="fileCode" size={15} color="var(--color-text-muted)" />
        <div>
          <div style={{ fontWeight: '500', fontSize: '13px', color: 'var(--color-text-primary)' }}>
            Kod fayli
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '1px' }}>
            JS, Python, HTML, CSS
          </div>
        </div>
      </button>
    </div>
  );
}

// Menyu tugma uslublari (Menu button styles)
const menuButtonStyle = {
  width: '100%',
  padding: '10px 16px',
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  fontSize: '13px',
  fontFamily: 'var(--font-sans)',
  cursor: 'pointer',
  background: 'transparent',
  border: 'none',
  textAlign: 'left',
  transition: 'background var(--transition-fast)',
};

const menuButtonHover = (e) => {
  e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
};

const menuButtonLeave = (e) => {
  e.currentTarget.style.background = 'transparent';
};

/**
 * Asosiy ChatInput komponenti
 */
export function ChatInput({
  onSend,
  isDisabled = false,
  isThinking = false,
  isStreaming = false,
  placeholder = 'XORAZM AI ga savol bering...',
}) {
  const [value, setValue] = useState('');
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [mathVisible, setMathVisible] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const textareaRef = useRef(null);
  const actionsMenuRef = useRef(null);
  const containerRef = useRef(null);

  // Textarea avtomatik o'lchami
  const { ref: autoResizeRef, resize } = useAutoResize(value, 200, 44);

  // Tashqarida bosish — harakatlar menyusini yopish
  const clickOutsideRef = useClickOutside(() => setActionsOpen(false), actionsOpen);

  // Textarea va autoResize ref larini birlashtirish
  useEffect(() => {
    if (textareaRef.current) {
      autoResizeRef.current = textareaRef.current;
    }
  }, [autoResizeRef]);

  // Textarea o'lchamini yangilash
  useEffect(() => {
    resize();
    setCharCount(value.length);
  }, [value, resize]);

  // Matematik belgini qo'shish (Insert math symbol)
  const handleInsertMath = useCallback((symbol) => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const newValue = value.slice(0, start) + symbol + value.slice(end);

    setValue(newValue);

    // Kursor pozitsiyasini o'rnatish
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + symbol.length, start + symbol.length);
    });
  }, [value]);

  // Fayl yuklash (File upload handler)
  const handleFileUpload = useCallback(async (files) => {
    const newFiles = await Promise.all(
      files.map(async (file) => {
        const id = `file-${Date.now()}-${Math.random().toString(36).slice(2)}`;
        let preview = null;

        if (file.type?.startsWith('image/')) {
          try {
            preview = await fileToBase64(file);
          } catch {}
        }

        return {
          id,
          name: file.name,
          type: file.type,
          size: file.size,
          preview,
          file,
        };
      })
    );

    setAttachedFiles(prev => [...prev, ...newFiles]);
  }, []);

  // Faylni o'chirish (Remove attached file)
  const handleRemoveFile = useCallback((fileId) => {
    setAttachedFiles(prev => prev.filter(f => f.id !== fileId));
  }, []);

  // Xabar yuborish (Send message)
  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || isDisabled) return;

    onSend(trimmed, attachedFiles);
    setValue('');
    setAttachedFiles([]);
    setMathVisible(false);

    // Fokusni qaytarish
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  }, [value, attachedFiles, isDisabled, onSend]);

  // Klaviatura boshqaruvi (Keyboard handler)
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }

    // Ctrl/Cmd + K — matematik panelni ko'rsatish
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      setMathVisible(prev => !prev);
    }
  }, [handleSend]);

  // Pastga tashlab yuborish (Drag and drop)
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--color-border-gold)';
    e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.currentTarget.style.borderColor = focused
      ? 'var(--color-border-gold)'
      : 'var(--color-border-light)';
    e.currentTarget.style.background = '';
  }, [focused]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.currentTarget.style.borderColor = focused
      ? 'var(--color-border-gold)'
      : 'var(--color-border-light)';
    e.currentTarget.style.background = '';

    const files = Array.from(e.dataTransfer?.files || []);
    if (files.length > 0) handleFileUpload(files);
  }, [focused, handleFileUpload]);

  const canSend = value.trim().length > 0 && !isDisabled;
  const isBusy = isThinking || isStreaming;

  return (
    <div
      style={{
        padding: '12px 16px 16px',
        background: 'var(--color-bg-ivory)',
        borderTop: '1px solid var(--color-border-light)',
        flexShrink: 0,
      }}
    >
      {/* Asosiy kirish konteyner (Main input container) */}
      <div
        ref={containerRef}
        style={{
          maxWidth: 'var(--max-content-width)',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* Kirish maydoni (Input area) */}
        <div
          style={{
            borderRadius: 'var(--radius-lg)',
            border: `1.5px solid ${focused ? 'var(--color-border-gold)' : 'var(--color-border-light)'}`,
            background: 'var(--color-bg-card)',
            boxShadow: focused
              ? '0 0 0 3px rgba(212, 160, 23, 0.10), var(--shadow-md)'
              : 'var(--shadow-sm)',
            transition: 'all var(--transition-base)',
            overflow: 'hidden',
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {/* Matematik panel */}
          <MathPanel visible={mathVisible} onInsert={handleInsertMath} />

          {/* Ulangan fayllar (Attached files) */}
          {attachedFiles.length > 0 && (
            <div
              style={{
                padding: '8px 12px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '6px',
                borderBottom: '1px solid var(--color-border-light)',
              }}
            >
              {attachedFiles.map(file => (
                <FilePreview
                  key={file.id}
                  file={file}
                  onRemove={handleRemoveFile}
                />
              ))}
            </div>
          )}

          {/* Textarea maydoni */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '10px',
              padding: '10px 12px 10px 14px',
            }}
          >
            {/* Harakatlar tugmasi (Actions button) */}
            <div
              style={{ position: 'relative', flexShrink: 0 }}
              ref={clickOutsideRef}
            >
              <Tooltip content="Fayl qo'shish" position="top" delay={300}>
                <button
                  onClick={() => setActionsOpen(prev => !prev)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-sm)',
                    background: actionsOpen ? 'var(--color-bg-gold-tint-hover)' : 'transparent',
                    border: `1px solid ${actionsOpen ? 'var(--color-border-gold-light)' : 'transparent'}`,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: actionsOpen ? 'var(--color-gold-primary)' : 'var(--color-text-muted)',
                    transition: 'all var(--transition-fast)',
                    flexShrink: 0,
                    marginBottom: '4px',
                  }}
                  onMouseEnter={(e) => {
                    if (!actionsOpen) {
                      e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
                      e.currentTarget.style.color = 'var(--color-text-primary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!actionsOpen) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--color-text-muted)';
                    }
                  }}
                  aria-label="Fayl qo'shish"
                  aria-expanded={actionsOpen}
                >
                  <Icon name="attach" size={17} />
                </button>
              </Tooltip>

              {actionsOpen && (
                <ActionsMenu
                  onFileUpload={handleFileUpload}
                  onClose={() => setActionsOpen(false)}
                  menuRef={actionsMenuRef}
                />
              )}
            </div>

            {/* Tekstarea */}
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={isBusy ? 'XORAZM AI fikrlayapti...' : placeholder}
              disabled={isBusy}
              style={{
                flex: 1,
                border: 'none',
                background: 'transparent',
                fontSize: '14px',
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-sans)',
                lineHeight: '1.65',
                resize: 'none',
                outline: 'none',
                overflowY: 'auto',
                minHeight: '44px',
                maxHeight: '200px',
                padding: '11px 0',
                cursor: isBusy ? 'not-allowed' : 'text',
                opacity: isBusy ? 0.6 : 1,
                transition: 'opacity var(--transition-fast)',
                verticalAlign: 'middle',
              }}
              rows={1}
              aria-label="Xabar kiriting"
              aria-multiline="true"
            />

            {/* O'ng tomondagi tugmalar (Right buttons) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                flexShrink: 0,
                marginBottom: '4px',
              }}
            >
              {/* Matematik panel toggle */}
              <Tooltip content={mathVisible ? 'Formulalar panelini yopish' : 'Formulalar (Ctrl+K)'} position="top" delay={300}>
                <button
                  onClick={() => setMathVisible(prev => !prev)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-sm)',
                    background: mathVisible ? 'var(--color-bg-gold-tint-active)' : 'transparent',
                    border: `1px solid ${mathVisible ? 'var(--color-border-gold)' : 'transparent'}`,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: mathVisible ? 'var(--color-gold-primary)' : 'var(--color-text-muted)',
                    transition: 'all var(--transition-fast)',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '16px',
                    fontWeight: '700',
                  }}
                  onMouseEnter={(e) => {
                    if (!mathVisible) {
                      e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
                      e.currentTarget.style.color = 'var(--color-text-primary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!mathVisible) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--color-text-muted)';
                    }
                  }}
                  aria-label="Matematik panel"
                  aria-pressed={mathVisible}
                >
                  ∑
                </button>
              </Tooltip>

              {/* Yuborish tugmasi (Send button) */}
              <Tooltip
                content={canSend ? 'Yuborish (Enter)' : 'Xabar kiriting'}
                position="top"
                delay={300}
              >
                <button
                  onClick={handleSend}
                  disabled={!canSend}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    background: canSend
                      ? 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)'
                      : 'var(--color-border-light)',
                    border: 'none',
                    cursor: canSend ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: canSend ? 'white' : 'var(--color-text-muted)',
                    transition: 'all var(--transition-fast)',
                    boxShadow: canSend ? 'var(--shadow-gold)' : 'none',
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    if (canSend) {
                      e.currentTarget.style.transform = 'translateY(-1px) scale(1.05)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-gold-hover)';
                      e.currentTarget.style.background = 'linear-gradient(135deg, var(--color-gold-light) 0%, var(--color-gold-primary) 100%)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (canSend) {
                      e.currentTarget.style.transform = '';
                      e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
                      e.currentTarget.style.background = 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)';
                    }
                  }}
                  aria-label="Xabar yuborish"
                >
                  <Icon name="send" size={17} color={canSend ? 'white' : 'var(--color-text-muted)'} />
                </button>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Pastki ma'lumot qatori (Bottom info row) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 2px 0',
          }}
        >
          {/* Chap tomondagi ma'lumot */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <kbd
                style={{
                  fontSize: '10px',
                  padding: '1px 5px',
                  borderRadius: '4px',
                  background: 'var(--color-border-light)',
                  border: '1px solid var(--color-border-medium)',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-text-muted)',
                }}
              >
                Enter
              </kbd>
              yuborish ·
              <kbd
                style={{
                  fontSize: '10px',
                  padding: '1px 5px',
                  borderRadius: '4px',
                  background: 'var(--color-border-light)',
                  border: '1px solid var(--color-border-medium)',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-text-muted)',
                }}
              >
                Shift+Enter
              </kbd>
              yangi qator
            </span>
          </div>

          {/* O'ng tomondagi belgilar soni */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {charCount > 0 && (
              <span
                style={{
                  fontSize: '11px',
                  color: charCount > 3000 ? 'var(--color-warning)' : 'var(--color-text-muted)',
                  transition: 'color var(--transition-fast)',
                }}
              >
                {charCount.toLocaleString()} belgi
              </span>
            )}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <div
                style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: 'var(--color-success)',
                }}
              />
              <span
                style={{
                  fontSize: '10px',
                  color: 'var(--color-text-muted)',
                  letterSpacing: '0.04em',
                }}
              >
                XORAZM AI
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatInput;
