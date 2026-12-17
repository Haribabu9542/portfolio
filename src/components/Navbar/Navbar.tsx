import { useEffect, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  useScrollTrigger,
  useTheme,
} from '@mui/material';
import { GitHub as GitHubIcon, LinkedIn as LinkedInIcon, Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { navItems, profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Navbar() {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 24 });

  const active = useActiveSection(navItems.map((n) => n.id));

  useEffect(() => setMounted(true), []);

  const logoGradient = 'linear-gradient(135deg, #7C5CFC 0%, #22D3EE 100%)';

  const navButton = (id: string, label: string) => {
    const isActive = active === id;
    return (
      <Button
        key={id}
        onClick={() => {
          scrollToId(id);
          setOpen(false);
        }}
        sx={{
          position: 'relative',
          color: isActive ? 'text.primary' : 'text.secondary',
          fontWeight: isActive ? 700 : 500,
          px: 1.5,
          py: 0.6,
          fontSize: 14.5,
          '&:hover': { color: 'text.primary', background: 'transparent' },
        }}
      >
        {label}
        {isActive && (
          <motion.span
            layoutId="nav-underline"
            style={{
              position: 'absolute',
              left: 10,
              right: 10,
              bottom: 2,
              height: 2,
              borderRadius: 2,
              background: logoGradient,
            }}
          />
        )}
      </Button>
    );
  };

  const barBg =
    theme.palette.mode === 'dark'
      ? scrolled
        ? 'rgba(10,11,16,0.72)'
        : 'transparent'
      : scrolled
        ? 'rgba(255,255,255,0.78)'
        : 'transparent';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: barBg,
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid' : '1px solid transparent',
        borderColor: 'divider',
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease',
        zIndex: (t) => t.zIndex.appBar,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 } }}>
          {/* Logo */}
          <Box
            component="button"
            onClick={() => scrollToId('home')}
            aria-label="Back to top"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              p: 0,
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '12px',
                background: logoGradient,
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
                fontWeight: 800,
                fontSize: 16,
                boxShadow: '0 6px 18px rgba(124,92,252,0.45)',
              }}
            >
              {profile.shortName.charAt(0)}
            </Box>
            <Box sx={{ textAlign: 'left', lineHeight: 1 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 15, color: 'text.primary', letterSpacing: '-0.01em' }}>
                {profile.firstName}
              </Typography>
              <Typography sx={{ fontSize: 11, color: 'text.secondary', letterSpacing: '0.04em' }}>
                {profile.title}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop nav */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }}
          >
            {mounted && navItems.map((n) => navButton(n.id, n.label))}
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <IconButton
                component="a"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                size="small"
                sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
              <IconButton
                component="a"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                size="small"
                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
            </Stack>
            <ThemeToggle />
            <IconButton
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              sx={{ display: { xs: 'flex', md: 'none' }, color: 'text.primary' }}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: theme.palette.mode === 'dark' ? '#0d0f16' : '#ffffff',
            p: 2,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography fontWeight={700}>Menu</Typography>
          <IconButton onClick={() => setOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Box>
        <Stack spacing={0.5}>
          {navItems.map((n) => (
            <Button
              key={n.id}
              onClick={() => {
                scrollToId(n.id);
                setOpen(false);
              }}
              sx={{
                justifyContent: 'flex-start',
                color: active === n.id ? 'primary.main' : 'text.primary',
                fontWeight: active === n.id ? 700 : 500,
              }}
            >
              {n.label}
            </Button>
          ))}
        </Stack>
        <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
          <Button fullWidth variant="outlined" startIcon={<GitHubIcon />} href={profile.github} target="_blank">
            GitHub
          </Button>
          <Button fullWidth variant="contained" startIcon={<LinkedInIcon />} href={profile.linkedin} target="_blank">
            LinkedIn
          </Button>
        </Stack>
      </Drawer>
    </AppBar>
  );
}
