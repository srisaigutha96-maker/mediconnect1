import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  Paper,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip
} from '@mui/material';
import {
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Email,
  Phone,
  LocationOn,
  AccessTime,
  Security,
  MedicalServices,
  ArrowUpward,
  Send,
  WhatsApp
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

const Footer = () => {
  const theme = useTheme();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [scrollTop, setScrollTop] = useState(false);

  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScrollTop(true);
    setTimeout(() => setScrollTop(false), 1000);
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to your backend
    console.log('Feedback submitted:', { feedback, email });
    setSubmitted(true);
    setTimeout(() => {
      setFeedbackOpen(false);
      setSubmitted(false);
      setFeedback('');
      setEmail('');
    }, 2000);
  };

  const quickLinks = {
    Patients: [
      { label: 'Book Appointment', href: '/book-appointment' },
      { label: 'Find Doctors', href: '/doctors' },
      { label: 'Online Consultation', href: '/consultation' },
      { label: 'Medical Records', href: '/medical-records' },
      { label: 'Prescription Refill', href: '/prescription-refill' }
    ],
    Doctors: [
      { label: 'Doctor Dashboard', href: '/doctor/dashboard' },
      { label: 'Appointment Management', href: '/doctor/appointments' },
      { label: 'Patient Records', href: '/doctor/patients' },
      { label: 'E-Prescription', href: '/doctor/prescriptions' },
      { label: 'Telemedicine', href: '/doctor/telemedicine' }
    ],
    Pharmacy: [
      { label: 'Pharmacy Portal', href: '/pharmacy/dashboard' },
      { label: 'Prescription Validation', href: '/pharmacy/validate' },
      { label: 'Inventory Management', href: '/pharmacy/inventory' },
      { label: 'Medicine Orders', href: '/pharmacy/orders' },
      { label: 'Drug Information', href: '/pharmacy/drugs' }
    ],
    Support: [
      { label: 'Help Center', href: '/help' },
      { label: 'Contact Support', href: '/contact' },
      { label: 'Emergency Services', href: '/emergency' },
      { label: 'FAQ', href: '/faq' },
      { label: 'System Status', href: '/status' }
    ]
  };

  const contactInfo = [
    { icon: <Phone />, text: '+1 (555) 123-HELP', href: 'tel:+15551234357' },
    { icon: <Email />, text: 'support@mediconnect.com', href: 'mailto:support@mediconnect.com' },
    { icon: <LocationOn />, text: '123 Healthcare Ave, Medical City, MC 12345' },
    { icon: <AccessTime />, text: '24/7 Emergency Support Available' }
  ];

  const socialLinks = [
    { icon: <Facebook />, href: 'https://facebook.com/mediconnect', label: 'Facebook' },
    { icon: <Twitter />, href: 'https://twitter.com/mediconnect', label: 'Twitter' },
    { icon: <LinkedIn />, href: 'https://linkedin.com/company/mediconnect', label: 'LinkedIn' },
    { icon: <Instagram />, href: 'https://instagram.com/mediconnect', label: 'Instagram' },
    { icon: <WhatsApp />, href: 'https://wa.me/15551234567', label: 'WhatsApp' }
  ];

  return (
    <Paper 
      component="footer" 
      sx={{ 
        mt: 'auto',
        background: theme.palette.mode === 'dark' 
          ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
          : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        borderTop: `1px solid ${theme.palette.divider}`,
        position: 'relative'
      }}
      elevation={0}
    >
      {/* Scroll to Top Button */}
      <IconButton
        onClick={handleScrollToTop}
        sx={{
          position: 'absolute',
          top: -24,
          right: 24,
          backgroundColor: theme.palette.primary.main,
          color: 'white',
          width: 48,
          height: 48,
          '&:hover': {
            backgroundColor: theme.palette.primary.dark,
            transform: 'translateY(-2px)'
          },
          transition: 'all 0.3s ease',
          animation: scrollTop ? 'bounce 0.5s' : 'none'
        }}
      >
        <ArrowUpward />
      </IconButton>

      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <MedicalServices sx={{ mr: 1, fontSize: 32, color: 'primary.main' }} />
              <Typography variant="h5" fontWeight="bold" color="primary.main">
                MediConnect
              </Typography>
            </Box>
            
            <Typography variant="body1" color="text.secondary" paragraph>
              Your trusted partner in healthcare. We connect patients with healthcare 
              providers through our advanced digital platform, making quality 
              healthcare accessible to everyone.
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Security color="success" sx={{ mr: 1 }} />
              <Typography variant="body2" color="success.main" fontWeight="medium">
                HIPAA Compliant • Secure & Encrypted
              </Typography>
            </Box>

            {/* Contact Information */}
            <List dense>
              {contactInfo.map((item, index) => (
                <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 32, color: 'primary.main' }}>
                    {item.icon}
                  </ListItemIcon>
                  {item.href ? (
                    <Link 
                      href={item.href} 
                      color="text.secondary" 
                      sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                    >
                      {item.text}
                    </Link>
                  ) : (
                    <ListItemText primary={item.text} sx={{ color: 'text.secondary' }} />
                  )}
                </ListItem>
              ))}
            </List>

            {/* Social Links */}
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              {socialLinks.map((social, index) => (
                <IconButton
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: 'primary.main',
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    '&:hover': {
                      backgroundColor: 'primary.main',
                      color: 'white',
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" gutterBottom fontWeight="bold" color="primary.main">
              For Patients
            </Typography>
            <List dense>
              {quickLinks.Patients.map((link, index) => (
                <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                  <Link
                    href={link.href}
                    color="text.secondary"
                    sx={{
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: 'primary.main',
                        textDecoration: 'underline'
                      },
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {link.label}
                  </Link>
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" gutterBottom fontWeight="bold" color="primary.main">
              For Doctors
            </Typography>
            <List dense>
              {quickLinks.Doctors.map((link, index) => (
                <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                  <Link
                    href={link.href}
                    color="text.secondary"
                    sx={{
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: 'primary.main',
                        textDecoration: 'underline'
                      },
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {link.label}
                  </Link>
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" gutterBottom fontWeight="bold" color="primary.main">
              Pharmacy
            </Typography>
            <List dense>
              {quickLinks.Pharmacy.map((link, index) => (
                <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                  <Link
                    href={link.href}
                    color="text.secondary"
                    sx={{
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: 'primary.main',
                        textDecoration: 'underline'
                      },
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {link.label}
                  </Link>
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" gutterBottom fontWeight="bold" color="primary.main">
              Support
            </Typography>
            <List dense>
              {quickLinks.Support.map((link, index) => (
                <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                  <Link
                    href={link.href}
                    color="text.secondary"
                    sx={{
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      '&:hover': {
                        color: 'primary.main',
                        textDecoration: 'underline'
                      },
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {link.label}
                  </Link>
                </ListItem>
              ))}
            </List>

            <Button
              variant="outlined"
              size="small"
              onClick={() => setFeedbackOpen(true)}
              sx={{ mt: 2 }}
            >
              Send Feedback
            </Button>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Bottom Section */}
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="body2" color="text.secondary">
              © {currentYear} MediConnect Healthcare Platform. All rights reserved.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: 3, justifyContent: { md: 'flex-end' }, flexWrap: 'wrap' }}>
              <Link href="/privacy" color="text.secondary" sx={{ textDecoration: 'none', fontSize: '0.9rem' }}>
                Privacy Policy
              </Link>
              <Link href="/terms" color="text.secondary" sx={{ textDecoration: 'none', fontSize: '0.9rem' }}>
                Terms of Service
              </Link>
              <Link href="/cookies" color="text.secondary" sx={{ textDecoration: 'none', fontSize: '0.9rem' }}>
                Cookie Policy
              </Link>
              <Link href="/hipaa" color="text.secondary" sx={{ textDecoration: 'none', fontSize: '0.9rem' }}>
                HIPAA Compliance
              </Link>
            </Box>
          </Grid>
        </Grid>

        {/* Security Badges */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 3, flexWrap: 'wrap' }}>
          <Chip label="SSL Secured" color="success" variant="outlined" size="small" />
          <Chip label="HIPAA Compliant" color="primary" variant="outlined" size="small" />
          <Chip label="GDPR Ready" color="secondary" variant="outlined" size="small" />
          <Chip label="24/7 Monitoring" color="warning" variant="outlined" size="small" />
        </Box>
      </Container>

      {/* Emergency Notice */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
          color: 'white',
          py: 1,
          textAlign: 'center'
        }}
      >
        <Typography variant="body2" fontWeight="medium">
          🚨 In case of medical emergency, call your local emergency services immediately.
        </Typography>
      </Box>

      {/* Feedback Dialog */}
      <Dialog 
        open={feedbackOpen} 
        onClose={() => setFeedbackOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" fontWeight="bold">
            Send Us Feedback
          </Typography>
          <Typography variant="body2" color="text.secondary">
            We value your input to improve our services
          </Typography>
        </DialogTitle>

        <form onSubmit={handleFeedbackSubmit}>
          <DialogContent>
            {submitted ? (
              <Alert severity="success" sx={{ mb: 2 }}>
                Thank you for your feedback! We'll review it and get back to you if needed.
              </Alert>
            ) : (
              <>
                <TextField
                  fullWidth
                  label="Your Email (Optional)"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  margin="normal"
                  helperText="We'll only use this to respond to your feedback"
                />
                <TextField
                  fullWidth
                  label="Your Feedback"
                  multiline
                  rows={4}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  margin="normal"
                  required
                  helperText="Please share your suggestions, issues, or compliments"
                />
              </>
            )}
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setFeedbackOpen(false)}>
              Cancel
            </Button>
            {!submitted && (
              <Button 
                type="submit" 
                variant="contained" 
                startIcon={<Send />}
                disabled={!feedback.trim()}
              >
                Send Feedback
              </Button>
            )}
          </DialogActions>
        </form>
      </Dialog>

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
          40% {transform: translateY(-10px);}
          60% {transform: translateY(-5px);}
        }
      `}</style>
    </Paper>
  );
};

// Helper function for alpha colors
function alpha(color, value) {
  return color + Math.round(value * 255).toString(16).padStart(2, '0');
}

export default Footer;