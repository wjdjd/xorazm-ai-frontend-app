/**
 * XORAZM AI — AI Xizmati (AI Service)
 * API integratsiya placeholder va simulyatsiya
 * Haqiqiy API ga almashtirilishi mumkin
 */

import { generateId, getThinkingDuration } from '../utils/helpers.js';
import { THINKING_STEPS } from '../utils/constants.js';

// AI javoblari uchun simulyatsiya ma'lumotlari (Simulated responses)
const SIMULATED_RESPONSES = [
  {
    triggers: ['salom', 'assalomu', 'hi', 'hello', 'hey'],
    response: `**Assalomu alaykum!** 👋

Men **XORAZM AI** — O'zbekistonning premium sun'iy intellekt platformasiman.

Sizga quyidagilarda yordam bera olaman:
- 🧮 **Matematika** — tenglamalar, integrallar, statistika
- ⚛️ **Fan** — fizika, kimyo, biologiya
- 💻 **Dasturlash** — har qanday til va texnologiya
- 📚 **Ta'lim** — mavzularni tushuntirish va o'qitish
- 🏛️ **Tarix va madaniyat** — O'zbek merosi va jahon tarixi

Savolingizni bering, yordam berishga tayyorman! ✨`,
  },
  {
    triggers: ['integral', '∫', 'calculus'],
    response: `## Integral hisoblash

Integral hisobining asosiy qonunlari:

**1. Chiziqlilik xususiyati:**
\`∫[af(x) + bg(x)]dx = a∫f(x)dx + b∫g(x)dx\`

**2. Asosiy integrallar jadvali:**
- \`∫xⁿdx = xⁿ⁺¹/(n+1) + C\` (n ≠ -1)
- \`∫eˣdx = eˣ + C\`
- \`∫sin(x)dx = -cos(x) + C\`
- \`∫cos(x)dx = sin(x) + C\`
- \`∫1/x dx = ln|x| + C\`

**3. Bo'lak-bo'lak integralash:**
\`∫u·dv = u·v - ∫v·du\`

**Newton-Leybnits formulasi (aniq integral):**
\`∫[a to b] f(x)dx = F(b) - F(a)\`

Qaysi usul yoki misol haqida batafsil tushuntiray?`,
  },
  {
    triggers: ['fizika', 'kvant', 'quantum', 'physics'],
    response: `## Kvant fizikasi asoslari

Kvant mexanikasining fundamental tamoyillari:

**1. To'lqin-zarracha dualizmi**
De Broyl munosabati: \`λ = h/p\`
bu yerda h — Plank konstantasi, p — impuls

**2. Geyzenberg noaniqlik prinsipi**
\`Δx · Δp ≥ ℏ/2\`

Bu shuni anglatadiki, zarrachaning pozitsiyasi va impulsi bir vaqtda aniq o'lchanishi mumkin emas.

**3. Shredinger tenglamasi**
\`iℏ ∂ψ/∂t = Ĥψ\`

**4. Kvant superpozitsiyasi**
Kvant tizimi o'lchashdan oldin bir vaqtda bir necha holatda bo'lishi mumkin.

**5. Kvant tor'i (Entanglement)**
Ikki zarracha shunday bog'lanishi mumkinki, birining holati o'zgarsa, ikkinchisiniki ham darhol o'zgaradi.

Batafsil qaysi mavzuni ko'rmoqchisiz?`,
  },
  {
    triggers: ['al-xorazmiy', 'xorazmiy', 'algebra', 'matematik'],
    response: `## Al-Xorazmiy — Algoritmlar Otasi

**Muhammad ibn Muso al-Xorazmiy** (780–850) — O'rta Osiyo va jahon fanining ulug' allomasi.

### Asosiy hissalari:

**📐 Matematikada:**
- *"Al-Kitob al-muxtasar fi hisob al-jabr val-muqobala"* — **Algebra** fanining tug'ilishi
- Hindu-arab raqamlari tizimini Yevropa va dunyoga tarqatdi
- "Algoritm" so'zi uning nomidan kelib chiqqan (*Algoritmi* — Xorazmiy)

**🌟 Astronomiyada:**
- Trigonometriya jadvallarini tuzdi
- Ptolomey asarlarini tartibga soldi
- Yerning aylanasi uzunligini hisobladi

**🗺️ Geografiyada:**
- Dunyoning birinchi xaritasi
- 2402 ta joy koordinatalarini aniqladi

> *"Bilim — eng ulug' boylik"* — Al-Xorazmiy

Al-Xorazmiy merosi zamonaviy kompyuter ilmining poydevori hisoblanadi. `,
  },
  {
    triggers: ['python', 'kod', 'code', 'dasturlash', 'javascript', 'react'],
    response: `## Python — Mashinali O'rganish Misoli

\`\`\`python
import numpy as np
from sklearn.linear_model import LinearRegression
import matplotlib.pyplot as plt

# Ma'lumotlarni tayyorlash
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 5, 4, 6])

# Model yaratish va o'rgatish
model = LinearRegression()
model.fit(X, y)

# Bashorat qilish
X_test = np.array([[6], [7]])
predictions = model.predict(X_test)

print(f"Koeffitsient: {model.coef_[0]:.4f}")
print(f"Bo'sh had: {model.intercept_:.4f}")
print(f"Bashorat: {predictions}")

# Natijani ko'rsatish
plt.scatter(X, y, color='blue', label='Haqiqiy')
plt.plot(X, model.predict(X), color='red', label='Model')
plt.legend()
plt.title('Chiziqli regressiya')
plt.show()
\`\`\`

Bu kod:
1. **Sklearn** kutubxonasidan LinearRegression ishlatadi
2. Ma'lumotlarni o'rgatadi
3. Yangi qiymatlarni bashorat qiladi
4. Matplotlib bilan grafik chizadi

Boshqa dasturlash tili yoki mavzu kerakmi?`,
  },
  {
    triggers: ['react', 'hook', 'useState', 'useEffect'],
    response: `## React Custom Hook — Misol

\`\`\`javascript
// useLocalStorage — Mahalliy saqlash uchun hook
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function 
        ? value(storedValue) 
        : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// Ishlatish
function App() {
  const [name, setName] = useLocalStorage('user-name', '');
  
  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Ismingizni kiriting"
    />
  );
}
\`\`\`

Boshqa hook misollari kerakmi?`,
  },
];

// Umumiy javob (General fallback response)
const GENERAL_RESPONSE_TEMPLATES = [
  (query) => `## Sizning savolingizga javob

"**${query.slice(0, 50)}${query.length > 50 ? '...' : ''}**" haqida quyidagilarni aytishim mumkin:

Bu juda qiziqarli va muhim mavzu. Keling, uni ketma-ket tahlil qilamiz.

### Asosiy tushunchalar:

**1. Umumiy ko'rinish**
Ushbu mavzu zamonaviy fan va texnologiyaning kesishmasida joylashgan bo'lib, keng qamrovli bilimlarni talab qiladi.

**2. Amaliy qo'llanilishi**
- Ilmiy tadqiqotlarda
- Kundalik hayotda
- Professional sohalarda

**3. Chuqurroq o'rganish uchun**
Bu mavzu bo'yicha yanada chuqur savollar berishingiz mumkin. Men har bir jihatini batafsil tushuntira olaman.

Qaysi qismini ko'proq tushuntirishi kerak? Aniq misol yoki formula kerakmi? 🎯`,

  (query) => `## Tahlil: ${query.slice(0, 40)}${query.length > 40 ? '...' : ''}

Ushbu savolingizni bir necha qismga bo'lib ko'rib chiqamiz:

### 📌 Asosiy tushuncha

Bu soha o'zining boy tarixi va zamonaviy qo'llanilishi bilan ajralib turadi. Al-Xorazmiy kabi allomalarimiz bu yo'nalishda fundamental hissa qo'shganlar.

### 🔬 Ilmiy yondashuv

Masalani tizimli ravishda ko'rib chiqqanimizda, bir necha muhim omillar ko'zga tashlanadi:

1. **Nazariy asos** — fundamental tamoyillar va qonunlar
2. **Amaliy usullar** — real muammolarni hal qilish yollari
3. **Zamonaviy rivojlanish** — eng yangi kashfiyotlar va yutuqlar

### 💡 Xulosa

Bu mavzu doimo rivojlanib bormoqda. Savolingizni aniqlashtirgan holda, yanada maqsadli va batafsil javob berishim mumkin.

Qo'shimcha ma'lumot kerakmi? ✨`,
];

/**
 * Streaming simulyatsiyasi (Simulated streaming response)
 * @param {string} text - To'liq matn
 * @param {Function} onChunk - Har bir bo'lak uchun callback
 * @param {Function} onDone - Tugaganda callback
 */
async function simulateStreaming(text, onChunk, onDone) {
  const words = text.split(' ');
  let buffer = '';

  for (let i = 0; i < words.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 18 + Math.random() * 30));
    buffer += (i > 0 ? ' ' : '') + words[i];
    onChunk(buffer);
  }

  onDone(buffer);
}

/**
 * Fikrlash qadamlarini simulyatsiya qilish
 * @param {Function} onStep - Har bir qadam uchun callback
 * @returns {Promise}
 */
export async function simulateThinking(onStep) {
  for (let i = 0; i < THINKING_STEPS.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 120 + i * 100));
    onStep(THINKING_STEPS.slice(0, i + 1));
  }
}

/**
 * Asosiy AI xizmat funksiyasi (Main AI service function)
 * @param {Array} messages - Suhbat tarixi
 * @param {Object} options - Qo'shimcha parametrlar
 * @returns {Promise<Object>}
 */
export async function sendMessage(messages, options = {}) {
  const lastMessage = messages[messages.length - 1];
  const userText = lastMessage?.content?.toLowerCase() || '';

  // To'g'ri javobni topish (Find matching response)
  let responseText = null;

  for (const item of SIMULATED_RESPONSES) {
    if (item.triggers.some(trigger => userText.includes(trigger))) {
      responseText = item.response;
      break;
    }
  }

  // Umumiy javob (Fallback to general response)
  if (!responseText) {
    const template = GENERAL_RESPONSE_TEMPLATES[
      Math.floor(Math.random() * GENERAL_RESPONSE_TEMPLATES.length)
    ];
    responseText = template(lastMessage?.content || 'Bu mavzu');
  }

  return {
    id: generateId('resp'),
    content: responseText,
    role: 'assistant',
    timestamp: new Date().toISOString(),
    model: 'xorazm-1',
    usage: {
      prompt_tokens: Math.ceil((messages.map(m => m.content).join(' ').length) / 4),
      completion_tokens: Math.ceil(responseText.length / 4),
    },
  };
}

/**
 * Streaming rejimida xabar yuborish (Send message with streaming)
 * @param {Array} messages
 * @param {Object} callbacks
 */
export async function sendMessageStream(messages, callbacks = {}) {
  const { onThinking, onThinkingStep, onChunk, onDone, onError } = callbacks;

  try {
    // Fikrlash jarayonini boshlash
    if (onThinking) onThinking(true);

    // Fikrlash qadamlari
    const thinkingDuration = getThinkingDuration();
    const stepInterval = thinkingDuration / THINKING_STEPS.length;

    const steps = [];
    for (let i = 0; i < THINKING_STEPS.length; i++) {
      await new Promise(resolve => setTimeout(resolve, stepInterval));
      steps.push(THINKING_STEPS[i]);
      if (onThinkingStep) onThinkingStep([...steps]);
    }

    // Fikrlash tugadi
    await new Promise(resolve => setTimeout(resolve, 200));
    if (onThinking) onThinking(false);

    // AI javobini olish
    const response = await sendMessage(messages);

    // Streaming simulyatsiyasi
    if (onChunk) {
      await simulateStreaming(
        response.content,
        onChunk,
        (fullText) => {
          if (onDone) onDone({ ...response, content: fullText });
        }
      );
    } else {
      if (onDone) onDone(response);
    }
  } catch (error) {
    if (onThinking) onThinking(false);
    if (onError) onError(error);
  }
}

/**
 * Suhbat nomini AI yordamida yaratish (Generate title with AI)
 * @param {string} firstMessage
 * @returns {Promise<string>}
 */
export async function generateTitle(firstMessage) {
  await new Promise(resolve => setTimeout(resolve, 300));

  const words = firstMessage.split(' ').slice(0, 5).join(' ');
  return words.length > 3 ? words : 'Yangi suhbat';
}

/**
 * API holati tekshirish (Check API health)
 * @returns {Promise<Object>}
 */
export async function checkHealth() {
  await new Promise(resolve => setTimeout(resolve, 100));
  return {
    status: 'online',
    version: '1.0.0',
    model: 'xorazm-1',
    latency: Math.floor(Math.random() * 50 + 20),
  };
}

export default {
  sendMessage,
  sendMessageStream,
  simulateThinking,
  generateTitle,
  checkHealth,
};
