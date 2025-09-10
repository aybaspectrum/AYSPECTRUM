// Central design system tokens & helpers
// Provides typed access to CSS variable driven theme + utility helpers.

export const colorTokens = {
  background: 'hsl(var(--background))',
  foreground: 'hsl(var(--foreground))',
  primary: 'hsl(var(--primary))',
  primaryFg: 'hsl(var(--primary-foreground))',
  secondary: 'hsl(var(--secondary))',
  secondaryFg: 'hsl(var(--secondary-foreground))',
  accent: 'hsl(var(--accent))',
  accentFg: 'hsl(var(--accent-foreground))',
  muted: 'hsl(var(--muted))',
  mutedFg: 'hsl(var(--muted-foreground))',
  destructive: 'hsl(var(--destructive))',
  destructiveFg: 'hsl(var(--destructive-foreground))',
  border: 'hsl(var(--border))',
  input: 'hsl(var(--input))',
  ring: 'hsl(var(--ring))',
  success: 'hsl(var(--success))',
  warning: 'hsl(var(--warning))',
  info: 'hsl(var(--info))',
  spectrum: {
    red: 'hsl(var(--spectrum-red))',
    orange: 'hsl(var(--spectrum-orange))',
    yellow: 'hsl(var(--spectrum-yellow))',
    green: 'hsl(var(--spectrum-green))',
    cyan: 'hsl(var(--spectrum-cyan))',
    blue: 'hsl(var(--spectrum-blue))',
    purple: 'hsl(var(--spectrum-purple))',
    pink: 'hsl(var(--spectrum-pink))',
  }
} as const;

export const radius = {
  base: 'var(--radius)',
  lg: 'var(--radius)',
  md: 'calc(var(--radius) - 2px)',
  sm: 'calc(var(--radius) - 4px)'
} as const;

export const shadows = {
  neonCyan: '0 0 8px hsl(var(--spectrum-cyan) / 0.6),0 0 16px hsl(var(--spectrum-cyan) / 0.4)',
  neonPurple: '0 0 8px hsl(var(--spectrum-purple) / 0.6),0 0 16px hsl(var(--spectrum-purple) / 0.4)',
  glass: '0 8px 32px 0 rgba(0,0,0,0.55),0 0 0 1px hsl(var(--spectrum-cyan) / 0.15)'
} as const;

export const gradients = {
  spectrum: `linear-gradient(135deg,
    hsl(var(--spectrum-red)) 0%,
    hsl(var(--spectrum-orange)) 12.5%,
    hsl(var(--spectrum-yellow)) 25%,
    hsl(var(--spectrum-green)) 37.5%,
    hsl(var(--spectrum-cyan)) 50%,
    hsl(var(--spectrum-blue)) 62.5%,
    hsl(var(--spectrum-purple)) 75%,
    hsl(var(--spectrum-pink)) 87.5%,
    hsl(var(--spectrum-red)) 100%)`,
  holographic: `linear-gradient(120deg,
    hsl(var(--spectrum-cyan) / .35),
    hsl(var(--spectrum-purple) / .35),
    hsl(var(--spectrum-pink) / .35))`,
  pulse: `radial-gradient(circle at 30% 30%, hsl(var(--spectrum-cyan) / .25), transparent 70%)`
} as const;

export type ThemeMode = 'light' | 'dark';

export const adaptiveGradient = (mode: ThemeMode) =>
  mode === 'dark'
    ? 'linear-gradient(135deg, hsl(var(--spectrum-cyan) / .15), hsl(var(--spectrum-purple) / .15))'
    : 'linear-gradient(135deg, hsl(var(--spectrum-cyan) / .35), hsl(var(--spectrum-purple) / .35))';

// Motion preference helper
export const isReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Utility to build translucent surfaces
export const surface = (accent: keyof typeof colorTokens.spectrum = 'cyan', opacity = 0.12) => {
  const base = colorTokens.spectrum[accent];
  return `linear-gradient(135deg, ${base.replace(')', ` / ${opacity})`)}, transparent)`;
};

export const tokens = {
  colors: colorTokens,
  radius,
  shadows,
  gradients,
  adaptiveGradient,
  surface
};

export type DesignTokens = typeof tokens;
