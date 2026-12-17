import { Box, IconButton, Tooltip, useTheme } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import { DarkMode, LightMode } from '@mui/icons-material';
import { useThemeMode } from '@/context/ThemeContext';

export default function ThemeToggle() {
  const { mode, toggle } = useThemeMode();
  const theme = useTheme();
  const isDark = mode === 'dark';

  return (
    <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'} arrow>
      <IconButton
        onClick={toggle}
        aria-label="Toggle color theme"
        sx={{
          width: 42,
          height: 42,
          borderRadius: '50%',
          border: '1px solid',
          borderColor: 'divider',
          background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(10,11,16,0.03)',
          overflow: 'hidden',
          '&:hover': { borderColor: 'primary.main' },
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isDark ? 'moon' : 'sun'}
            initial={{ y: -20, opacity: 0, rotate: -90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 20, opacity: 0, rotate: 90 }}
            transition={{ duration: 0.25 }}
          >
            <Box sx={{ display: 'flex', color: isDark ? '#FFD66B' : '#FFA726' }}>
              {isDark ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" />}
            </Box>
          </motion.div>
        </AnimatePresence>
      </IconButton>
    </Tooltip>
  );
}
