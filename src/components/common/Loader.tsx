import { Box, CircularProgress, Typography } from '@mui/material';

interface LoaderProps {
  label?: string;
  fullHeight?: boolean;
}

export default function Loader({ label = 'Loading…', fullHeight = true }: LoaderProps) {
  return (
    <Box
      sx={{
        minHeight: fullHeight ? '60vh' : 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
      }}
    >
      <CircularProgress sx={{ color: 'primary.main' }} />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}
