import { Box, LinearProgress, Paper, Typography, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import type { Skill } from '@/types';

export default function SkillCard({ skill }: { skill: Skill }) {
  const theme = useTheme();
  const hasProficiency = typeof skill.proficiency === 'number';

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
      <Paper
        elevation={0}
        sx={{
          p: 2.4,
          height: '100%',
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : 'rgba(10,11,16,0.015)',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            borderColor: 'primary.main',
            boxShadow: '0 10px 30px rgba(124,92,252,0.18)',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: hasProficiency ? 1.6 : 0 }}>
          <Box
            sx={{
              width: 46,
              height: 46,
              flexShrink: 0,
              borderRadius: 2,
              display: 'grid',
              placeItems: 'center',
              color: 'primary.main',
              background:
                theme.palette.mode === 'dark'
                  ? 'rgba(124,92,252,0.14)'
                  : 'rgba(124,92,252,0.10)',
            }}
          >
            {skill.icon}
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 15, lineHeight: 1.2 }}>{skill.name}</Typography>
            {skill.note && (
              <Typography variant="caption" color="text.secondary">
                {skill.note}
              </Typography>
            )}
          </Box>
        </Box>

        {hasProficiency && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Proficiency
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary' }}>
                {skill.proficiency}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={skill.proficiency}
              sx={{
                height: 6,
                borderRadius: 99,
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(10,11,16,0.08)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 99,
                  backgroundImage: 'linear-gradient(90deg, #7C5CFC, #22D3EE)',
                },
              }}
            />
          </Box>
        )}
      </Paper>
    </motion.div>
  );
}
