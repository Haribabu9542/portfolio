import { Box, Button, Container, Stack, Typography, useTheme } from '@mui/material';
import { ArrowDownward, CloudDownload, GitHub, LinkedIn, Mail, Star } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AnimatedBackground from '@/components/AnimatedBackground/AnimatedBackground';
import { profile } from '@/data/profile';
import avatar from '@/avatar.png';

const rotating = profile.expertise;

function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % rotating.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <Box
      component="span"
      sx={{
        position: 'relative',
        display: 'inline-flex',
        height: '1.2em',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        color: 'primary.main',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={rotating[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', left: 0, whiteSpace: 'nowrap', fontWeight: 700 }}
        >
          {rotating[index]}
        </motion.span>
      </AnimatePresence>
    </Box>
  );
}

export default function Hero() {
  const theme = useTheme();

  return (
    <Box
      id="home"
      component="section"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 12, md: 14 },
        pb: 8,
        overflow: 'hidden',
      }}
    >
      <AnimatedBackground />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ maxWidth: 880, mx: 'auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              alignItems="center"
              sx={{
                display: 'inline-flex',
                px: 2,
                py: 0.8,
                mb: 3,
                borderRadius: 999,
                border: '1px solid',
                borderColor: 'divider',
                background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(10,11,16,0.03)',
              }}
            >
              <Star sx={{ color: '#FFD66B', fontSize: 18 }} />
              <Typography variant="caption" sx={{ fontWeight: 600, letterSpacing: '0.04em' }}>
                {profile.yearsOfExperience}+ Years · Java Full Stack Developer
              </Typography>
            </Stack>
          </motion.div>

          {/* Avatar */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}
          >
            <Box
              sx={{
                position: 'relative',
                width: { xs: 96, md: 116 },
                height: { xs: 96, md: 116 },
                borderRadius: '50%',
                p: '3px',
                background: 'linear-gradient(135deg, #7C5CFC, #22D3EE)',
                boxShadow: '0 12px 40px rgba(124,92,252,0.45)',
              }}
            >
              <Box
                component="img"
                src={avatar}
                alt={profile.name}
                sx={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', bgcolor: '#222' }}
              />
            </Box>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', sm: '3.4rem', md: '4.2rem' } }}>
              Hi, I'm {profile.firstName}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                mt: 1,
                fontWeight: 700,
                fontSize: { xs: '1.3rem', md: '1.9rem' },
                color: 'text.secondary',
              }}
            >
              I build <RotatingWord /> with Java & React
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <Typography
              variant="subtitle1"
              color="text.secondary"
              sx={{ mt: 3, maxWidth: 620, mx: 'auto', fontSize: { xs: '1rem', md: '1.12rem' } }}
            >
              {profile.tagline}
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              justifyContent="center"
              sx={{ mt: 4 }}
            >
              <Button variant="contained" size="large" href="#projects" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                View Projects
              </Button>
              <Button variant="outlined" size="large" startIcon={<CloudDownload />} href={profile.resumeUrl} download>
                Download Resume
              </Button>
              <Button
                variant="text"
                size="large"
                startIcon={<Mail />}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact Me
              </Button>
            </Stack>

            <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ mt: 3 }}>
              <Button
                component="a"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<GitHub />}
                sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
              >
                GitHub
              </Button>
              <Button
                component="a"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<LinkedIn />}
                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
              >
                LinkedIn
              </Button>
            </Stack>
          </motion.div>
        </Box>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)' }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDownward sx={{ color: 'text.secondary' }} />
        </motion.div>
      </motion.div>
    </Box>
  );
}
