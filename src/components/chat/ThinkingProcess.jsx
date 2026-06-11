/**
 * XORAZM AI — Fikrlash Jarayoni Komponenti (Thinking Process Component)
 * AI fikrlash qadamlarini animatsiya bilan ko'rsatadi
 */

import { useState, useEffect, useRef } from 'react';
import { THINKING_STEPS } from '../../utils/constants.js';

// Suzuvchi matematik belgilar (Floating math symbols)
const MATH_FLOATERS = ['∫', 'Σ', '√', 'π', '∞', 'α', 'Δ', 'λ', '∂', '≈'];

/**
 * Suzuvchi matematik belgi (Floating math symbol)
 */
function MathFloater({ symbol, delay, x, duration }) {
  return (
    <span
      style={{
        position: 'absolute',
        bottom: 0,
        left: `${x}%`,
        fontFamily: 'var(--font-serif)',
        fontSize: '14px',
        color: 'var(--color-gold-primary)',
        opacity: 0,
        animation: `mathFloat ${duration}s ease-out ${delay}s infinite`,
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {symbol}
    </span>
  );
}

/**
 * Yozish nuqtalari (Typing dots)
 */
function TypingDots() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '2px 0',
      }}
    >
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="typing-dot"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  );
}

/**
 * Fikrlash qadami (Thinking Step)
 */
function ThinkingStep({ text, index, isLast, isActive }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        opacity: isActive ? 1 : 0,
        animation: isActive
          ? `stepReveal 0.35s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s both`
          : 'none',
      }}
    >
      {/* Qadam indikatori (Step indicator) */}
      <div
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: isLast
            ? 'linear-gradient(135deg, var(--color-gold-primary), #B8860B)'
            : 'var(--color-border-light)',
          border: isLast
            ? 'none'
            : '1px solid var(--color-border-medium)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          marginTop: '1px',
          transition: 'all var(--transition-base)',
          boxShadow: isLast ? 'var(--shadow-gold)' : 'none',
        }}
      >
        {isLast ? (
          <div
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'white',
              animation: 'pulse 1s ease-in-out infinite',
            }}
          />
        ) : (
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-text-muted)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>

      {/* Qadam matni (Step text) */}
      <div style={{ flex: 1, paddingTop: '2px' }}>
        <span
          style={{
            fontSize: '13px',
            color: isLast ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
            fontWeight: isLast ? '500' : '400',
            lineHeight: '1.4',
          }}
        >
          {text}
        </span>
        {/* Oxirgi qadamda yozish ko'rsatkichi */}
        {isLast && (
          <div style={{ marginTop: '4px' }}>
            <TypingDots />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Asosiy Fikrlash Jarayoni Komponenti
 */
export function ThinkingProcess({ steps = [], isVisible = true }) {
  const [floaters] = useState(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      symbol: MATH_FLOATERS[Math.floor(Math.random() * MATH_FLOATERS.length)],
      delay: i * 0.8,
      x: 10 + i * 18,
      duration: 2.5 + Math.random() * 1.5,
    }))
  );

  if (!isVisible) return null;

  return (
    <div
      style={{
        animation: 'slideInUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      }}
      className="gpu-accelerated"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
          padding: '6px 0',
          maxWidth: 'var(--max-content-width)',
        }}
      >
        {/* Miya ikonkasi avatar (Brain icon avatar) */}
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: 'var(--shadow-gold)',
            position: 'relative',
            overflow: 'visible',
          }}
        >
          {/* Gradient overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%)',
            }}
          />

          {/* Miya belgisi */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.95)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
            <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
          </svg>

          {/* Pulsing ring */}
          <div
            style={{
              position: 'absolute',
              inset: '-4px',
              borderRadius: 'calc(var(--radius-md) + 4px)',
              border: '1.5px solid var(--color-gold-primary)',
              opacity: 0.4,
              animation: 'pulse 1.5s ease-in-out infinite',
            }}
          />
        </div>

        {/* Fikrlash tarkibi (Thinking content) */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Sarlavha (Title) */}
          <div
            style={{
              fontSize: '10px',
              fontWeight: '700',
              color: 'var(--color-text-gold)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
            }}
          >
            <span>XORAZM Fikrlayapti</span>
            <div
              style={{
                display: 'flex',
                gap: '3px',
                alignItems: 'center',
              }}
            >
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  style={{
                    width: '3px',
                    height: '3px',
                    borderRadius: '50%',
                    background: 'var(--color-gold-primary)',
                    animation: `typingDot 1s ease-in-out ${i * 0.15}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Konteyner (Steps container) */}
          <div
            style={{
              background: 'var(--color-bg-card)',
              border: '1.5px solid var(--color-border-gold-light)',
              borderRadius: 'var(--radius-md)',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Dekorativ gradient yuqori chiziq */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, var(--color-gold-primary), var(--color-gold-premium), var(--color-gold-primary))',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2s infinite',
              }}
            />

            {/* Suzuvchi matematik belgilar (Floating math symbols) */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '100%',
                overflow: 'hidden',
                pointerEvents: 'none',
              }}
            >
              {floaters.map(f => (
                <MathFloater
                  key={f.id}
                  symbol={f.symbol}
                  delay={f.delay}
                  x={f.x}
                  duration={f.duration}
                />
              ))}
            </div>

            {/* Qadamlar (Steps) */}
            {steps.length === 0 ? (
              // Boshlang'ich holat (Initial state)
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: '2px solid var(--color-gold-primary)',
                    borderTopColor: 'transparent',
                    animation: 'spin 0.8s linear infinite',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: '13px',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  Savolingiz tahlil qilinmoqda...
                </span>
              </div>
            ) : (
              steps.map((step, index) => (
                <ThinkingStep
                  key={index}
                  text={step}
                  index={index}
                  isLast={index === steps.length - 1}
                  isActive={true}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ThinkingProcess;
