import { Box, Chip, IconButton, Paper, Stack, Typography, useTheme } from '@mui/material';
import { ArrowOutward, GitHub, Launch } from '@mui/icons-material';
import { motion } from 'framer-motion';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const theme = useTheme();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
    >
      <Paper
        elevation={0}
        onClick={() => onOpen(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(project)}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 4,
          overflow: 'hidden',
          cursor: 'pointer',
          border: '1px solid',
          borderColor: 'divider',
          background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : '#fff',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            borderColor: 'primary.main',
            boxShadow: '0 18px 48px rgba(8,10,20,0.28)',
          },
          '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
        }}
      >
        {/* Gradient preview banner (generated, no fabricated screenshots) */}
        <Box
          sx={{
            position: 'relative',
            height: 150,
            background: project.gradient,
            display: 'flex',
            alignItems: 'flex-end',
            p: 2,
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.35), transparent 45%), repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 12px, transparent 12px 24px)',
              opacity: 0.8,
            }}
          />
          {project.featured && (
            <Chip
              label="Featured"
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                left: 12,
                bgcolor: 'rgba(0,0,0,0.35)',
                color: '#fff',
                fontWeight: 700,
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(255,255,255,0.25)',
              }}
            />
          )}
          <Typography
            sx={{
              position: 'relative',
              color: '#fff',
              fontWeight: 800,
              fontSize: 20,
              textShadow: '0 2px 10px rgba(0,0,0,0.35)',
              letterSpacing: '-0.01em',
            }}
          >
            {project.name}
          </Typography>
        </Box>

        <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 700, mb: 0.5 }}>
            {project.tagline}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {project.description}
          </Typography>

          <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap sx={{ mb: 2.5, gap: 0.8 }}>
            {project.technologies.slice(0, 4).map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                variant="outlined"
                sx={{ fontSize: 11.5, borderColor: 'divider', color: 'text.secondary' }}
              />
            ))}
            {project.technologies.length > 4 && (
              <Chip label={`+${project.technologies.length - 4}`} size="small" sx={{ fontSize: 11.5 }} />
            )}
          </Stack>

          <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack direction="row" spacing={0.5}>
              {project.repoUrl && (
                <IconButton
                  size="small"
                  aria-label="GitHub repository"
                  component="a"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
                >
                  <GitHub fontSize="small" />
                </IconButton>
              )}
              {project.demoUrl && (
                <IconButton
                  size="small"
                  aria-label="Live demo"
                  component="a"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                >
                  <Launch fontSize="small" />
                </IconButton>
              )}
            </Stack>
            <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'primary.main' }}>
              <Typography variant="button" sx={{ fontSize: 13, fontWeight: 700 }}>
                Details
              </Typography>
              <ArrowOutward fontSize="small" />
            </Stack>
          </Box>
        </Box>
      </Paper>
    </motion.div>
  );
}
