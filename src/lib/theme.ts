import { Platform, TextStyle } from 'react-native';

export const colors = {
  bg: '#F5F6F3',
  surface: '#FFFFFF',
  ink: '#12181F',
  inkSoft: '#4E5864',
  muted: '#8A929C',
  line: '#E6E8E4',
  brand: '#0F3D33',
  brandMid: '#1A6352',
  brandSoft: '#E4EFEA',
  brandOnDark: '#B9D9CC',
  positive: '#1D7A50',
  negative: '#B42318',
  pending: '#A15C07',
  pendingSoft: '#FBF1E2',
  disabled: '#C9CEC9',
} as const;

export const radius = { sm: 10, md: 14, lg: 20, xl: 24, pill: 999 } as const;
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;

export const fontFamily = Platform.select({
  web: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  default: undefined,
});

const base: TextStyle = { color: colors.ink, fontFamily };

export const type = {
  display: { ...base, fontSize: 40, fontWeight: '700', letterSpacing: -0.8, fontVariant: ['tabular-nums'] },
  title: { ...base, fontSize: 24, fontWeight: '700', letterSpacing: -0.4 },
  heading: { ...base, fontSize: 17, fontWeight: '600', letterSpacing: -0.2 },
  body: { ...base, fontSize: 16, fontWeight: '400' },
  bodyStrong: { ...base, fontSize: 16, fontWeight: '600' },
  small: { ...base, fontSize: 14, fontWeight: '400', color: colors.inkSoft },
  caption: { ...base, fontSize: 13, fontWeight: '500', color: colors.muted },
  label: { ...base, fontSize: 13, fontWeight: '600', color: colors.inkSoft, letterSpacing: 0.2 },
  money: { ...base, fontSize: 16, fontWeight: '600', fontVariant: ['tabular-nums'] },
} satisfies Record<string, TextStyle>;

export const MAX_WIDTH = 480;
