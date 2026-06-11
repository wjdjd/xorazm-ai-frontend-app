/**
 * XORAZM AI — Mobil Toggle Komponenti (Mobile Toggle Component)
 * Mobil qurilmalarda sidebar ni boshqarish tugmasi
 */

import { Icon } from '../ui/Icon.jsx';

/**
 * MobileToggle — Mobil qurilmalar uchun sidebar ochish/yopish tugmasi
 */
export function MobileToggle({ isOpen, onToggle }) {
  return (
    <button
      onClick={onToggle}
      style={{
        width: '44px',
        height: '44px',
        borderRadius: 'var(--radius-sm)',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-text-secondary)',
        transition: 'all var(--transition-fast)',
        flexShrink: 0,
      }}
      aria-label={isOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
      aria-expanded={isOpen}
    >
      <Icon name={isOpen ? 'close' : 'menu'} size={22} />
    </button>
  );
}

export default MobileToggle;
