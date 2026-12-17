import {
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import {
  GitHub,
  Launch,
  Star,
  ForkRight,
  People,
  Book,
  CalendarMonth,
  VerifiedUser,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/common/SectionTitle';
import Reveal from '@/components/common/Reveal';
import Loader from '@/components/common/Loader';
import { useGithub } from '@/hooks/useGithub';
import { githubProfileFallback } from '@/data/github';
import { fadeUp, staggerContainer } from '@/utils/motion';

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  } catch {
    return '—';
  }
}

export default function Github() {
  const theme = useTheme();
  const { data, loading } = useGithub();
  const profile = data?.profile ?? githubProfileFallback;
  const languages = data?.languages ?? [];
  const repos = data?.repos ?? [];
  const isLive = data?.isLive ?? false;

  if (loading) return <Loader label="Fetching GitHub activity…" />;

  const stats = [
    { icon: <Book fontSize="small" />, label: 'Public Repos', value: profile.publicRepos },
    { icon: <People fontSize="small" />, label: 'Followers', value: profile.followers },
    { icon: <People fontSize="small" />, label: 'Following', value: profile.following },
  ];

  return (
    <Box id="github" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="GitHub Activity"
        title="Building in the open"
        description="A snapshot of my public GitHub presence — repositories, languages, and contributions."
      />

      <Grid container spacing={3}>
        {/* Profile card */}
        <Grid item xs={12} md={4}>
          <Reveal>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                height: '100%',
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : '#fff',
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  component="img"
                  src={profile.avatarUrl}
                  alt={profile.name}
                  sx={{ width: 64, height: 64, borderRadius: '50%', border: '2px solid', borderColor: 'primary.main' }}
                />
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: 18 }}>{profile.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    @{profile.login}
                  </Typography>
                  <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 0.3 }}>
                    <CalendarMonth sx={{ fontSize: 14, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary">
                      Member since {formatDate(profile.createdAt)}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>

              <Divider sx={{ my: 2.5 }} />

              <Grid container spacing={1.5}>
                {stats.map((s) => (
                  <Grid item xs={4} key={s.label}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Stack direction="row" spacing={0.5} justifyContent="center" color="primary.main">
                        {s.icon}
                      </Stack>
                      <Typography sx={{ fontWeight: 800, fontSize: 20 }}>{s.value}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {s.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Button
                fullWidth
                variant="contained"
                startIcon={<GitHub />}
                href={profile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ mt: 3 }}
              >
                View GitHub Profile
              </Button>
            </Paper>
          </Reveal>
        </Grid>

        {/* Languages + repos */}
        <Grid item xs={12} md={8}>
          <Reveal delay={0.05}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                height: '100%',
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                background:
                  theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.6)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Language Distribution
                </Typography>
                {isLive && (
                  <Chip
                    icon={<VerifiedUser sx={{ fontSize: 14 }} />}
                    label="Live"
                    size="small"
                    sx={{ height: 22, bgcolor: 'rgba(34,211,238,0.15)', color: 'secondary.main', fontWeight: 700 }}
                  />
                )}
              </Stack>

              {/* Stacked bar */}
              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  height: 14,
                  borderRadius: 99,
                  overflow: 'hidden',
                  mb: 2,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(10,11,16,0.06)',
                }}
              >
                {languages.map((l) => (
                  <Box key={l.name} sx={{ width: `${l.percent}%`, background: l.color }} title={`${l.name} ${l.percent}%`} />
                ))}
              </Box>

              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap sx={{ gap: 1.5, mb: 3 }}>
                {languages.map((l) => (
                  <Stack key={l.name} direction="row" spacing={0.8} alignItems="center">
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', background: l.color }} />
                    <Typography variant="caption" color="text.secondary">
                      {l.name} <strong style={{ color: theme.palette.text.primary }}>{l.percent}%</strong>
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              <Divider sx={{ mb: 2.5 }} />

              <Typography variant="overline" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '0.16em' }}>
                Repositories
              </Typography>

              <motion.div variants={staggerContainer(0.06)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
                <Grid container spacing={1.5} sx={{ mt: 0.5 }}>
                  {repos.slice(0, 6).map((repo) => (
                    <Grid item xs={12} sm={6} key={repo.id}>
                      <motion.div variants={fadeUp}>
                        <Card
                          elevation={0}
                          component="a"
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            p: 2,
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            borderRadius: 3,
                            textDecoration: 'none',
                            border: '1px solid',
                            borderColor: 'divider',
                            background: 'transparent',
                            transition: 'border-color 0.25s ease, transform 0.25s ease',
                            '&:hover': { borderColor: 'primary.main', transform: 'translateY(-3px)' },
                          }}
                        >
                          <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                            <Typography sx={{ fontWeight: 700, fontSize: 14, color: 'primary.main' }}>{repo.name}</Typography>
                            <Launch sx={{ fontSize: 16, color: 'text.secondary' }} />
                          </Stack>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              mt: 0.5,
                              mb: 1.5,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              minHeight: 40,
                            }}
                          >
                            {repo.description ?? 'A repository from my GitHub.'}
                          </Typography>
                          <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap sx={{ gap: 1, mt: 'auto' }}>
                            {repo.language && (
                              <Chip
                                size="small"
                                label={repo.language}
                                sx={{ fontSize: 11, height: 22, bgcolor: 'rgba(124,92,252,0.12)', color: 'primary.main', fontWeight: 700 }}
                              />
                            )}
                            <Stack direction="row" spacing={0.3} alignItems="center">
                              <Star sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography variant="caption" color="text.secondary">
                                {repo.stars}
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={0.3} alignItems="center">
                              <ForkRight sx={{ fontSize: 14, color: 'text.secondary' }} />
                              <Typography variant="caption" color="text.secondary">
                                {repo.forks}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>

              {repos.length === 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                  <CircularProgress size={28} />
                </Box>
              )}
            </Paper>
          </Reveal>
        </Grid>
      </Grid>
    </Box>
  );
}
