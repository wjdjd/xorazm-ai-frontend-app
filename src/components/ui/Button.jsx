/**
 * XORAZM AI — Universal Tugma Komponenti (Button Component)
 * Variantlar: primary | secondary | ghost | danger | gold
 * O'lchamlar: sm | md | lg | icon
 */

import { Icon } from './Icon.jsx';

// Tugma uslublari (Button styles via CSS variables)
const BUTTON_STYLES = {
  // Variant uslublari
  variants: {
    primary: {
      background: 'linear-gradient(135deg, var(--color-gold-primary) 0%, #B8860B 100%)',
      color: 'var(--color-text-inverse)',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-gold), inset 0 1px 0 rgba(244, 196, 48, 0.25)',
    },
    primaryHover: {
      background: 'linear-gradient(135deg, var(--color-gold-light) 0%, var(--color-gold-primary) 100%)',
      boxShadow: 'var(--shadow-gold-hover)',
      transform: 'translateY(-1px)',
    },

    secondary: {
      background: 'var(--color-bg-card)',
      color: 'var(--color-text-primary)',
      border: '1px solid var(--color-border-light)',
      boxShadow: 'var(--shadow-sm)',
    },
    secondaryHover: {
      background: 'var(--color-bg-gold-tint)',
      border: '1px solid var(--color-border-gold-light)',
      transform: 'translateY(-1px)',
    },

    ghost: {
      background: 'transparent',
      color: 'var(--color-text-secondary)',
      border: '1px solid transparent',
    },
    ghostHover: {
      background: 'var(--color-bg-gold-tint)',
      color: 'var(--color-text-primary)',
    },

    danger: {
      background: 'transparent',
      color: 'var(--color-error)',
      border: '1px solid transparent',
    },
    dangerHover: {
      background: 'var(--color-error-light)',
      border: '1px solid rgba(239, 68, 68, 0.2)',
    },

    gold: {
      background: 'var(--color-bg-gold-tint)',
      color: 'var(--color-text-gold-dark)',
      border: '1px solid var(--color-border-gold-light)',
    },
    goldHover: {
      background: 'var(--color-bg-gold-tint-hover)',
      boxShadow: '0 2px 8px var(--shadow-gold)',
    },
  },

  // O'lcham uslublari
  sizes: {
    sm: {
      height: '32px',
      padding: '0 12px',
      fontSize: '12px',
      fontWeight: '500',
      borderRadius: 'var(--radius-sm)',
      gap: '5px',
      minWidth: '32px',
    },
    md: {
      height: '40px',
      padding: '0 18px',
      fontSize: '14px',
      fontWeight: '500',
      borderRadius: 'var(--radius-sm)',
      gap: '7px',
      minWidth: '40px',
    },
    lg: {
      height: '48px',
      padding: '0 24px',
      fontSize: '15px',
      fontWeight: '600',
      borderRadius: 'var(--radius-md)',
      gap: '8px',
      minWidth: '48px',
    },
    icon: {
      height: '36px',
      width: '36px',
      padding: '0',
      fontSize: '14px',
      fontWeight: '500',
      borderRadius: 'var(--radius-sm)',
      gap: '0',
      minWidth: '36px',
    },
    iconSm: {
      height: '30px',
      width: '30px',
      padding: '0',
      fontSize: '12px',
      fontWeight: '500',
      borderRadius: 'var(--radius-sm)',
      gap: '0',
      minWidth: '30px',
    },
    iconLg: {
      height: '44px',
      width: '44px',
      padding: '0',
      fontSize: '16px',
      fontWeight: '500',
      borderRadius: 'var(--radius-md)',
      gap: '0',
      minWidth: '44px',
    },
  },
};

/**
 * Button komponenti
 * @param {Object} props
 * @param {'primary'|'secondary'|'ghost'|'danger'|'gold'} props.variant
 * @param {'sm'|'md'|'lg'|'icon'|'iconSm'|'iconLg'} props.size
 * @param {string} props.icon - Ikonka nomi (Icon.jsx dan)
 * @param {'left'|'right'} props.iconPosition - Ikonka pozitsiyasi
 * @param {boolean} props.loading - Yuklash holati
 * @param {boolean} props.disabled - O'chirilgan holat
 * @param {boolean} props.fullWidth - To'liq kenglik
 * @param {string} props.className - Qo'shimcha sinflar
 * @param {Function} props.onClick - Bosilganda
 * @param {string} props.title - Tooltip matni
 * @param {React.ReactNode} props.children - Ichki kontent
 */
export function Button({
  variant = 'secondary',
  size = 'md',
  icon,
  iconPosition = 'left',
  iconSize,
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  onClick,
  title,
  type = 'button',
  children,
  style: extraStyle = {},
  ...props
}) {
  const isDisabled = disabled || loading;
  const isIconOnly = (size === 'icon' || size === 'iconSm' || size === 'iconLg') && !children;

  // Ikonka o'lchami
  const iconSizeMap = { sm: 14, md: 16, lg: 18, icon: 17, iconSm: 15, iconLg: 19 };
  const resolvedIconSize = iconSize || iconSizeMap[size] || 16;

  // Asosiy uslublar (Base styles)
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    fontFamily: 'var(--font-sans)',
    letterSpacing: '0.01em',
    transition: 'all var(--transition-fast)',
    textDecoration: 'none',
    userSelect: 'none',
    opacity: isDisabled ? 0.55 : 1,
    width: fullWidth ? '100%' : (isIconOnly ? BUTTON_STYLES.sizes[size]?.width : undefined),
    flexShrink: 0,
    position: 'relative',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    ...BUTTON_STYLES.sizes[size],
    ...BUTTON_STYLES.variants[variant],
    ...extraStyle,
  };

  // Hover holatlari CSS orqali boshqariladi (hover via CSS class)
  const handleMouseEnter = (e) => {
    if (isDisabled) return;
    const hoverStyle = BUTTON_STYLES.variants[`${variant}Hover`];
    if (hoverStyle) {
      Object.assign(e.currentTarget.style, hoverStyle);
    }
  };

  const handleMouseLeave = (e) => {
    if (isDisabled) return;
    const baseVarStyle = BUTTON_STYLES.variants[variant];
    // Asosiy uslubga qaytish
    e.currentTarget.style.background = baseVarStyle.background || '';
    e.currentTarget.style.boxShadow = baseVarStyle.boxShadow || '';
    e.currentTarget.style.transform = '';
    e.currentTarget.style.color = baseVarStyle.color || '';
    e.currentTarget.style.border = baseVarStyle.border || '';
  };

  return (
    <button
      type={type}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      title={title}
      aria-label={title || (isIconOnly ? icon : undefined)}
      aria-busy={loading}
      style={baseStyle}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {/* Yuklash animatsiyasi (Loading spinner) */}
      {loading && (
        <span
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'inherit',
            borderRadius: 'inherit',
          }}
        >
          <span
            style={{
              width: '16px',
              height: '16px',
              border: '2px solid rgba(255,255,255,0.3)',
              borderTopColor: 'currentColor',
              borderRadius: '50%',
              animation: 'spin 0.7s linear infinite',
            }}
          />
        </span>
      )}

      {/* Chap ikonka (Left icon) */}
      {icon && iconPosition === 'left' && !loading && (
        <Icon name={icon} size={resolvedIconSize} />
      )}

      {/* Matn (Text content) */}
      {children && (
        <span style={{ lineHeight: 1 }}>{children}</span>
      )}

      {/* O'ng ikonka (Right icon) */}
      {icon && iconPosition === 'right' && !loading && (
        <Icon name={icon} size={resolvedIconSize} />
      )}

      {/* Faqat ikonka (Icon only) */}
      {icon && !children && !loading && (
        <Icon name={icon} size={resolvedIconSize} />
      )}
    </button>
  );
}

export default Button;
