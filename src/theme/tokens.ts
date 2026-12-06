/**
 * Centralized design tokens for the Haribabu portfolio.
 * Colors, radii, shadows, spacing, and animation timings live here so the
 * whole UI shares a single visual identity.
 */

export const brand = {
  primary: '#7C5CFC', // indigo-violet
  primaryDark: '#5B3DF5',
  secondary: '#22D3EE', // cyan
  accent: '#A855F7', // purple
  mint: '#2DD4BF',
  coral: '#FF7A59',
};

/** Gradient used for hero glow, buttons, and highlight text. */
export const gradients = {
  primary: `linear-gradient(135deg, ${brand.primary} 0%, ${brand.secondary} 100%)`,
  violet: `linear-gradient(135deg, ${brand.primary} 0%, ${brand.accent} 100%)`,
  hero: `radial-gradient(circle at 20% 20%, rgba(124,92,252,0.35), transparent 45%),
         radial-gradient(circle at 80% 30%, rgba(34,211,238,0.28), transparent 45%),
         radial-gradient(circle at 50% 80%, rgba(168,85,247,0.22), transparent 50%)`,
};

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const shadows = {
  soft: '0 8px 30px rgba(0,0,0,0.12)',
  glow: '0 10px 40px rgba(124,92,252,0.25)',
  card: '0 4px 24px rgba(0,0,0,0.08)',
};

export const motion = {
  fast: 0.25,
  base: 0.45,
  slow: 0.7,
  spring: { type: 'spring', stiffness: 120, damping: 18 } as const,
};

export const breakpoints = {
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
};

/** Glassmorphism surface helpers (applied via sx). */
export const glass = (mode: 'light' | 'dark') => ({
  light: {
    background: 'rgba(255,255,255,0.65)',
    border: '1px solid rgba(255,255,255,0.7)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  },
  dark: {
    background: 'rgba(22,24,33,0.55)',
    border: '1px solid rgba(255,255,255,0.08)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  },
}[mode]);
