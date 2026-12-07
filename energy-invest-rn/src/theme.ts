import { Platform, TextStyle, ViewStyle } from 'react-native';

export const colors = {
  background: '#0d0f0e',
  surface: '#151a17',
  surfaceRaised: '#1b2a22',
  textPrimary: '#f2f4f1',
  textMuted: '#8e9a92',
  accent: '#9be3a6',
  onAccent: '#0b1a10',
  gold: '#f2c14e',
  border: '#2a352e',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;
export const radius = { sm: 6, md: 10, lg: 14, pill: 999 } as const;

export const typography = {
  caption: { fontSize: 10, color: colors.textMuted } as TextStyle,
  small: { fontSize: 12, color: colors.textPrimary } as TextStyle,
  body: { fontSize: 14, color: colors.textPrimary } as TextStyle,
  title: { fontSize: 17, fontWeight: '700', color: colors.textPrimary } as TextStyle,
  display: { fontSize: 26, fontWeight: '700', color: colors.textPrimary } as TextStyle,
};

export const shadows = {
  card: Platform.select<ViewStyle>({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 10 },
    android: { elevation: 8 },
    default: {},
  }) as ViewStyle,
};

export const theme = { colors, spacing, radius, typography, shadows };
export type Theme = typeof theme;
