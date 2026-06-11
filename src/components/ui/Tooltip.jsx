/**
 * XORAZM AI — Tooltip Komponenti
 * Hover qilganda ma'lumot ko'rsatadi
 */

import { useState, useRef, useCallback } from 'react';

/**
 * Tooltip komponenti
 * @param {Object} props
 * @param {string} props.content - Tooltip matni
 * @param {'top'|'bottom'|'left'|'right'} props.position - Pozitsiya
 * @param {number} props.delay - Ko'rsatish kechikishi (ms)
 * @param {React.ReactNode} props.children - Ichki element
 */
export function Tooltip({
  content,
  position = 'top',
  delay = 400,
  children,
  disabled = false,
}) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  const show = useCallback(() => {
    if (disabled || !content) return;
    timerRef.current = setTimeout(() => setVisible(true), delay);
  }, [disabled, content, delay]);

  const hide = useCallback(() => {
    clearTimeout(timerRef.current);
    setVisible(false);
  }, []);

  // Pozitsiya uslublari (Position styles)
  const positionStyles = {
    top: {
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)',
    },
    bottom: {
      top: 'calc(100% + 8px)',
      left: '50%',
      transform: 'translateX(-50%)',
    },
    left: {
      right: 'calc(100% + 8px)',
      top: '50%',
      transform: 'translateY(-50%)',
    },
    right: {
      left: 'calc(100% + 8px)',
      top: '50%',
      transform: 'translateY(-50%)',
    },
  };

  if (!content) return children;

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}

      {visible && (
        <span
          role="tooltip"
          style={{
            position: 'absolute',
            ...positionStyles[position],
            background: 'var(--color-text-primary)',
            color: 'var(--color-text-inverse)',
            fontSize: '12px',
            fontWeight: '500',
            fontFamily: 'var(--font-sans)',
            lineHeight: '1.4',
            padding: '5px 10px',
            borderRadius: 'var(--radius-sm)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 'var(--z-dropdown)',
            animation: 'fadeIn 0.12s ease forwards',
            boxShadow: 'var(--shadow-md)',
            maxWidth: '220px',
            textAlign: 'center',
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
}

export default Tooltip;
