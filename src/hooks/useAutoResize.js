/**
 * XORAZM AI — Avtomatik O'lcham O'zgartirish Hooki
 * Textarea uchun avtomatik balandlik hisoblash
 */

import { useEffect, useRef, useCallback } from 'react';

/**
 * useAutoResize — textarea balandligini kontent hajmiga qarab moslashtiradi
 * @param {string} value - Textarea qiymati
 * @param {number} maxHeight - Maksimal balandlik (px)
 * @param {number} minHeight - Minimal balandlik (px)
 * @returns {Object} { ref, resize }
 */
export function useAutoResize(value, maxHeight = 200, minHeight = 44) {
  const ref = useRef(null);

  // O'lchamni hisoblash va qo'llash (Calculate and apply height)
  const resize = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    // Avval balandlikni minimal qiymatga qaytarish
    el.style.height = `${minHeight}px`;

    // Kontent balandligini hisoblash
    const scrollHeight = el.scrollHeight;
    const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);

    el.style.height = `${newHeight}px`;

    // Scroll kerakligini aniqlash
    el.style.overflowY = scrollHeight > maxHeight ? 'auto' : 'hidden';
  }, [maxHeight, minHeight]);

  // Qiymat o'zgarganda o'lchamni yangilash
  useEffect(() => {
    resize();
  }, [value, resize]);

  // Komponent yuklanganda ham bir marta ishlash
  useEffect(() => {
    resize();
    // Shrift va layout yuklangandan keyin yana bir marta
    const timeout = setTimeout(resize, 50);
    return () => clearTimeout(timeout);
  }, [resize]);

  return { ref, resize };
}

export default useAutoResize;
