import { Box, Container } from '@mui/material';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import Hero from '@/sections/Hero/Hero';
import About from '@/sections/About/About';
import Skills from '@/sections/Skills/Skills';
import Projects from '@/sections/Projects/Projects';
import Github from '@/sections/Github/Github';
import Experience from '@/sections/Experience/Experience';
import Education from '@/sections/Education/Education';
import Achievements from '@/sections/Achievements/Achievements';
import Contact from '@/sections/Contact/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <Box component="main">
        <Hero />
        <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 3 } }}>
          <About />
          <Skills />
          <Projects />
          <Github />
          <Experience />
          <Education />
          <Achievements />
          <Contact />
        </Container>
      </Box>
      <Footer />
    </>
  );
}
