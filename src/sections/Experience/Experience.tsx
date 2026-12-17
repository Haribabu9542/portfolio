import { Box, Chip, Paper, Stack, Typography, useTheme } from '@mui/material';
import { LocationOn, WorkOutline, CheckCircle, EmojiEvents } from '@mui/icons-material';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/common/SectionTitle';
import { experiences } from '@/data/experience';
import { fadeUp, staggerContainer } from '@/utils/motion';

export default function Experience() {
  const theme = useTheme();

  return (
    <Box id="experience" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="Experience"
        title="My professional journey"
        description="Roles where I turned engineering into measurable business impact."
      />

      <Box sx={{ position: 'relative', maxWidth: 920, mx: 'auto', pl: { xs: 40, md: 0 } }}>
        {/* Vertical line */}
        <Box
          sx={{
            position: 'absolute',
            left: { xs: 14, md: '50%' },
            top: 0,
            bottom: 0,
            width: 2,
            transform: { md: 'translateX(-50%)' },
            background: 'linear-gradient(180deg, #7C5CFC, #22D3EE)',
            opacity: 0.4,
          }}
        />

        <motion.div variants={staggerContainer(0.15)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                variants={fadeUp}
                style={{ position: 'relative', marginBottom: 40, width: '100%' }}
              >
                {/* Node */}
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: 6, md: '50%' },
                    top: 24,
                    transform: { md: 'translateX(-50%)' },
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #7C5CFC, #22D3EE)',
                    border: '3px solid',
                    borderColor: theme.palette.background.default,
                    boxShadow: '0 0 0 4px rgba(124,92,252,0.2)',
                    zIndex: 1,
                  }}
                />

                <Paper
                  elevation={0}
                  sx={{
                    width: { xs: '100%', md: 'calc(50% - 32px)' },
                    ml: isLeft ? undefined : { md: 'auto' },
                    p: { xs: 2.5, md: 3 },
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : '#fff',
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                    '&:hover': { borderColor: 'primary.main', boxShadow: '0 14px 40px rgba(8,10,20,0.22)' },
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between" flexWrap="wrap">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                          borderRadius: 2,
                          display: 'grid',
                          placeItems: 'center',
                          color: 'primary.main',
                          background: theme.palette.mode === 'dark' ? 'rgba(124,92,252,0.14)' : 'rgba(124,92,252,0.10)',
                        }}
                      >
                        <WorkOutline fontSize="small" />
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ fontWeight: 700, fontSize: 16 }}>{exp.role}</Typography>
                        <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                          {exp.company}
                        </Typography>
                      </Box>
                    </Stack>
                    {exp.current && (
                      <Chip
                        label="Current"
                        size="small"
                        sx={{ bgcolor: 'rgba(45,212,191,0.15)', color: '#2DD4BF', fontWeight: 700, height: 24 }}
                      />
                    )}
                  </Stack>

                  <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ gap: 1, mt: 1.5 }}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <LocationOn sx={{ fontSize: 15, color: 'text.secondary' }} />
                      <Typography variant="caption" color="text.secondary">
                        {exp.location}
                      </Typography>
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      · {exp.duration}
                    </Typography>
                  </Stack>

                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>
                    {exp.summary}
                  </Typography>

                  <Stack spacing={0.8} sx={{ mt: 2 }}>
                    {exp.responsibilities.slice(0, 5).map((r) => (
                      <Stack key={r} direction="row" spacing={1} alignItems="flex-start">
                        <CheckCircle sx={{ fontSize: 17, color: 'primary.main', mt: 0.3, flexShrink: 0 }} />
                        <Typography variant="body2" color="text.secondary">
                          {r}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>

                  {exp.achievements.length > 0 && (
                    <Box sx={{ mt: 2, p: 1.5, borderRadius: 2, background: 'rgba(124,92,252,0.08)' }}>
                      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.8 }}>
                        <EmojiEvents sx={{ fontSize: 16, color: 'warning.main' }} />
                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '0.1em' }}>
                          KEY ACHIEVEMENTS
                        </Typography>
                      </Stack>
                      <Stack spacing={0.5}>
                        {exp.achievements.map((a) => (
                          <Typography key={a} variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                            • {a}
                          </Typography>
                        ))}
                      </Stack>
                    </Box>
                  )}

                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 0.8, mt: 2 }}>
                    {exp.technologies.map((t) => (
                      <Chip key={t} label={t} size="small" variant="outlined" sx={{ fontSize: 11, borderColor: 'divider', color: 'text.secondary' }} />
                    ))}
                  </Stack>
                </Paper>
              </motion.div>
            );
          })}
        </motion.div>
      </Box>
    </Box>
  );
}
