import { Box, useTheme } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';

const orbs = [
  { size: 420, top: '-8%', left: '6%', color: 'rgba(124,92,252,0.55)', duration: 14 },
  { size: 360, top: '22%', right: '4%', color: 'rgba(34,211,238,0.45)', duration: 18 },
  { size: 300, bottom: '-6%', left: '38%', color: 'rgba(168,85,247,0.40)', duration: 16 },
];

export default function AnimatedBackground() {
  const theme = useTheme();
  const reduce = useReducedMotion();

  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        background:
          theme.palette.mode === 'dark'
            ? 'radial-gradient(circle at 50% 0%, rgba(124,92,252,0.12), transparent 55%)'
            : 'radial-gradient(circle at 50% 0%, rgba(124,92,252,0.10), transparent 55%)',
      }}
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={
            reduce
              ? { opacity: 0.7 }
              : {
                  opacity: [0.45, 0.75, 0.45],
                  x: [0, 30, -20, 0],
                  y: [0, -25, 20, 0],
                }
          }
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            background: orb.color,
            filter: 'blur(80px)',
          }}
        />
      ))}
      {/* subtle grid overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(124,92,252,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,92,252,0.06) 1px, transparent 1px)',
          backgroundSize: '54px 54px',
          maskImage: 'radial-gradient(circle at 50% 30%, black, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 30%, black, transparent 75%)',
        }}
      />
    </Box>
  );
}
