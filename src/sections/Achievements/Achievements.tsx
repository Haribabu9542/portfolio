import { Box, Chip, Grid, Paper, Stack, Typography, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/common/SectionTitle';
import Reveal from '@/components/common/Reveal';
import { achievements } from '@/data/achievements';
import { fadeUp, staggerContainer } from '@/utils/motion';

export default function Achievements() {
  const theme = useTheme();

  return (
    <Box id="achievements" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="Achievements"
        title="Impact, measured"
        description="Concrete outcomes from my work — efficiency, security, performance, and community."
      />

      <motion.div variants={staggerContainer(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
        <Grid container spacing={3}>
          {achievements.map((a) => (
            <Grid item xs={12} sm={6} md={4} key={a.id}>
              <motion.div variants={fadeUp} style={{ height: '100%' }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: '100%',
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : '#fff',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'border-color 0.3s ease, transform 0.3s ease',
                    '&:hover': { borderColor: 'primary.main', transform: 'translateY(-6px)' },
                  }}
                >
                  {/* decorative gradient glow */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -40,
                      right: -40,
                      width: 120,
                      height: 120,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #7C5CFC, #22D3EE)',
                      opacity: 0.12,
                      filter: 'blur(20px)',
                    }}
                  />
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2, position: 'relative' }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2,
                        display: 'grid',
                        placeItems: 'center',
                        color: 'primary.main',
                        background: theme.palette.mode === 'dark' ? 'rgba(124,92,252,0.14)' : 'rgba(124,92,252,0.10)',
                      }}
                    >
                      {a.icon}
                    </Box>
                    <Chip
                      label={a.category}
                      size="small"
                      sx={{ ml: 'auto', height: 22, fontSize: 11, bgcolor: 'rgba(34,211,238,0.12)', color: 'secondary.main', fontWeight: 700 }}
                    />
                  </Stack>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      fontSize: '2.4rem',
                      lineHeight: 1,
                      backgroundImage: 'linear-gradient(135deg, #7C5CFC, #22D3EE)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    {a.metric}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mt: 0.8 }}>
                    {a.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {a.description}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
}
