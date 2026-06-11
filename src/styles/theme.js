/**
 * XORAZM AI — Dizayn tizimi (Design System)
 * Barcha rang va o'lcham tokenlari shu yerda markazlashtirilgan
 */

export const colors = {
  // Asosiy oltin ranglar (Primary Gold Palette)
  gold: {
    primary: '#D4A017',
    premium: '#F4C430',
    dark: '#8B6914',
    light: '#E8C547',
    muted: '#C49A0A',
    gradient: 'linear-gradient(135deg, #D4A017 0%, #B8860B 100%)',
    gradientLight: 'linear-gradient(135deg, #F4C430 0%, #D4A017 100%)',
    gradientShimmer: 'linear-gradient(90deg, #D4A017 0%, #F4C430 50%, #D4A017 100%)',
  },

  // Fon ranglari (Background Colors)
  bg: {
    ivory: '#FFFDF7',
    luxury: '#FAF9F6',
    sidebar: '#F5F3EE',
    card: '#FFFFFF',
    overlay: 'rgba(26, 26, 26, 0.55)',
    goldTint: 'rgba(212, 160, 23, 0.06)',
    goldTintHover: 'rgba(212, 160, 23, 0.12)',
    goldTintActive: 'rgba(212, 160, 23, 0.16)',
  },

  // Matn ranglari (Text Colors)
  text: {
    primary: '#1A1A1A',
    secondary: '#4A4A4A',
    muted: '#888888',
    inverse: '#FFFDF7',
    gold: '#D4A017',
    goldDark: '#8B6914',
  },

  // Chegara ranglari (Border Colors)
  border: {
    light: '#E8E0C8',
    medium: '#D4C89A',
    gold: '#D4A017',
    goldLight: '#E8D9A0',
    focus: '#D4A017',
  },

  // Holat ranglari (State Colors)
  state: {
    success: '#10B981',
    successLight: 'rgba(16, 185, 129, 0.12)',
    error: '#EF4444',
    errorLight: 'rgba(239, 68, 68, 0.12)',
    warning: '#F59E0B',
    warningLight: 'rgba(245, 158, 11, 0.12)',
    info: '#3B82F6',
  },

  // Soya ranglari (Shadow Colors)
  shadow: {
    gold: 'rgba(212, 160, 23, 0.25)',
    goldStrong: 'rgba(212, 160, 23, 0.45)',
    dark: 'rgba(26, 26, 26, 0.12)',
    darkStrong: 'rgba(26, 26, 26, 0.22)',
  },
};

export const typography = {
  // Shrift oilasi (Font Families)
  family: {
    sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', 'Palatino Linotype', serif",
    mono: "'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', Menlo, Monaco, Consolas, monospace",
  },

  // Shrift o'lchamlari (Font Sizes)
  size: {
    xs: '11px',
    sm: '12px',
    base: '14px',
    md: '15px',
    lg: '16px',
    xl: '18px',
    '2xl': '22px',
    '3xl': '28px',
    '4xl': '36px',
  },

  // Shrift og'irliklari (Font Weights)
  weight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },

  // Qator balandliklari (Line Heights)
  leading: {
    tight: '1.25',
    snug: '1.4',
    normal: '1.6',
    relaxed: '1.75',
  },

  // Harf oralig'i (Letter Spacing)
  tracking: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.05em',
    wider: '0.1em',
    widest: '0.15em',
  },
};

export const spacing = {
  0: '0',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  10: '40px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
};

export const radii = {
  sm: '8px',
  md: '14px',
  lg: '20px',
  xl: '24px',
  '2xl': '32px',
  full: '9999px',
  // Xabar radiuslari (Message bubble radii)
  userMsg: '22px 22px 6px 22px',
  aiMsg: '6px 22px 22px 22px',
};

export const shadows = {
  sm: '0 1px 3px rgba(26, 26, 26, 0.08)',
  md: '0 4px 16px rgba(26, 26, 26, 0.10)',
  lg: '0 8px 32px rgba(26, 26, 26, 0.14)',
  xl: '0 16px 48px rgba(26, 26, 26, 0.18)',
  gold: '0 4px 16px rgba(212, 160, 23, 0.25)',
  goldLg: '0 8px 32px rgba(212, 160, 23, 0.35)',
  goldHover: '0 8px 24px rgba(212, 160, 23, 0.40)',
  insetGold: 'inset 0 1px 0 rgba(244, 196, 48, 0.3)',
};

export const transitions = {
  fast: '150ms cubic-bezier(0.16, 1, 0.3, 1)',
  base: '250ms cubic-bezier(0.16, 1, 0.3, 1)',
  slow: '350ms cubic-bezier(0.16, 1, 0.3, 1)',
  sidebar: '300ms cubic-bezier(0.16, 1, 0.3, 1)',
  spring: '500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
};

export const layout = {
  sidebarExpanded: '290px',
  sidebarCollapsed: '76px',
  headerHeight: '64px',
  inputAreaMaxHeight: '200px',
  maxContentWidth: '820px',
  mobileBreakpoint: '768px',
};

export const zIndex = {
  base: 1,
  raised: 10,
  dropdown: 100,
  overlay: 200,
  sidebar: 300,
  modal: 400,
  toast: 500,
};

// CSS o'zgaruvchilari yaratuvchi funksiya (CSS Variables Generator)
export function generateCSSVariables() {
  return `
    --color-gold-primary: ${colors.gold.primary};
    --color-gold-premium: ${colors.gold.premium};
    --color-gold-dark: ${colors.gold.dark};
    --color-gold-light: ${colors.gold.light};
    --color-gold-muted: ${colors.gold.muted};
    --color-gold-gradient: ${colors.gold.gradient};
    --color-gold-gradient-light: ${colors.gold.gradientLight};

    --color-bg-ivory: ${colors.bg.ivory};
    --color-bg-luxury: ${colors.bg.luxury};
    --color-bg-sidebar: ${colors.bg.sidebar};
    --color-bg-card: ${colors.bg.card};
    --color-bg-overlay: ${colors.bg.overlay};
    --color-bg-gold-tint: ${colors.bg.goldTint};
    --color-bg-gold-tint-hover: ${colors.bg.goldTintHover};
    --color-bg-gold-tint-active: ${colors.bg.goldTintActive};

    --color-text-primary: ${colors.text.primary};
    --color-text-secondary: ${colors.text.secondary};
    --color-text-muted: ${colors.text.muted};
    --color-text-inverse: ${colors.text.inverse};
    --color-text-gold: ${colors.text.gold};
    --color-text-gold-dark: ${colors.text.goldDark};

    --color-border-light: ${colors.border.light};
    --color-border-medium: ${colors.border.medium};
    --color-border-gold: ${colors.border.gold};
    --color-border-gold-light: ${colors.border.goldLight};
    --color-border-focus: ${colors.border.focus};

    --color-success: ${colors.state.success};
    --color-success-light: ${colors.state.successLight};
    --color-error: ${colors.state.error};
    --color-error-light: ${colors.state.errorLight};
    --color-warning: ${colors.state.warning};
    --color-info: ${colors.state.info};

    --shadow-sm: ${shadows.sm};
    --shadow-md: ${shadows.md};
    --shadow-lg: ${shadows.lg};
    --shadow-xl: ${shadows.xl};
    --shadow-gold: ${shadows.gold};
    --shadow-gold-lg: ${shadows.goldLg};
    --shadow-gold-hover: ${shadows.goldHover};

    --radius-sm: ${radii.sm};
    --radius-md: ${radii.md};
    --radius-lg: ${radii.lg};
    --radius-xl: ${radii.xl};
    --radius-full: ${radii.full};
    --radius-user-msg: ${radii.userMsg};
    --radius-ai-msg: ${radii.aiMsg};

    --font-sans: ${typography.family.sans};
    --font-serif: ${typography.family.serif};
    --font-mono: ${typography.family.mono};

    --transition-fast: ${transitions.fast};
    --transition-base: ${transitions.base};
    --transition-slow: ${transitions.slow};
    --transition-sidebar: ${transitions.sidebar};
    --transition-spring: ${transitions.spring};

    --sidebar-expanded: ${layout.sidebarExpanded};
    --sidebar-collapsed: ${layout.sidebarCollapsed};
    --header-height: ${layout.headerHeight};
    --input-max-height: ${layout.inputAreaMaxHeight};
    --max-content-width: ${layout.maxContentWidth};

    --z-base: ${zIndex.base};
    --z-raised: ${zIndex.raised};
    --z-dropdown: ${zIndex.dropdown};
    --z-overlay: ${zIndex.overlay};
    --z-sidebar: ${zIndex.sidebar};
    --z-modal: ${zIndex.modal};
    --z-toast: ${zIndex.toast};
  `;
}

export default {
  colors,
  typography,
  spacing,
  radii,
  shadows,
  transitions,
  layout,
  zIndex,
};
