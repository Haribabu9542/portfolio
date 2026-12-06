import { Box, Chip, Grid, Paper, Stack, Typography, useTheme } from '@mui/material';
import { AutoAwesome, Bolt, Security, TrackChanges } from '@mui/icons-material';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/common/SectionTitle';
import Reveal from '@/components/common/Reveal';
import { profile } from '@/data/profile';
import { staggerContainer, fadeUp } from '@/utils/motion';

const principles = [
  {
    icon: <Security />,
    title: 'Security by Design',
    text: 'I treat data protection and compliance as first-class requirements, not afterthoughts.',
  },
  {
    icon: <Bolt />,
    title: 'Performance Minded',
    text: 'Measurable gains matter — I optimize queries, mappings, and UIs for real-world speed.',
  },
  {
    icon: <TrackChanges />,
    title: 'Outcome Focused',
    text: 'Every feature ties back to a business outcome, whether efficiency, compliance, or UX.',
  },
  {
    icon: <AutoAwesome />,
    title: 'Craft & Clarity',
    text: 'Clean architecture, documented APIs, and maintainable code are non-negotiable.',
  },
];

const interests = ['Microservices', 'Event-Driven Architecture', 'Cloud-Native Delivery', 'Observability', 'React Performance'];

export default function About() {
  const theme = useTheme();

  return (
    <Box id="about" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="About Me"
        title="Engineering secure, scalable systems"
        description="A concise look at who I am, how I work, and where I'm headed."
      />

      <Grid container spacing={5} alignItems="stretch">
        {/* Narrative */}
        <Grid item xs={12} md={7}>
          <Reveal>
            <Stack spacing={2.5}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {profile.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.9 }}>
                {profile.summary}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.9 }}>
                My career began in consulting at BAssure Solutions, where I built Spring Boot microservices and
                real-time IoT data pipelines. Today at TVS Credit, I engineer consumer lending APIs that balance
                regulatory compliance with performance at scale. Across both roles, I've consistently turned
                engineering work into measurable business impact.
              </Typography>

              <Box>
                <Typography variant="overline" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '0.16em' }}>
                  Technical Interests
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1, gap: 1 }}>
                  {interests.map((i) => (
                    <Chip
                      key={i}
                      label={i}
                      size="small"
                      sx={{ borderColor: 'divider', color: 'text.primary', fontWeight: 600 }}
                      variant="outlined"
                    />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Reveal>
        </Grid>

        {/* Principles */}
        <Grid item xs={12} md={5}>
          <motion.div variants={staggerContainer(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <Grid container spacing={2}>
              {principles.map((p) => (
                <Grid item xs={6} key={p.title}>
                  <motion.div variants={fadeUp} style={{ height: '100%' }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        height: '100%',
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : '#fff',
                        transition: 'transform 0.3s ease, border-color 0.3s ease',
                        '&:hover': { borderColor: 'primary.main', transform: 'translateY(-4px)' },
                      }}
                    >
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2,
                          display: 'grid',
                          placeItems: 'center',
                          color: 'primary.main',
                          background: theme.palette.mode === 'dark' ? 'rgba(124,92,252,0.14)' : 'rgba(124,92,252,0.10)',
                          mb: 1.5,
                        }}
                      >
                        {p.icon}
                      </Box>
                      <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 0.5 }}>{p.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {p.text}
                      </Typography>
                    </Paper>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>

          {/* Career goal card */}
          <Reveal delay={0.1}>
            <Paper
              elevation={0}
              sx={{
                mt: 2,
                p: 3,
                borderRadius: 3,
                background: 'linear-gradient(135deg, rgba(124,92,252,0.14), rgba(34,211,238,0.10))',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="overline" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '0.16em' }}>
                Career Goal
              </Typography>
              <Typography variant="body1" sx={{ mt: 1, fontWeight: 500, lineHeight: 1.7 }}>
                To deepen expertise in cloud-native and event-driven architecture, and grow into roles that shape
                resilient, secure platform engineering.
              </Typography>
            </Paper>
          </Reveal>
        </Grid>
      </Grid>
    </Box>
  );
}
