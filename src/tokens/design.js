export const colors = {
  primary: '#2563EB',
  primaryLight: '#EFF6FF',
  primaryDark: '#1D4ED8',
  accent: '#0EA5E9',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  text: {
    primary: '#0F172A',
    secondary: '#64748B',
    muted: '#94A3B8',
    inverse: '#FFFFFF',
  },
  bg: {
    base: '#F8FAFC',
    surface: '#FFFFFF',
    elevated: '#F1F5F9',
    overlay: 'rgba(15, 23, 42, 0.5)',
  },
  border: {
    default: '#E2E8F0',
    subtle: '#F1F5F9',
    focus: '#2563EB',
  },
}

export const shadows = {
  sm: '0 1px 3px rgba(15,23,42,0.06), 0 1px 2px rgba(15,23,42,0.04)',
  md: '0 4px 12px rgba(15,23,42,0.08), 0 2px 6px rgba(15,23,42,0.04)',
  lg: '0 10px 30px rgba(15,23,42,0.10), 0 4px 12px rgba(15,23,42,0.06)',
  xl: '0 20px 50px rgba(15,23,42,0.14), 0 8px 20px rgba(15,23,42,0.08)',
  card: '0 2px 8px rgba(15,23,42,0.06), 0 0 0 1px rgba(15,23,42,0.04)',
  cardHover: '0 12px 32px rgba(37,99,235,0.12), 0 2px 8px rgba(15,23,42,0.06)',
}

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
}

export const radius = {
  sm: '6px',
  md: '10px',
  lg: '16px',
  xl: '24px',
  full: '9999px',
}

export const typography = {
  fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
  size: {
    xs: '11px',
    sm: '13px',
    base: '14px',
    md: '16px',
    lg: '18px',
    xl: '22px',
    '2xl': '28px',
    '3xl': '36px',
  },
  weight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
}

export const transitions = {
  fast: '150ms cubic-bezier(0.4,0,0.2,1)',
  base: '250ms cubic-bezier(0.4,0,0.2,1)',
  slow: '400ms cubic-bezier(0.4,0,0.2,1)',
  spring: { type: 'spring', stiffness: 300, damping: 24 },
  springGentle: { type: 'spring', stiffness: 200, damping: 20 },
}
