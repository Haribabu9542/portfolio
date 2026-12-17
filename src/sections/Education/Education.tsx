import { Box, Chip, Divider, Grid, Paper, Stack, Typography, useTheme } from '@mui/material';
import { School, WorkspacePremium, EmojiObjects, VerifiedUser } from '@mui/icons-material';
import SectionTitle from '@/components/common/SectionTitle';
import Reveal from '@/components/common/Reveal';
import { education, focusAreas } from '@/data/education';

export default function Education() {
  const theme = useTheme();

  return (
    <Box id="education" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="Education & Certifications"
        title="Foundations & continuous learning"
        description="My academic base, verified focus areas, and credential status."
      />

      <Grid container spacing={3}>
        {education.map((edu) => (
          <Grid item xs={12} md={7} key={edu.id}>
            <Reveal>
              <Paper
                elevation={0}
                sx={{
                  p: 3.5,
                  height: '100%',
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : '#fff',
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      flexShrink: 0,
                      borderRadius: 3,
                      display: 'grid',
                      placeItems: 'center',
                      color: '#fff',
                      background: 'linear-gradient(135deg, #7C5CFC, #22D3EE)',
                      boxShadow: '0 8px 22px rgba(124,92,252,0.4)',
                    }}
                  >
                    <School />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {edu.degree}
                    </Typography>
                    <Typography sx={{ color: 'primary.main', fontWeight: 600 }}>
                      {edu.institution}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                  <Chip icon={<WorkspacePremium />} label={edu.period} size="small" variant="outlined" sx={{ borderColor: 'divider' }} />
                  <Chip label={edu.location} size="small" variant="outlined" sx={{ borderColor: 'divider' }} />
                </Stack>

                <Divider sx={{ mb: 2 }} />

                <Stack spacing={1}>
                  {edu.highlights.map((h) => (
                    <Stack key={h} direction="row" spacing={1} alignItems="flex-start">
                      <VerifiedUser sx={{ fontSize: 18, color: 'primary.main', mt: 0.2 }} />
                      <Typography variant="body2" color="text.secondary">
                        {h}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Reveal>
          </Grid>
        ))}

        {/* Continuous learning */}
        <Grid item xs={12} md={5}>
          <Reveal delay={0.05}>
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                height: '100%',
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                background:
                  theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.6)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1.5 }}>
                <EmojiObjects sx={{ color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Continuous Learning
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Verified technology focus areas I actively deepen through hands-on work.
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1, mb: 3 }}>
                {focusAreas.map((f) => (
                  <Chip
                    key={f}
                    label={f}
                    sx={{ borderColor: 'divider', color: 'text.primary', fontWeight: 600 }}
                    variant="outlined"
                  />
                ))}
              </Stack>

              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  background: 'rgba(124,92,252,0.08)',
                  border: '1px dashed',
                  borderColor: 'primary.main',
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <WorkspacePremium sx={{ fontSize: 18, color: 'primary.main' }} />
                  Certifications
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.8 }}>
                  Formal credentials are available on request and via my LinkedIn profile. I keep this section honest and
                  only list certifications I can verify.
                </Typography>
              </Box>
            </Paper>
          </Reveal>
        </Grid>
      </Grid>
    </Box>
  );
}
