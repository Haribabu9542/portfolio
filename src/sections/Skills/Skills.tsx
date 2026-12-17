import { Box, Grid, Paper, Typography, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/common/SectionTitle';
import Reveal from '@/components/common/Reveal';
import SkillCard from '@/components/SkillCard/SkillCard';
import { skillCategories } from '@/data/skills';
import { fadeUp, staggerContainer } from '@/utils/motion';

export default function Skills() {
  const theme = useTheme();

  return (
    <Box id="skills" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="Technical Skills"
        title="A full-stack toolkit, grounded in Java"
        description="From backend microservices to responsive frontends and cloud delivery — organized by discipline."
      />

      <Grid container spacing={3}>
        {skillCategories.map((cat, i) => (
          <Grid item xs={12} md={6} key={cat.title}>
            <Reveal delay={i * 0.05}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  height: '100%',
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  background:
                    theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.6)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      display: 'grid',
                      placeItems: 'center',
                      color: 'primary.main',
                      background: theme.palette.mode === 'dark' ? 'rgba(124,92,252,0.14)' : 'rgba(124,92,252,0.10)',
                    }}
                  >
                    {cat.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {cat.title}
                  </Typography>
                </Box>

                <motion.div variants={staggerContainer(0.06)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
                  <Grid container spacing={1.5}>
                    {cat.skills.map((skill) => (
                      <Grid item xs={6} sm={4} key={skill.name}>
                        <motion.div variants={fadeUp}>
                          <SkillCard skill={skill} />
                        </motion.div>
                      </Grid>
                    ))}
                  </Grid>
                </motion.div>
              </Paper>
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
