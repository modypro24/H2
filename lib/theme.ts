export const colors = {
  // Primary gradient
  primary: '#6366f1',
  primaryLight: '#818cf8',
  primaryDark: '#4f46e5',

  // Accent
  secondary: '#8b5cf6',
  accent: '#ec4899',

  // Status colors
  success: '#10b981',
  successLight: '#d1fae5',
  error: '#ef4444',
  errorLight: '#fee2e2',
  warning: '#f59e0b',
  warningLight: '#fef3c7',
  info: '#3b82f6',

  // Social platforms
  facebook: '#1877f2',
  instagram: '#e4405f',
  tiktok: '#000000',
  whatsapp: '#25d366',

  // Neutral
  background: '#ffffff',
  surface: '#f9fafb',
  surfaceLight: '#f3f4f6',
  border: '#e5e7eb',
  borderLight: '#f3f4f6',

  // Text
  text: '#111827',
  textSecondary: '#6b7280',
  textLight: '#9ca3af',
  textPlaceholder: '#d1d5db',

  // Overlay & shadow
  overlay: 'rgba(0, 0, 0, 0.5)',
  shadowColor: '#000000',
};

export const darkColors = {
  // Primary gradient
  primary: '#818cf8',
  primaryLight: '#a5b4fc',
  primaryDark: '#6366f1',

  // Accent
  secondary: '#a78bfa',
  accent: '#f472b6',

  // Status colors
  success: '#34d399',
  successLight: '#064e3b',
  error: '#f87171',
  errorLight: '#7f1d1d',
  warning: '#fbbf24',
  warningLight: '#78350f',
  info: '#60a5fa',

  // Social platforms
  facebook: '#1877f2',
  instagram: '#e4405f',
  tiktok: '#ffffff',
  whatsapp: '#25d366',

  // Neutral
  background: '#111827',
  surface: '#1f2937',
  surfaceLight: '#374151',
  border: '#4b5563',
  borderLight: '#6b7280',

  // Text
  text: '#f3f4f6',
  textSecondary: '#d1d5db',
  textLight: '#9ca3af',
  textPlaceholder: '#6b7280',

  // Overlay & shadow
  overlay: 'rgba(0, 0, 0, 0.8)',
  shadowColor: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: '800' as const, lineHeight: 40 },
  h2: { fontSize: 28, fontWeight: '700' as const, lineHeight: 36 },
  h3: { fontSize: 20, fontWeight: '600' as const, lineHeight: 28 },
  h4: { fontSize: 18, fontWeight: '600' as const, lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  bodyMedium: { fontSize: 16, fontWeight: '500' as const, lineHeight: 24 },
  bodyBold: { fontSize: 16, fontWeight: '600' as const, lineHeight: 24 },
  small: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  smallMedium: { fontSize: 14, fontWeight: '500' as const, lineHeight: 20 },
  xs: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
  xsMedium: { fontSize: 12, fontWeight: '500' as const, lineHeight: 16 },
};

export const borderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
};

export const shadows = {
  xs: {
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};