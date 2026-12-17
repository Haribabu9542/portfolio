import { Box, Typography, useTheme } from '@mui/material';
import Reveal from './Reveal';

interface SectionTitleProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  id?: string;
}

export default function SectionTitle({ eyebrow, title, description, align = 'center', id }: SectionTitleProps) {
  const theme = useTheme();
  const gradient =
    theme.palette.mode === 'dark'
      ? 'linear-gradient(135deg, #A78BFA 0%, #22D3EE 100%)'
      : 'linear-gradient(135deg, #6D5EF6 0%, #0891B2 100%)';

  return (
    <Reveal>
      <Box
        id={id}
        sx={{
          textAlign: align,
          maxWidth: align === 'center' ? 720 : '100%',
          mx: align === 'center' ? 'auto' : 0,
          mb: { xs: 5, md: 7 },
        }}
      >
        {eyebrow && (
          <Typography
            variant="overline"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              letterSpacing: '0.22em',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Box
              component="span"
              sx={{
                width: 26,
                height: 2,
                borderRadius: 2,
                background: 'primary.main',
                display: 'inline-block',
              }}
            />
            {eyebrow}
          </Typography>
        )}
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '2rem', sm: '2.6rem', md: '3.1rem' },
            mt: 1,
            backgroundImage: gradient,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            fontWeight: 800,
          }}
        >
          {title}
        </Typography>
        {description && (
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.08rem' } }}
          >
            {description}
          </Typography>
        )}
      </Box>
    </Reveal>
  );
}
