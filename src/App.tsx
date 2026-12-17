import { HashRouter, Route, Routes } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { ThemeModeProvider, useThemeMode } from '@/context/ThemeContext';
import { darkTheme, lightTheme } from '@/theme';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import { useScrollToTop } from '@/hooks/useScrollToTop';

function ThemedApp() {
  const { mode } = useThemeMode();
  useScrollToTop();

  return (
    <ThemeProvider theme={mode === 'dark' ? darkTheme : lightTheme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <ThemeModeProvider>
      <HashRouter>
        <ThemedApp />
      </HashRouter>
    </ThemeModeProvider>
  );
}
