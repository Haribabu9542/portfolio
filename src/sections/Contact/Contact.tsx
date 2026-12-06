import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { Email, Phone, LocationOn, Send, GitHub, LinkedIn, CheckCircle } from '@mui/icons-material';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/common/SectionTitle';
import Reveal from '@/components/common/Reveal';
import { contactInfo } from '@/data/social';
import { profile } from '@/data/profile';
import { fadeUp, staggerContainer } from '@/utils/motion';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}
interface Errors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const theme = useTheme();
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [toast, setToast] = useState(false);

  const validate = (values: FormState): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = 'Please enter your name.';
    if (!values.email.trim()) e.email = 'Please enter your email.';
    else if (!emailRe.test(values.email)) e.email = 'Enter a valid email address.';
    if (!values.subject.trim()) e.subject = 'Please add a subject.';
    if (!values.message.trim()) e.message = 'Please write a message.';
    else if (values.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    return e;
  };

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus('error');
      setToast(true);
      return;
    }
    setStatus('sending');
    // Static-site contact: compose a mailto so the message is actually delivered.
    const mailto = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
      `[Portfolio] ${form.subject} — ${form.name}`
    )}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    setTimeout(() => {
      setStatus('success');
      setToast(true);
      window.location.href = mailto;
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 700);
  };

  const contactItems = [
    { icon: <Email />, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: <Phone />, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
    { icon: <LocationOn />, label: 'Location', value: contactInfo.location, href: undefined },
  ];

  return (
    <Box id="contact" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <SectionTitle
        eyebrow="Contact"
        title="Let's build something great"
        description="Open to backend, full-stack, and platform engineering opportunities. Reach out below."
      />

      <Grid container spacing={3} alignItems="stretch">
        {/* Contact info */}
        <Grid item xs={12} md={5}>
          <Reveal>
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                height: '100%',
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(160deg, rgba(124,92,252,0.16), rgba(34,211,238,0.08))',
              }}
            >
              <Chip
                icon={<CheckCircle sx={{ fontSize: 16 }} />}
                label={contactInfo.availability}
                sx={{ bgcolor: 'rgba(45,212,191,0.16)', color: '#2DD4BF', fontWeight: 700, mb: 3 }}
              />

              <Stack spacing={2} sx={{ mb: 3 }}>
                {contactItems.map((c) => (
                  <Stack key={c.label} direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        display: 'grid',
                        placeItems: 'center',
                        color: 'primary.main',
                        background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.6)',
                      }}
                    >
                      {c.icon}
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        {c.label}
                      </Typography>
                      <Typography
                        component={c.href ? 'a' : 'p'}
                        href={c.href}
                        sx={{
                          display: 'block',
                          fontWeight: 600,
                          color: c.href ? 'text.primary' : 'text.primary',
                          textDecoration: 'none',
                          '&:hover': { color: 'primary.main' },
                        }}
                      >
                        {c.value}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>

              <DividerFlex />
              <Typography variant="overline" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '0.16em' }}>
                Find me online
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                <Button
                  component="a"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<GitHub />}
                  variant="outlined"
                  sx={{ borderColor: 'divider' }}
                >
                  GitHub
                </Button>
                <Button
                  component="a"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<LinkedIn />}
                  variant="outlined"
                  sx={{ borderColor: 'divider' }}
                >
                  LinkedIn
                </Button>
              </Stack>
            </Paper>
          </Reveal>
        </Grid>

        {/* Form */}
        <Grid item xs={12} md={7}>
          <Reveal delay={0.05}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                height: '100%',
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.025)' : '#fff',
              }}
            >
              <motion.div variants={staggerContainer(0.08)} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <motion.div variants={fadeUp}>
                        <TextField
                          fullWidth
                          label="Your Name"
                          value={form.name}
                          onChange={handleChange('name')}
                          error={Boolean(errors.name)}
                          helperText={errors.name}
                          sx={fieldSx}
                        />
                      </motion.div>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <motion.div variants={fadeUp}>
                        <TextField
                          fullWidth
                          label="Email"
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          error={Boolean(errors.email)}
                          helperText={errors.email}
                          sx={fieldSx}
                        />
                      </motion.div>
                    </Grid>
                    <Grid item xs={12}>
                      <motion.div variants={fadeUp}>
                        <TextField
                          fullWidth
                          label="Subject"
                          value={form.subject}
                          onChange={handleChange('subject')}
                          error={Boolean(errors.subject)}
                          helperText={errors.subject}
                          sx={fieldSx}
                        />
                      </motion.div>
                    </Grid>
                    <Grid item xs={12}>
                      <motion.div variants={fadeUp}>
                        <TextField
                          fullWidth
                          label="Message"
                          multiline
                          minRows={4}
                          value={form.message}
                          onChange={handleChange('message')}
                          error={Boolean(errors.message)}
                          helperText={errors.message}
                          sx={fieldSx}
                        />
                      </motion.div>
                    </Grid>
                    <Grid item xs={12}>
                      <motion.div variants={fadeUp}>
                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          fullWidth
                          disabled={status === 'sending'}
                          startIcon={status === 'sending' ? undefined : <Send />}
                        >
                          {status === 'sending' ? 'Sending…' : 'Send Message'}
                        </Button>
                      </motion.div>
                    </Grid>
                  </Grid>
                </Box>
              </motion.div>
            </Paper>
          </Reveal>
        </Grid>
      </Grid>

      <Snackbar
        open={toast}
        autoHideDuration={5000}
        onClose={() => setToast(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {status === 'success' ? (
          <Alert severity="success" variant="filled" onClose={() => setToast(false)}>
            Thanks! Your email client is opening with your message.
          </Alert>
        ) : (
          <Alert severity="error" variant="filled" onClose={() => setToast(false)}>
            Please fix the highlighted fields and try again.
          </Alert>
        )}
      </Snackbar>
    </Box>
  );
}

const fieldSx = {
  '& .MuiOutlinedInput-root': { borderRadius: 2.5 },
};

function DividerFlex() {
  return <Box sx={{ height: 1, bgcolor: 'divider', my: 2.5 }} />;
}
