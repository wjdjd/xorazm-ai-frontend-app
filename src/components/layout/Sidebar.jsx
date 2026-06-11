/**
 * XORAZM AI — Yon Panel Komponenti (Sidebar Component)
 * Suhbatlar ro'yxati va navigatsiya
 */

import { useState, useCallback } from 'react';
import { Icon } from '../ui/Icon.jsx';
import { Button } from '../ui/Button.jsx';
import { Tooltip } from '../ui/Tooltip.jsx';
import { formatTimestamp, truncateText } from '../../utils/helpers.js';
import { APP_NAME } from '../../utils/constants.js';

/**
 * Logo komponenti (Logo Component)
 */
function SidebarLogo({ collapsed }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: collapsed ? 0 : '11px',
        padding: collapsed ? '0' : '0 4px',
        overflow: 'hidden',
        justifyContent: collapsed ? 'center' : 'flex-start',
        transition: 'all var(--transition-sidebar)',
      }}
    >
      {/* Emblem */}
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: 'var(--radius-sm)',
          background: 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: 'var(--shadow-gold)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Dekorativ chiziq */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '16px',
            fontWeight: '700',
            color: 'var(--color-text-inverse)',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          X
        </span>
      </div>

      {/* Nom (Name) */}
      {!collapsed && (
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontSize: '15px',
              fontWeight: '700',
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.01em',
              lineHeight: '1.1',
              whiteSpace: 'nowrap',
            }}
          >
            XORAZM AI
          </div>
          <div
            style={{
              fontSize: '10px',
              fontWeight: '500',
              color: 'var(--color-text-muted)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            Premium Intelligence
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Suhbat elementi (Conversation Item)
 */
function ConversationItem({ conversation, isActive, collapsed, onSelect, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleDelete = useCallback((e) => {
    e.stopPropagation();
    setMenuOpen(false);
    onDelete(conversation.id);
  }, [conversation.id, onDelete]);

  const handleMenuToggle = useCallback((e) => {
    e.stopPropagation();
    setMenuOpen(prev => !prev);
  }, []);

  const categoryColors = {
    matematika: '#D4A017',
    fizika: '#3B82F6',
    texnologiya: '#8B5CF6',
    adabiyot: '#10B981',
    dasturlash: '#F59E0B',
    default: '#888888',
  };

  const dotColor = categoryColors[conversation.category] || categoryColors.default;

  const itemStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: collapsed ? '10px' : '10px 12px',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    background: isActive
      ? 'var(--color-bg-gold-tint-active)'
      : hovered
      ? 'var(--color-bg-gold-tint)'
      : 'transparent',
    borderLeft: isActive ? '3px solid var(--color-gold-primary)' : '3px solid transparent',
    minHeight: '44px',
    justifyContent: collapsed ? 'center' : 'flex-start',
  };

  return (
    <Tooltip content={collapsed ? conversation.title : null} position="right" delay={200}>
      <div
        style={itemStyle}
        onClick={() => onSelect(conversation.id)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setMenuOpen(false); }}
        role="button"
        tabIndex={0}
        aria-label={conversation.title}
        onKeyDown={(e) => e.key === 'Enter' && onSelect(conversation.id)}
      >
        {/* Suhbat ikonkasi (Chat icon) */}
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-sm)',
            background: isActive ? 'var(--color-bg-gold-tint-hover)' : 'var(--color-bg-sidebar)',
            border: `1px solid ${isActive ? 'var(--color-border-gold-light)' : 'var(--color-border-light)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            position: 'relative',
          }}
        >
          <Icon
            name="chat"
            size={15}
            color={isActive ? 'var(--color-gold-primary)' : 'var(--color-text-muted)'}
          />
          {/* Kategoriya nuqtasi */}
          <div
            style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: dotColor,
              border: '1.5px solid var(--color-bg-sidebar)',
            }}
          />
        </div>

        {/* Matn (Text - faqat kengaytirilganda) */}
        {!collapsed && (
          <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
            <div
              style={{
                fontSize: '13px',
                fontWeight: isActive ? '600' : '500',
                color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                lineHeight: '1.3',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {conversation.title}
            </div>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                marginTop: '2px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <span>{formatTimestamp(conversation.updatedAt || conversation.createdAt)}</span>
              {conversation.messageCount > 0 && (
                <>
                  <span>·</span>
                  <span>{conversation.messageCount} xabar</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Harakatlar tugmasi (Actions button) */}
        {!collapsed && (hovered || menuOpen) && (
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <button
              onClick={handleMenuToggle}
              style={{
                width: '26px',
                height: '26px',
                borderRadius: 'var(--radius-sm)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-muted)',
                transition: 'all var(--transition-fast)',
              }}
              aria-label="Harakatlar"
            >
              <Icon name="moreVertical" size={14} />
            </button>

            {/* Dropdown menyu */}
            {menuOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '100%',
                  marginTop: '4px',
                  background: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border-light)',
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: 'var(--shadow-lg)',
                  zIndex: 'var(--z-dropdown)',
                  overflow: 'hidden',
                  minWidth: '150px',
                  animation: 'scaleInTop 0.15s ease forwards',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  style={{
                    width: '100%',
                    padding: '9px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '13px',
                    color: 'var(--color-error)',
                    fontFamily: 'var(--font-sans)',
                    cursor: 'pointer',
                    background: 'transparent',
                    border: 'none',
                    transition: 'background var(--transition-fast)',
                    textAlign: 'left',
                  }}
                  onClick={handleDelete}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-error-light)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <Icon name="delete" size={14} color="var(--color-error)" />
                  O'chirish
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Tooltip>
  );
}

/**
 * Asosiy Sidebar komponenti (Main Sidebar Component)
 */
export function Sidebar({
  collapsed,
  onToggle,
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  isMobileOpen,
  onMobileClose,
}) {
  // Xabar guruhlari (Group conversations by date)
  const groupConversations = useCallback((convs) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today - 86400000);
    const weekAgo = new Date(today - 7 * 86400000);

    const groups = {
      today: [],
      yesterday: [],
      week: [],
      older: [],
    };

    convs.forEach(conv => {
      const date = new Date(conv.updatedAt || conv.createdAt);
      if (date >= today) groups.today.push(conv);
      else if (date >= yesterday) groups.yesterday.push(conv);
      else if (date >= weekAgo) groups.week.push(conv);
      else groups.older.push(conv);
    });

    return groups;
  }, []);

  const grouped = groupConversations(conversations);

  // Sidebar kengligi
  const sidebarWidth = collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-expanded)';

  return (
    <>
      {/* Mobil overlay (Mobile overlay) */}
      {isMobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--color-bg-overlay)',
            zIndex: 'calc(var(--z-sidebar) - 1)',
            animation: 'fadeIn 0.2s ease',
          }}
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar paneli */}
      <aside
        style={{
          width: sidebarWidth,
          flexShrink: 0,
          background: 'var(--color-bg-sidebar)',
          borderRight: '1px solid var(--color-border-light)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden',
          transition: 'width var(--transition-sidebar)',
          position: 'relative',
          zIndex: 'var(--z-sidebar)',
        }}
        className="gpu-accelerated"
        aria-label="Suhbatlar paneli"
      >
        {/* Tepa qismi (Header) */}
        <div
          style={{
            padding: collapsed ? '16px 12px' : '16px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--color-border-light)',
            gap: '8px',
            flexShrink: 0,
            height: 'var(--header-height)',
          }}
        >
          <SidebarLogo collapsed={collapsed} />

          {/* Yig'ish/Kengaytirish tugmasi (Collapse/Expand toggle) */}
          <Tooltip content={collapsed ? 'Kengaytirish' : 'Yig\'ish'} position="right" delay={300}>
            <button
              onClick={onToggle}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                background: 'transparent',
                border: '1px solid var(--color-border-light)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-muted)',
                transition: 'all var(--transition-fast)',
                flexShrink: 0,
              }}
              aria-label={collapsed ? 'Kengaytirish' : 'Yig\'ish'}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-bg-gold-tint)';
                e.currentTarget.style.color = 'var(--color-text-gold)';
                e.currentTarget.style.borderColor = 'var(--color-border-gold-light)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--color-text-muted)';
                e.currentTarget.style.borderColor = 'var(--color-border-light)';
              }}
            >
              <Icon name={collapsed ? 'chevronRight' : 'chevronLeft'} size={16} />
            </button>
          </Tooltip>
        </div>

        {/* Yangi suhbat tugmasi (New Chat button) */}
        <div
          style={{
            padding: collapsed ? '12px 10px' : '12px 14px',
            flexShrink: 0,
          }}
        >
          <Tooltip content={collapsed ? 'Yangi suhbat' : null} position="right" delay={200}>
            <button
              onClick={onNewConversation}
              style={{
                width: '100%',
                height: '42px',
                borderRadius: 'var(--radius-sm)',
                background: 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: '9px',
                padding: collapsed ? '0' : '0 14px',
                color: 'var(--color-text-inverse)',
                fontSize: '13px',
                fontWeight: '600',
                fontFamily: 'var(--font-sans)',
                letterSpacing: '0.01em',
                boxShadow: 'var(--shadow-gold), inset 0 1px 0 rgba(244, 196, 48, 0.2)',
                transition: 'all var(--transition-fast)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = 'var(--shadow-gold-hover)';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--color-gold-light) 0%, var(--color-gold-primary) 100%)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'var(--shadow-gold), inset 0 1px 0 rgba(244, 196, 48, 0.2)';
                e.currentTarget.style.transform = '';
                e.currentTarget.style.background = 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)';
              }}
              aria-label="Yangi suhbat boshlash"
            >
              <Icon name="plus" size={17} color="var(--color-text-inverse)" />
              {!collapsed && (
                <span style={{ opacity: 1, transition: 'opacity var(--transition-sidebar)' }}>
                  Yangi suhbat
                </span>
              )}
            </button>
          </Tooltip>
        </div>

        {/* Qidiruv (Search - only when expanded) */}
        {!collapsed && (
          <div style={{ padding: '0 14px 10px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0 10px',
                height: '34px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid var(--color-border-light)',
                transition: 'border-color var(--transition-fast)',
              }}
              onFocusWithin={(e) => e.currentTarget.style.borderColor = 'var(--color-border-gold)'}
            >
              <Icon name="search" size={14} color="var(--color-text-muted)" />
              <input
                type="text"
                placeholder="Suhbat qidirish..."
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  fontSize: '12px',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'var(--font-sans)',
                  outline: 'none',
                }}
                aria-label="Suhbatlarni qidirish"
              />
            </div>
          </div>
        )}

        {/* Suhbatlar ro'yxati (Conversations list) */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: collapsed ? '4px 8px' : '4px 10px',
          }}
        >
          {conversations.length === 0 ? (
            // Bo'sh holat (Empty state)
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '32px 16px',
                gap: '10px',
                opacity: 0.6,
              }}
            >
              {!collapsed && (
                <>
                  <Icon name="chat" size={28} color="var(--color-text-muted)" />
                  <p
                    style={{
                      fontSize: '12px',
                      color: 'var(--color-text-muted)',
                      textAlign: 'center',
                      lineHeight: '1.5',
                    }}
                  >
                    Hali suhbat yo'q.
                    <br />
                    Yangi suhbat boshlang!
                  </p>
                </>
              )}
            </div>
          ) : (
            // Guruhlar bo'yicha (Grouped by time)
            <>
              {grouped.today.length > 0 && (
                <ConversationGroup
                  label="Bugun"
                  items={grouped.today}
                  collapsed={collapsed}
                  activeId={activeConversationId}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              )}
              {grouped.yesterday.length > 0 && (
                <ConversationGroup
                  label="Kecha"
                  items={grouped.yesterday}
                  collapsed={collapsed}
                  activeId={activeConversationId}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              )}
              {grouped.week.length > 0 && (
                <ConversationGroup
                  label="Bu hafta"
                  items={grouped.week}
                  collapsed={collapsed}
                  activeId={activeConversationId}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              )}
              {grouped.older.length > 0 && (
                <ConversationGroup
                  label="Oldingi"
                  items={grouped.older}
                  collapsed={collapsed}
                  activeId={activeConversationId}
                  onSelect={onSelectConversation}
                  onDelete={onDeleteConversation}
                />
              )}
            </>
          )}
        </div>

        {/* Pastki qism (Bottom status) */}
        <div
          style={{
            padding: collapsed ? '14px 10px' : '14px 16px',
            borderTop: '1px solid var(--color-border-light)',
            flexShrink: 0,
          }}
        >
          {collapsed ? (
            // Yig'ilganda faqat status nuqta
            <Tooltip content="Tizim faol" position="right" delay={200}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <div className="status-dot" />
              </div>
            </Tooltip>
          ) : (
            // Kengaytirilganda to'liq info
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--color-bg-gold-tint)',
                border: '1px solid var(--color-border-gold-light)',
              }}
            >
              <div className="status-dot" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: 'var(--color-text-primary)',
                    lineHeight: '1.2',
                  }}
                >
                  Tizim faol
                </div>
                <div
                  style={{
                    fontSize: '10px',
                    color: 'var(--color-text-muted)',
                    letterSpacing: '0.03em',
                    marginTop: '1px',
                  }}
                >
                  XORAZM AI v1.0 · Online
                </div>
              </div>
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: '600',
                  color: 'var(--color-success)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Faol
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

/**
 * Suhbat guruhi (Conversation Group)
 */
function ConversationGroup({ label, items, collapsed, activeId, onSelect, onDelete }) {
  return (
    <div style={{ marginBottom: '8px' }}>
      {!collapsed && (
        <div
          style={{
            fontSize: '10px',
            fontWeight: '600',
            color: 'var(--color-text-muted)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '6px 8px 4px',
          }}
        >
          {label}
        </div>
      )}
      {items.map(conv => (
        <ConversationItem
          key={conv.id}
          conversation={conv}
          isActive={activeId === conv.id}
          collapsed={collapsed}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default Sidebar;
