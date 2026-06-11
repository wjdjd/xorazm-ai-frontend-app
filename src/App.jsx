/**
 * XORAZM AI — Asosiy Ilova Komponenti (Main Application Component)
 * Barcha komponentlarni yig'adi va layout tashkil etadi
 */

import { useState, useCallback, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar.jsx';
import { Header } from './components/layout/Header.jsx';
import { MessageList } from './components/chat/MessageList.jsx';
import { ChatInput } from './components/chat/ChatInput.jsx';
import { useChat } from './hooks/useChat.js';
import { storage } from './utils/helpers.js';
import { STORAGE_KEYS } from './utils/constants.js';

/**
 * Asosiy App komponenti (Main App Component)
 * Layout tashkil etish va holat boshqaruvi
 */
function App() {
  // Sidebar kengaytirilgan/yig'ilgan holati
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    return storage.get(STORAGE_KEYS.SIDEBAR_STATE, false);
  });

  // Mobil sidebar ochiq/yopiq holati
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Ekran o'lchami kuzatuvi (Screen size tracking)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  // Chat holati va amallari (Chat state and actions from hook)
  const {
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
  } = useChat();

  // Ekran o'lchamini kuzatish (Screen resize handler)
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setMobileSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sidebar holatini saqlash (Save sidebar state)
  const handleSidebarToggle = useCallback(() => {
    setSidebarCollapsed(prev => {
      const next = !prev;
      storage.set(STORAGE_KEYS.SIDEBAR_STATE, next);
      return next;
    });
  }, []);

  // Mobil sidebar harakatlari
  const handleMobileMenuToggle = useCallback(() => {
    setMobileSidebarOpen(prev => !prev);
  }, []);

  const handleMobileClose = useCallback(() => {
    setMobileSidebarOpen(false);
  }, []);

  // Suhbat tanlash (Select conversation)
  const handleSelectConversation = useCallback((id) => {
    selectConversation(id);
    if (isMobile) {
      setMobileSidebarOpen(false);
    }
  }, [selectConversation, isMobile]);

  // Yangi suhbat (New conversation)
  const handleNewConversation = useCallback(() => {
    startNewConversation();
    if (isMobile) {
      setMobileSidebarOpen(false);
    }
  }, [startNewConversation, isMobile]);

  // Tavsiya bosish (Suggestion click)
  const handleSuggestionClick = useCallback((prompt) => {
    sendMessage(prompt);
  }, [sendMessage]);

  // Xabar yuborish (Send message)
  const handleSendMessage = useCallback((content, attachments) => {
    sendMessage(content, attachments);
  }, [sendMessage]);

  // Xatolikni yopish (Dismiss error)
  const handleDismissError = useCallback(() => {
    setError(null);
  }, [setError]);

  return (
    <div
      style={{
        display: 'flex',
        height: '100dvh',
        width: '100%',
        overflow: 'hidden',
        background: 'var(--color-bg-ivory)',
        position: 'relative',
      }}
    >
      {/* Mobil sidebar overlay va sidebar */}
      <div
        style={
          isMobile
            ? {
                position: 'fixed',
                left: mobileSidebarOpen ? 0 : '-100%',
                top: 0,
                bottom: 0,
                zIndex: 'var(--z-sidebar)',
                transition: 'left var(--transition-sidebar)',
                width: 'var(--sidebar-expanded)',
              }
            : {
                position: 'relative',
                flexShrink: 0,
                height: '100%',
              }
        }
        className="gpu-accelerated"
      >
        <Sidebar
          collapsed={isMobile ? false : sidebarCollapsed}
          onToggle={handleSidebarToggle}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelectConversation={handleSelectConversation}
          onNewConversation={handleNewConversation}
          onDeleteConversation={deleteConversation}
          isMobileOpen={mobileSidebarOpen}
          onMobileClose={handleMobileClose}
        />
      </div>

      {/* Mobil overlay fon */}
      {isMobile && mobileSidebarOpen && (
        <div
          onClick={handleMobileClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--color-bg-overlay)',
            zIndex: 'calc(var(--z-sidebar) - 1)',
            animation: 'fadeIn 0.2s ease',
          }}
          aria-hidden="true"
        />
      )}

      {/* Asosiy kontent maydoni (Main content area) */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          minWidth: 0,
          height: '100%',
        }}
      >
        {/* Sarlavha (Header) */}
        <Header
          activeConversation={activeConversation}
          messages={messages}
          isThinking={isThinking}
          isStreaming={isStreaming}
          onMobileMenuToggle={handleMobileMenuToggle}
          onNewConversation={handleNewConversation}
          onStopStreaming={stopStreaming}
        />

        {/* Xato xabari (Error notification) */}
        {error && (
          <div
            style={{
              padding: '10px 20px',
              background: 'var(--color-error-light)',
              borderBottom: '1px solid rgba(239, 68, 68, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              animation: 'slideInUp 0.2s ease',
            }}
            role="alert"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-error)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span
                style={{
                  fontSize: '13px',
                  color: 'var(--color-error)',
                  fontWeight: '500',
                }}
              >
                {error}
              </span>
            </div>
            <button
              onClick={handleDismissError}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-error)',
                flexShrink: 0,
              }}
              aria-label="Xatoni yopish"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        )}

        {/* Xabarlar ro'yxati wrapper (Message list wrapper with subtle bg) */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            background: 'var(--color-bg-luxury)',
            backgroundImage: `
              radial-gradient(ellipse at 20% 50%, rgba(212, 160, 23, 0.03) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 20%, rgba(212, 160, 23, 0.025) 0%, transparent 50%)
            `,
          }}
        >
        {/* Xabarlar ro'yxati (Message list) */}
        <MessageList
          messages={messages}
          isThinking={isThinking}
          thinkingSteps={thinkingSteps}
          streamingMessageId={streamingMessageId}
          editingMessageId={editingMessageId}
          onEdit={startEditing}
          onSaveEdit={editMessage}
          onCancelEdit={cancelEditing}
          onDelete={deleteMessage}
          onRegenerate={regenerateResponse}
          onSuggestionClick={handleSuggestionClick}
        />

        {/* Chat kirish maydoni (Chat input) */}
        <ChatInput
          onSend={handleSendMessage}
          isDisabled={false}
          isThinking={isThinking}
          isStreaming={isStreaming}
          placeholder="XORAZM AI ga savol bering... (∫Σ√π matematik belgilar uchun ∑ tugmani bosing)"
        />
        </div>
      </div>
    </div>
  );
}

export default App;
