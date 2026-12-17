import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { CheckCircleOutline, Close, GitHub, Launch } from '@mui/icons-material';
import type { Project } from '@/types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const theme = useTheme();
  const open = Boolean(project);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      scroll="body"
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: 'hidden',
          background: theme.palette.background.paper,
          border: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      {project && (
        <>
          {/* Header banner */}
          <Box sx={{ position: 'relative', height: 180, background: project.gradient, p: 3 }}>
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                backgroundImage:
                  'radial-gradient(circle at 85% 15%, rgba(255,255,255,0.35), transparent 45%), repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 14px, transparent 14px 28px)',
              }}
            />
            <IconButton
              onClick={onClose}
              aria-label="Close"
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 2,
                color: '#fff',
                bgcolor: 'rgba(0,0,0,0.3)',
                '&:hover': { bgcolor: 'rgba(0,0,0,0.5)' },
              }}
            >
              <Close />
            </IconButton>
            <Box sx={{ position: 'relative', zIndex: 1, color: '#fff' }}>
              <Chip
                label={project.category}
                size="small"
                sx={{ bgcolor: 'rgba(0,0,0,0.35)', color: '#fff', fontWeight: 700, mb: 1 }}
              />
              <Typography variant="h4" sx={{ fontWeight: 800, textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
                {project.name}
              </Typography>
              <Typography sx={{ fontWeight: 600, opacity: 0.95 }}>{project.tagline}</Typography>
            </Box>
          </Box>

          <DialogContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
            {project.year && (
              <Typography variant="caption" color="text.secondary">
                Year: {project.year}
              </Typography>
            )}
            <Typography variant="body1" sx={{ my: 2, lineHeight: 1.8 }}>
              {project.description}
            </Typography>

            <Typography variant="overline" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '0.16em' }}>
              Key Features
            </Typography>
            <Stack spacing={1.2} sx={{ mt: 1.5, mb: 3 }}>
              {project.features.map((f) => (
                <Stack key={f} direction="row" spacing={1.2} alignItems="flex-start">
                  <CheckCircleOutline sx={{ color: 'primary.main', mt: 0.3, fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary">
                    {f}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <Typography variant="overline" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '0.16em' }}>
              Tech Stack
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 1.2, gap: 1, mb: 3 }}>
              {project.technologies.map((t) => (
                <Chip
                  key={t}
                  label={t}
                  size="small"
                  variant="outlined"
                  sx={{ borderColor: 'divider', color: 'text.primary', fontWeight: 600 }}
                />
              ))}
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              {project.repoUrl && (
                <Button
                  variant="contained"
                  startIcon={<GitHub />}
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                >
                  View Repository
                </Button>
              )}
              {project.demoUrl ? (
                <Button
                  variant="outlined"
                  startIcon={<Launch />}
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                >
                  Live Demo
                </Button>
              ) : (
                <Button
                  variant="outlined"
                  startIcon={<GitHub />}
                  href={project.repoUrl ?? 'https://github.com/Haribabu9542'}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                  disabled={!project.repoUrl}
                >
                  Source
                </Button>
              )}
            </Stack>
            {!project.repoUrl && !project.demoUrl && (
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
                Proprietary system — source & demo are not publicly available.
              </Typography>
            )}
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}
