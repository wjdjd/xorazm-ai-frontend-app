/**
 * XORAZM AI — Yordamchi funksiyalar (Helper Functions)
 * Umumiy foydalanish uchun utilitylar
 */

import { ANIMATION, STORAGE_KEYS } from './constants.js';

/**
 * Vaqtni o'zbek tilida formatlash (Format timestamp in Uzbek)
 * @param {string|Date} timestamp
 * @returns {string}
 */
export function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMs / 3600000);
  const diffDay = Math.floor(diffMs / 86400000);

  if (diffMin < 1) return 'Hozir';
  if (diffMin < 60) return `${diffMin} daqiqa oldin`;
  if (diffHour < 24) return `${diffHour} soat oldin`;
  if (diffDay === 1) return 'Kecha';
  if (diffDay < 7) return `${diffDay} kun oldin`;

  return date.toLocaleDateString('uz-UZ', {
    day: 'numeric',
    month: 'short',
    year: diffDay > 365 ? 'numeric' : undefined,
  });
}

/**
 * Xabar vaqtini soat:daqiqa formatida ko'rsatish
 * @param {string|Date} timestamp
 * @returns {string}
 */
export function formatMessageTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString('uz-UZ', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

/**
 * Noyob ID yaratish (Generate unique ID)
 * @param {string} prefix
 * @returns {string}
 */
export function generateId(prefix = 'id') {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 7);
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Matnni clipboard ga nusxalash (Copy text to clipboard)
 * @param {string} text
 * @returns {Promise<boolean>}
 */
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback eski brauzerlar uchun
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch {
    return false;
  }
}

/**
 * Matnni qisqartirish (Truncate text)
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncateText(text, maxLength = 60) {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '…';
}

/**
 * Markdown ni HTMLga o'girish (Simple Markdown to HTML)
 * @param {string} text
 * @returns {string}
 */
export function parseMarkdown(text) {
  if (!text) return '';

  return text
    // Kod bloki (Code blocks)
    .replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) => {
      return `<pre class="code-block"><code class="language-${lang || 'text'}">${escapeHtml(code.trim())}</code></pre>`;
    })
    // Inline kod (Inline code)
    .replace(/`([^`]+)`/g, '<code style="font-family: var(--font-mono); font-size: 13px; background: rgba(212,160,23,0.1); padding: 2px 6px; border-radius: 4px; color: var(--color-text-gold-dark)">$1</code>')
    // Qalin matn (Bold)
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="font-weight: 600; color: var(--color-text-primary)">$1</strong>')
    // Kursiv (Italic)
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    // Sarlavha 3 (H3)
    .replace(/^### (.+)$/gm, '<h3 style="font-size: 15px; font-weight: 600; margin: 12px 0 6px; color: var(--color-text-primary)">$1</h3>')
    // Sarlavha 2 (H2)
    .replace(/^## (.+)$/gm, '<h2 style="font-size: 16px; font-weight: 700; margin: 14px 0 8px; color: var(--color-text-primary)">$1</h2>')
    // Sarlavha 1 (H1)
    .replace(/^# (.+)$/gm, '<h1 style="font-size: 18px; font-weight: 700; margin: 16px 0 8px; color: var(--color-text-primary)">$1</h1>')
    // Tartibsiz ro'yxat (Unordered list)
    .replace(/^[•\-\*] (.+)$/gm, '<li style="margin: 3px 0; padding-left: 4px">$1</li>')
    // Tartibli ro'yxat (Ordered list)
    .replace(/^\d+\. (.+)$/gm, '<li style="margin: 3px 0; padding-left: 4px">$1</li>')
    // Gorizontal chiziq (Horizontal rule)
    .replace(/^---$/gm, '<hr style="border: none; border-top: 1px solid var(--color-border-light); margin: 12px 0">')
    // Yangi qator (Line breaks)
    .replace(/\n\n/g, '</p><p style="margin: 8px 0">')
    .replace(/\n/g, '<br>');
}

/**
 * HTML belgilarini xavfsiz ko'rsatish (Escape HTML)
 * @param {string} text
 * @returns {string}
 */
export function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Fikrlash jarayoni vaqtini hisoblash (Calculate thinking time)
 * @returns {number} milliseconds
 */
export function getThinkingDuration() {
  return ANIMATION.THINK_MIN + Math.random() * (ANIMATION.THINK_MAX - ANIMATION.THINK_MIN);
}

/**
 * Local storage bilan ishlash (Local Storage Helpers)
 */
export const storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },
};

/**
 * Suhbat nomini avtomatik yaratish (Auto-generate conversation title)
 * @param {string} firstMessage
 * @returns {string}
 */
export function generateConversationTitle(firstMessage) {
  if (!firstMessage) return 'Yangi suhbat';
  const cleaned = firstMessage.replace(/[#*`]/g, '').trim();
  return truncateText(cleaned, 45) || 'Yangi suhbat';
}

/**
 * Faylni yuklab olish (Download file)
 * @param {string} content
 * @param {string} filename
 * @param {string} mimeType
 */
export function downloadFile(content, filename, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Suhbatni eksport qilish (Export conversation)
 * @param {Array} messages
 * @param {string} format
 * @param {string} title
 */
export function exportConversation(messages, format, title = 'xorazm-suhbat') {
  const timestamp = new Date().toISOString().slice(0, 10);
  const filename = `${title}-${timestamp}`;

  switch (format) {
    case 'md': {
      const md = messages.map(m =>
        `## ${m.role === 'user' ? '👤 Siz' : '🤖 XORAZM AI'}\n\n${m.content}\n`
      ).join('\n---\n\n');
      downloadFile(`# ${title}\n\n${md}`, `${filename}.md`, 'text/markdown');
      break;
    }
    case 'txt': {
      const txt = messages.map(m =>
        `[${m.role === 'user' ? 'SIZ' : 'XORAZM AI'}]\n${m.content}\n`
      ).join('\n');
      downloadFile(txt, `${filename}.txt`);
      break;
    }
    case 'json': {
      downloadFile(
        JSON.stringify({ title, messages, exportedAt: new Date().toISOString() }, null, 2),
        `${filename}.json`,
        'application/json'
      );
      break;
    }
    case 'html': {
      const html = `<!DOCTYPE html>
<html lang="uz">
<head><meta charset="UTF-8"><title>${title}</title>
<style>body{font-family:sans-serif;max-width:800px;margin:40px auto;padding:20px;background:#FFFDF7;color:#1A1A1A}
.msg{margin:16px 0;padding:16px;border-radius:14px}
.user{background:#D4A017;color:#fff;text-align:right}
.ai{background:#fff;border:1px solid #E8D9A0}</style>
</head><body>
<h1 style="color:#D4A017">${title}</h1>
${messages.map(m => `<div class="msg ${m.role}"><strong>${m.role === 'user' ? 'Siz' : 'XORAZM AI'}</strong><p>${m.content}</p></div>`).join('')}
</body></html>`;
      downloadFile(html, `${filename}.html`, 'text/html');
      break;
    }
  }
}

/**
 * Tokenlar sonini hisoblash (Count tokens approximately)
 * @param {string} text
 * @returns {number}
 */
export function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

/**
 * Debounce funksiyasi (Debounce)
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Rasm faylini base64 ga o'girish (Image to base64)
 * @param {File} file
 * @returns {Promise<string>}
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Boshlang'ich suhbat strukturasini yaratish (Create new conversation)
 * @param {string} title
 * @returns {Object}
 */
export function createConversation(title = 'Yangi suhbat') {
  return {
    id: generateId('conv'),
    title,
    messages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    messageCount: 0,
  };
}

/**
 * Xabar strukturasini yaratish (Create message object)
 * @param {string} content
 * @param {string} role
 * @param {Object} extras
 * @returns {Object}
 */
export function createMessage(content, role = 'user', extras = {}) {
  return {
    id: generateId('msg'),
    content,
    role,
    timestamp: new Date().toISOString(),
    ...extras,
  };
}
