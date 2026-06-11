/**
 * XORAZM AI — Konstantalar
 * Barcha doimiy qiymatlar shu yerda
 */

// Ilova nomi va versiyasi
export const APP_NAME = 'XORAZM AI';
export const APP_VERSION = '1.0.0';
export const APP_TAGLINE = 'Milliy Sun\'iy Intellekt';
export const APP_DESCRIPTION = 'O\'zbekiston\'ning premium AI platformasi';

// Matematik belgilar paneli uchun belgilar
export const MATH_SYMBOLS = [
  { symbol: '∫', name: 'Integral', label: 'Integral' },
  { symbol: 'Σ', name: 'Sigma', label: 'Yig\'indi' },
  { symbol: '√', name: 'Ildiz', label: 'Kvadrat ildiz' },
  { symbol: 'π', name: 'Pi', label: 'Pi soni' },
  { symbol: '∞', name: 'Cheksiz', label: 'Cheksizlik' },
  { symbol: 'α', name: 'Alfa', label: 'Alfa' },
  { symbol: 'β', name: 'Beta', label: 'Beta' },
  { symbol: 'θ', name: 'Teta', label: 'Teta' },
  { symbol: 'Δ', name: 'Delta', label: 'Delta' },
  { symbol: 'λ', name: 'Lambda', label: 'Lambda' },
  { symbol: '∂', name: 'Qisman', label: 'Qisman hosila' },
  { symbol: '∇', name: 'Nabla', label: 'Nabla operatori' },
  { symbol: '≈', name: 'Taxminan', label: 'Taxminan teng' },
  { symbol: '≠', name: 'Teng emas', label: 'Teng emas' },
  { symbol: '±', name: 'Ortiq-kam', label: 'Ortiq yoki kam' },
];

// Fikrlash jarayoni qadamlari (Thinking process steps)
export const THINKING_STEPS = [
  'Savol tahlil qilinmoqda...',
  'Bilimlar bazasi ko\'rib chiqilmoqda...',
  'Mantiqiy bog\'liqliklar topilmoqda...',
  'Javob tuzilmoqda...',
];

// Misol suhbatlar (Sample conversations for initial state)
export const SAMPLE_CONVERSATIONS = [
  {
    id: 'conv-1',
    title: 'Integral hisoblash usullari',
    preview: 'Aniq integralning geometrik ma\'nosi va...',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    messageCount: 8,
    category: 'matematika',
  },
  {
    id: 'conv-2',
    title: 'Kvant fizikasi asoslari',
    preview: 'Geyzenberg noaniqlik prinsipi haqida...',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    messageCount: 14,
    category: 'fizika',
  },
  {
    id: 'conv-3',
    title: 'Sun\'iy intellekt tarixi',
    preview: 'Turing testidan zamonaviy GPT modellari...',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    messageCount: 6,
    category: 'texnologiya',
  },
  {
    id: 'conv-4',
    title: 'O\'zbek adabiyoti tahlili',
    preview: 'Alisher Navoiy\'ning "Xamsa" asarida...',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    messageCount: 11,
    category: 'adabiyot',
  },
  {
    id: 'conv-5',
    title: 'React.js ilg\'or texnikalar',
    preview: 'Custom hook\'lar va performance...',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    messageCount: 19,
    category: 'dasturlash',
  },
];

// Boshlang'ich xabarlar (Welcome messages)
export const WELCOME_SUGGESTIONS = [
  {
    id: 'sug-1',
    icon: '🧮',
    title: 'Matematik masala',
    description: 'Diferensial tenglamalar yoki statistika haqida so\'rang',
    prompt: 'Differensial tenglamalarni yechishning asosiy usullarini tushuntiring',
  },
  {
    id: 'sug-2',
    icon: '⚛️',
    title: 'Fan va texnologiya',
    description: 'Fizika, kimyo yoki IT haqida savol bering',
    prompt: 'Kvant hisoblash nima va u klassik hisoblashdan qanday farq qiladi?',
  },
  {
    id: 'sug-3',
    icon: '📜',
    title: 'Tarix va madaniyat',
    description: 'O\'zbekiston tarixi va ilm-fan merosi',
    prompt: 'Al-Xorazmiy\'ning matematika va astronomiyaga qo\'shgan hissasi haqida gapiring',
  },
  {
    id: 'sug-4',
    icon: '💻',
    title: 'Dasturlash',
    description: 'Kod yozing, tahlil qiling yoki xatolarni tuzating',
    prompt: 'Python da machine learning modelini qanday yarataman?',
  },
];

// Fayl yuklash turlari (File upload types)
export const ACCEPTED_FILE_TYPES = {
  image: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'],
  document: ['application/pdf', 'text/plain', 'text/markdown'],
  code: ['text/javascript', 'text/python', 'text/html', 'text/css'],
};

// Xabar turlari (Message types)
export const MESSAGE_TYPES = {
  USER: 'user',
  AI: 'ai',
  SYSTEM: 'system',
  ERROR: 'error',
};

// Animatsiya kechikmalari (Animation delays)
export const ANIMATION = {
  STEP_DELAY: 120,       // ms — har bir fikrlash qadami orasidagi kechikma
  THINK_MIN: 1500,       // ms — minimal fikrlash vaqti
  THINK_MAX: 3000,       // ms — maksimal fikrlash vaqti
  TYPING_SPEED: 18,      // ms — har bir belgi yozilish tezligi
};

// Mahalliy saqlash kalitlari (Local storage keys)
export const STORAGE_KEYS = {
  CONVERSATIONS: 'xorazm_conversations',
  SIDEBAR_STATE: 'xorazm_sidebar',
  THEME: 'xorazm_theme',
  USER_PREFS: 'xorazm_prefs',
};

// Tizim holati (System status)
export const SYSTEM_STATUS = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  DEGRADED: 'degraded',
};

// Eksport formatlari (Export formats)
export const EXPORT_FORMATS = [
  { id: 'md', label: 'Markdown (.md)', ext: '.md' },
  { id: 'txt', label: 'Oddiy matn (.txt)', ext: '.txt' },
  { id: 'json', label: 'JSON format (.json)', ext: '.json' },
  { id: 'html', label: 'HTML sahifa (.html)', ext: '.html' },
];
