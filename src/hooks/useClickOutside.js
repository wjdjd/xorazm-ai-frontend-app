/**
 * XORAZM AI — Tashqarida Bosish Hooki
 * Elementdan tashqarida bosilganda amal bajaradi
 */

import { useEffect, useRef } from 'react';

/**
 * useClickOutside — element tashqarisidagi bosishlarni kuzatadi
 * @param {Function} handler - Tashqarida bosilganda chaqiriladigan funksiya
 * @param {boolean} enabled - Hook faolmi
 * @returns {React.RefObject} ref
 */
export function useClickOutside(handler, enabled = true) {
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        handler(event);
      }
    };

    // Kechikish bilan qo'shish (To avoid immediate trigger)
    const timeout = setTimeout(() => {
      document.addEventListener('mousedown', handleClick, { passive: true });
      document.addEventListener('touchstart', handleClick, { passive: true });
    }, 0);

    return () => {
      clearTimeout(timeout);
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('touchstart', handleClick);
    };
  }, [handler, enabled]);

  return ref;
}

/**
 * useEscapeKey — Escape tugmasi bosilganda amal bajaradi
 * @param {Function} handler
 * @param {boolean} enabled
 */
export function useEscapeKey(handler, enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        handler(event);
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [handler, enabled]);
}

export default useClickOutside;
