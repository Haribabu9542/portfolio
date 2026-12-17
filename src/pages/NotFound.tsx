import { Box, Button, Container, Typography } from '@mui/material';
import { ArrowBack, GitHub } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'radial-gradient(circle at 50% 0%, rgba(124,92,252,0.18), transparent 55%)',
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '6rem', md: '9rem' },
              fontWeight: 800,
              lineHeight: 1,
              backgroundImage: 'linear-gradient(135deg, #7C5CFC, #22D3EE)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            404
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
            Page not found
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, mb: 4 }}>
            The page you're looking for doesn't exist or has been moved. Let's get you back to safety.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="contained" size="large" startIcon={<ArrowBack />} onClick={() => navigate('/')}>
              Back to Home
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<GitHub />}
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit GitHub
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
