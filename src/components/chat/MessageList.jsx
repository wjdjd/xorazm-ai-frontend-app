/**
 * XORAZM AI — Xabarlar Ro'yxati Komponenti (Message List Component)
 * Barcha xabarlarni tartibli ko'rsatadi
 */

import { useEffect, useRef } from 'react';
import { Message } from './Message.jsx';
import { ThinkingProcess } from './ThinkingProcess.jsx';
import { Icon } from '../ui/Icon.jsx';
import { WELCOME_SUGGESTIONS } from '../../utils/constants.js';

/**
 * Boshlang'ich ekran (Welcome Screen)
 */
function WelcomeScreen({ onSuggestionClick }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: '40px 24px',
        gap: '32px',
        animation: 'fadeIn 0.5s ease forwards',
      }}
    >
      {/* Asosiy logo sektsiyasi (Main logo section) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          textAlign: 'center',
        }}
      >
        {/* Oltin emblem (Gold emblem) */}
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-gold-lg)',
            position: 'relative',
            animation: 'float 3s ease-in-out infinite',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '36px',
              fontWeight: '700',
              color: 'white',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            X
          </span>
        </div>

        {/* Sarlavha (Title) */}
        <div>
          <h1
            style={{
              fontSize: '28px',
              fontWeight: '800',
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.03em',
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            XORAZM AI
          </h1>
          <p
            style={{
              fontSize: '13px',
              color: 'var(--color-text-muted)',
              marginTop: '6px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: '500',
            }}
          >
            Milliy Sun'iy Intellekt Platformasi
          </p>
        </div>

        {/* Qisqa tavsif (Short description) */}
        <p
          style={{
            fontSize: '15px',
            color: 'var(--color-text-secondary)',
            maxWidth: '440px',
            lineHeight: '1.65',
            margin: 0,
          }}
        >
          Al-Xorazmiy merosiga asoslangan zamonaviy AI platforma.
          Matematika, fan, madaniyat va texnologiya haqida so'rang.
        </p>

        {/* Matematik belgilar dekoratsiyasi */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            opacity: 0.4,
          }}
        >
          {['∫', 'Σ', '√', 'π', '∞', 'Δ'].map((sym, i) => (
            <span
              key={i}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '18px',
                color: 'var(--color-gold-primary)',
                animation: `float ${2.5 + i * 0.3}s ease-in-out ${i * 0.2}s infinite`,
              }}
            >
              {sym}
            </span>
          ))}
        </div>
      </div>

      {/* Tavsiya kartalar (Suggestion cards) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
          width: '100%',
          maxWidth: '720px',
        }}
      >
        {WELCOME_SUGGESTIONS.map((sug, index) => (
          <button
            key={sug.id}
            onClick={() => onSuggestionClick(sug.prompt)}
            style={{
              padding: '16px 18px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-bg-card)',
              border: '1.5px solid var(--color-border-light)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all var(--transition-base)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              animation: `slideInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s both`,
              fontFamily: 'var(--font-sans)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-border-gold-light)';
              e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-border-light)';
              e.currentTarget.style.background = 'var(--color-bg-card)';
              e.currentTarget.style.transform = '';
              e.currentTarget.style.boxShadow = '';
            }}
            aria-label={sug.title}
          >
            {/* Emoji ikonka */}
            <div
              style={{
                fontSize: '22px',
                lineHeight: 1,
              }}
            >
              {sug.icon}
            </div>

            {/* Nom va tavsif */}
            <div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: 'var(--color-text-primary)',
                  marginBottom: '3px',
                }}
              >
                {sug.title}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: 'var(--color-text-muted)',
                  lineHeight: '1.4',
                }}
              >
                {sug.description}
              </div>
            </div>

            {/* O'q (Arrow) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '4px',
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  color: 'var(--color-text-gold)',
                  fontWeight: '500',
                }}
              >
                So'rash
              </span>
              <Icon name="arrowRight" size={12} color="var(--color-text-gold)" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Bo'sh xabarlar holati (Empty conversation state)
 */
function EmptyConversation({ onSuggestionClick }) {
  return <WelcomeScreen onSuggestionClick={onSuggestionClick} />;
}

/**
 * Asosiy Xabarlar Ro'yxati (Main Message List)
 */
export function MessageList({
  messages,
  isThinking,
  thinkingSteps,
  streamingMessageId,
  editingMessageId,
  onEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
  onRegenerate,
  onSuggestionClick,
}) {
  const bottomRef = useRef(null);
  const containerRef = useRef(null);

  // Avtomatik pastga o'tish (Auto scroll to bottom)
  useEffect(() => {
    const el = bottomRef.current;
    if (!el) return;

    // Smooth scroll faqat yangi xabar kelganda
    el.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isThinking]);

  // Streaming paytida ham pastga o'tish
  useEffect(() => {
    if (streamingMessageId) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [streamingMessageId]);

  const hasMessages = messages && messages.length > 0;

  return (
    <div
      ref={containerRef}
      style={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
      role="log"
      aria-label="Suhbat xabarlari"
      aria-live="polite"
    >
      {!hasMessages && !isThinking ? (
        // Xush kelibsiz ekran (Welcome screen)
        <EmptyConversation onSuggestionClick={onSuggestionClick} />
      ) : (
        // Xabarlar ro'yxati (Messages list)
        <div
          style={{
            padding: '24px 24px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: 'calc(var(--max-content-width) + 48px)',
            margin: '0 auto',
            width: '100%',
          }}
        >
          {/* Xabarlar (Messages) */}
          {messages.map((message) => (
            <Message
              key={message.id}
              message={message}
              isEditing={editingMessageId === message.id}
              onEdit={onEdit}
              onSaveEdit={onSaveEdit}
              onCancelEdit={onCancelEdit}
              onDelete={onDelete}
              onRegenerate={onRegenerate}
              isStreaming={streamingMessageId === message.id}
            />
          ))}

          {/* Fikrlash jarayoni (Thinking process) */}
          {isThinking && (
            <ThinkingProcess
              steps={thinkingSteps}
              isVisible={isThinking}
            />
          )}

          {/* Pastki anchor (Bottom anchor for scroll) */}
          <div ref={bottomRef} style={{ height: '4px' }} />
        </div>
      )}
    </div>
  );
}

export default MessageList;
