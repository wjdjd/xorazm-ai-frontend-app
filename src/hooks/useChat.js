/**
 * XORAZM AI — Asosiy Suhbat Hooki (Main Chat Hook)
 * Barcha suhbat mantiqini boshqaradi
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { sendMessageStream, generateTitle } from '../services/aiService.js';
import {
  createConversation,
  createMessage,
  generateId,
  storage,
  generateConversationTitle,
} from '../utils/helpers.js';
import { SAMPLE_CONVERSATIONS, STORAGE_KEYS, MESSAGE_TYPES } from '../utils/constants.js';

/**
 * useChat — Suhbat holatini va amallarini boshqaruvchi hook
 * @returns {Object} Chat state and actions
 */
export function useChat() {
  // Barcha suhbatlar ro'yxati (All conversations list)
  const [conversations, setConversations] = useState(() => {
    const saved = storage.get(STORAGE_KEYS.CONVERSATIONS);
    if (saved && saved.length > 0) return saved;

    // Namuna suhbatlar (Demo conversations)
    return SAMPLE_CONVERSATIONS.map(conv => ({
      ...createConversation(conv.title),
      id: conv.id,
      title: conv.title,
      preview: conv.preview,
      createdAt: conv.timestamp,
      updatedAt: conv.timestamp,
      messageCount: conv.messageCount,
      messages: [],
    }));
  });

  // Joriy faol suhbat ID (Current active conversation ID)
  const [activeConversationId, setActiveConversationId] = useState(null);

  // Joriy suhbat xabarlari (Current conversation messages)
  const [messages, setMessages] = useState([]);

  // Fikrlash jarayoni holati (Thinking process state)
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingSteps, setThinkingSteps] = useState([]);

  // Streaming holati (Streaming state)
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState(null);

  // Xato holati (Error state)
  const [error, setError] = useState(null);

  // Yuklash holati (Loading state)
  const [isLoading, setIsLoading] = useState(false);

  // Tahrirlash holati (Edit state)
  const [editingMessageId, setEditingMessageId] = useState(null);

  // Abort controller for cancelling requests
  const abortRef = useRef(null);

  // Xabarlarni saqlash (Save messages to storage)
  const saveConversations = useCallback((convs) => {
    storage.set(STORAGE_KEYS.CONVERSATIONS, convs);
  }, []);

  // Faol suhbatni yangilash (Update active conversation)
  const updateConversation = useCallback((id, updates) => {
    setConversations(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, ...updates } : c);
      saveConversations(updated);
      return updated;
    });
  }, [saveConversations]);

  // Yangi suhbat boshlash (Start new conversation)
  const startNewConversation = useCallback(() => {
    const newConv = createConversation('Yangi suhbat');
    setConversations(prev => {
      const updated = [newConv, ...prev];
      saveConversations(updated);
      return updated;
    });
    setActiveConversationId(newConv.id);
    setMessages([]);
    setError(null);
    setIsThinking(false);
    setThinkingSteps([]);
    return newConv.id;
  }, [saveConversations]);

  // Suhbatni tanlash (Select conversation)
  const selectConversation = useCallback((id) => {
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;

    setActiveConversationId(id);
    setMessages(conv.messages || []);
    setError(null);
    setIsThinking(false);
    setThinkingSteps([]);
    setEditingMessageId(null);
  }, [conversations]);

  // Suhbatni o'chirish (Delete conversation)
  const deleteConversation = useCallback((id) => {
    setConversations(prev => {
      const updated = prev.filter(c => c.id !== id);
      saveConversations(updated);
      return updated;
    });

    if (activeConversationId === id) {
      setActiveConversationId(null);
      setMessages([]);
    }
  }, [activeConversationId, saveConversations]);

  // Xabar yuborish (Send message)
  const sendMessage = useCallback(async (content, attachments = []) => {
    if (!content.trim() || isStreaming || isThinking) return;

    // Faol suhbat yo'q bo'lsa yangi yaratish
    let convId = activeConversationId;
    if (!convId) {
      const newConv = createConversation(generateConversationTitle(content));
      setConversations(prev => {
        const updated = [newConv, ...prev];
        saveConversations(updated);
        return updated;
      });
      convId = newConv.id;
      setActiveConversationId(convId);
    }

    // Foydalanuvchi xabarini yaratish
    const userMessage = createMessage(content, MESSAGE_TYPES.USER, { attachments });

    // Xabarlar ro'yxatiga qo'shish
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setError(null);

    // Birinchi xabar bo'lsa sarlavhani yangilash
    if (messages.length === 0) {
      updateConversation(convId, {
        title: generateConversationTitle(content),
        preview: content.slice(0, 60),
        updatedAt: new Date().toISOString(),
      });
    }

    // AI xabar placeholderini yaratish
    const aiMessageId = generateId('msg');
    const aiMessagePlaceholder = createMessage('', MESSAGE_TYPES.AI, {
      id: aiMessageId,
      isStreaming: true,
    });

    setIsLoading(true);
    setIsThinking(true);
    setThinkingSteps([]);

    // Streaming bilan xabar yuborish
    await sendMessageStream(
      updatedMessages.map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.content })),
      {
        onThinking: (thinking) => {
          setIsThinking(thinking);
          if (!thinking) {
            // AI xabarini qo'shish (thinking tugaganda)
            setMessages(prev => [...prev, { ...aiMessagePlaceholder, content: '' }]);
            setStreamingMessageId(aiMessageId);
            setIsStreaming(true);
          }
        },

        onThinkingStep: (steps) => {
          setThinkingSteps(steps);
        },

        onChunk: (partialText) => {
          setMessages(prev =>
            prev.map(m => m.id === aiMessageId ? { ...m, content: partialText } : m)
          );
        },

        onDone: (finalResponse) => {
          const completedMessage = {
            ...aiMessagePlaceholder,
            content: finalResponse.content,
            isStreaming: false,
            timestamp: new Date().toISOString(),
          };

          setMessages(prev => {
            const updated = prev.map(m =>
              m.id === aiMessageId ? completedMessage : m
            );

            // Suhbatni yangilash
            updateConversation(convId, {
              messages: updated,
              messageCount: updated.length,
              preview: content.slice(0, 60),
              updatedAt: new Date().toISOString(),
            });

            return updated;
          });

          setIsStreaming(false);
          setStreamingMessageId(null);
          setIsThinking(false);
          setThinkingSteps([]);
          setIsLoading(false);
        },

        onError: (err) => {
          setError('Xabar yuborishda xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
          setIsStreaming(false);
          setStreamingMessageId(null);
          setIsThinking(false);
          setThinkingSteps([]);
          setIsLoading(false);

          // Xato xabarini qo'shish
          setMessages(prev => prev.filter(m => m.id !== aiMessageId));
        },
      }
    );
  }, [activeConversationId, messages, isStreaming, isThinking, updateConversation, saveConversations]);

  // Xabarni tahrirlash (Edit message)
  const editMessage = useCallback((messageId, newContent) => {
    setMessages(prev =>
      prev.map(m => m.id === messageId ? { ...m, content: newContent, edited: true } : m)
    );
    setEditingMessageId(null);

    // Suhbatni yangilash
    if (activeConversationId) {
      updateConversation(activeConversationId, {
        updatedAt: new Date().toISOString(),
      });
    }
  }, [activeConversationId, updateConversation]);

  // Xabarni o'chirish (Delete message)
  const deleteMessage = useCallback((messageId) => {
    setMessages(prev => {
      const updated = prev.filter(m => m.id !== messageId);
      if (activeConversationId) {
        updateConversation(activeConversationId, {
          messages: updated,
          messageCount: updated.length,
          updatedAt: new Date().toISOString(),
        });
      }
      return updated;
    });
  }, [activeConversationId, updateConversation]);

  // Oxirgi AI javobini qayta yaratish (Regenerate last AI response)
  const regenerateResponse = useCallback(async () => {
    if (isStreaming || isThinking || messages.length < 2) return;

    // Oxirgi AI xabarini o'chirish
    const lastAiIndex = [...messages].reverse().findIndex(m => m.role === MESSAGE_TYPES.AI);
    if (lastAiIndex === -1) return;

    const messageIndex = messages.length - 1 - lastAiIndex;
    const messagesWithoutLast = messages.slice(0, messageIndex);
    setMessages(messagesWithoutLast);

    // Oxirgi foydalanuvchi xabarini qayta yuborish
    const lastUserMessage = [...messagesWithoutLast].reverse().find(m => m.role === 'user');
    if (lastUserMessage) {
      await sendMessage(lastUserMessage.content);
    }
  }, [messages, isStreaming, isThinking, sendMessage]);

  // Tahrirlashni boshlash (Start editing)
  const startEditing = useCallback((messageId) => {
    setEditingMessageId(messageId);
  }, []);

  // Tahrirlashni bekor qilish (Cancel editing)
  const cancelEditing = useCallback(() => {
    setEditingMessageId(null);
  }, []);

  // Xabar yuborishni to'xtatish (Stop streaming)
  const stopStreaming = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    setIsStreaming(false);
    setStreamingMessageId(null);
    setIsThinking(false);
    setThinkingSteps([]);
    setIsLoading(false);
  }, []);

  // Joriy suhbatni aniqlash
  const activeConversation = conversations.find(c => c.id === activeConversationId) || null;

  return {
    // Holat (State)
    conversations,
    activeConversation,
    activeConversationId,
    messages,
    isThinking,
    thinkingSteps,
    isStreaming,
    streamingMessageId,
    isLoading,
    editingMessageId,
    error,

    // Amallar (Actions)
    startNewConversation,
    selectConversation,
    deleteConversation,
    sendMessage,
    editMessage,
    deleteMessage,
    regenerateResponse,
    startEditing,
    cancelEditing,
    stopStreaming,
    setError,
  };
}

export default useChat;
