import { createTheme, responsiveFontSizes, type Theme } from '@mui/material/styles';
import { brand } from './tokens';

const buildTheme = (mode: 'light' | 'dark'): Theme => {
  const palette =
    mode === 'dark'
      ? {
          mode: 'dark' as const,
          background: {
            default: '#0A0B10',
            paper: '#12141C',
          },
          text: {
            primary: '#E8EAF0',
            secondary: '#9AA0AE',
          },
          divider: 'rgba(255,255,255,0.08)',
        }
      : {
          mode: 'light' as const,
          background: {
            default: '#F6F7FB',
            paper: '#FFFFFF',
          },
          text: {
            primary: '#0E1018',
            secondary: '#5A6072',
          },
          divider: 'rgba(10,11,16,0.08)',
        };

  let theme = createTheme({
    palette: {
      ...palette,
      primary: { main: brand.primary, dark: brand.primaryDark, contrastText: '#fff' },
      secondary: { main: brand.secondary, contrastText: '#04121a' },
      success: { main: '#2DD4BF' },
      error: { main: '#F87171' },
      warning: { main: brand.coral },
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05 },
      h2: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 },
      h3: { fontWeight: 700, letterSpacing: '-0.01em' },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      subtitle1: { lineHeight: 1.7 },
      subtitle2: { fontWeight: 600, letterSpacing: '0.02em' },
      button: { textTransform: 'none', fontWeight: 600 },
      body1: { lineHeight: 1.75 },
      body2: { lineHeight: 1.7 },
      caption: { letterSpacing: '0.08em' },
      overline: { letterSpacing: '0.18em', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 999, paddingInline: 22, paddingBlock: 11, fontSize: 15 },
          containedPrimary: {
            background: `linear-gradient(135deg, ${brand.primary} 0%, ${brand.secondary} 100%)`,
            color: '#fff',
            '&:hover': { boxShadow: '0 10px 30px rgba(124,92,252,0.45)' },
          },
          outlinedPrimary: {
            borderColor: 'rgba(124,92,252,0.5)',
            '&:hover': { borderColor: brand.primary, background: 'rgba(124,92,252,0.08)' },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
          outlined: { borderColor: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(10,11,16,0.08)' },
        },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 600, borderRadius: 8 } },
      },
      MuiLink: {
        defaultProps: { underline: 'none' },
        styleOverrides: { root: { cursor: 'pointer' } },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            background: mode === 'dark' ? 'rgba(20,22,30,0.95)' : 'rgba(14,16,24,0.95)',
            color: '#fff',
            borderRadius: 8,
            fontSize: 12,
            padding: '6px 10px',
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          '*': { scrollbarWidth: 'thin' },
          'html, body': { scrollBehavior: 'smooth', scrollPaddingTop: 84 },
          '::selection': { background: 'rgba(124,92,252,0.35)' },
          'a, button, [tabindex]': { outline: 'none' },
        },
      },
    },
  });

  theme = responsiveFontSizes(theme, { factor: 2.2 });
  return theme;
};

export const lightTheme = buildTheme('light');
export const darkTheme = buildTheme('dark');
export { buildTheme };
