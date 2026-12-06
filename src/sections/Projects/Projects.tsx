import { useMemo, useState } from 'react';
import { Box, Chip, Stack, Typography } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import SectionTitle from '@/components/common/SectionTitle';
import Reveal from '@/components/common/Reveal';
import ProjectCard from '@/components/ProjectCard/ProjectCard';
import ProjectModal from '@/components/ProjectModal/ProjectModal';
import { projects } from '@/data/projects';
import type { Project } from '@/types';

const ALL = 'All';

export default function Projects() {
  const [filter, setFilter] = useState<string>(ALL);
  const [selected, setSelected] = useState<Project | null>(null);

  const technologies = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return [ALL, ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(
    () => (filter === ALL ? projects : projects.filter((p) => p.technologies.includes(filter))),
    [filter]
  );

  return (
    <Box id="projects" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="Featured Projects"
        title="Systems I've designed & built"
        description="Production platforms from my career plus open-source work on GitHub. Filter by technology and open any card for details."
      />

      <Reveal>
        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          useFlexGap
          justifyContent="center"
          sx={{ mb: 5, gap: 1 }}
        >
          {technologies.map((tech) => {
            const active = filter === tech;
            return (
              <Chip
                key={tech}
                label={tech}
                clickable
                onClick={() => setFilter(tech)}
                sx={{
                  fontWeight: 600,
                  borderRadius: 99,
                  px: 0.5,
                  border: '1px solid',
                  borderColor: active ? 'transparent' : 'divider',
                  background: active
                    ? 'linear-gradient(135deg, #7C5CFC, #22D3EE)'
                    : 'transparent',
                  color: active ? '#fff' : 'text.secondary',
                  '&:hover': { borderColor: 'primary.main', color: active ? '#fff' : 'text.primary' },
                  transition: 'all 0.25s ease',
                }}
              />
            );
          })}
        </Stack>
      </Reveal>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </AnimatePresence>
      </Box>

      {filtered.length === 0 && (
        <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
          No projects match this filter.
        </Typography>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Box>
  );
}
