import React, { useState } from "react";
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
  ListItemText,
  Chip,
} from "@mui/material";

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
  WhatsApp,
} from "@mui/icons-material";

import { useTheme } from "@mui/material/styles";

const Footer = () => {
  const theme = useTheme();

  // Feedback state
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFeedbackOpen(false);
      setFeedback("");
      setEmail("");
      setSubmitted(false);
    }, 2000);
  };

  const sections = {
    Patients: [
      "Book Appointment",
      "Find Doctors",
      "Online Consultation",
      "Medical Records",
      "Prescription Refill",
    ],
    Doctors: [
      "Doctor Login",
      "Dashboard",
      "Appointments",
      "Patient Records",
      "E-Prescription",
    ],
    Pharmacy: [
      "Browse Medicines",
      "Pharmacy Login",
      "Prescription Validation",
      "Inventory",
      "Orders",
    ],
    Support: ["Help Center", "Contact Support", "FAQ", "Emergency Services"],
  };

  return (
    <Paper
      component="footer"
      elevation={0}
      sx={{
        mt: "auto",
        pt: 6,
        background:
          theme.palette.mode === "dark"
            ? "linear-gradient(135deg,#111,#1f1f1f)"
            : "linear-gradient(135deg,#fafafa,#ececec)",
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      {/* Scroll to top */}
      <IconButton
        onClick={handleScrollToTop}
        sx={{
          position: "fixed",
          bottom: 30,
          right: 30,
          bgcolor: "primary.main",
          color: "#fff",
          width: 52,
          height: 52,
          boxShadow: 3,
          "&:hover": { bgcolor: "primary.dark" },
        }}
      >
        <ArrowUpward />
      </IconButton>

      <Container maxWidth="xl">
        <Grid container spacing={6}>
          {/* Brand Section */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <MedicalServices sx={{ fontSize: 36, mr: 1, color: "primary.main" }} />
              <Typography variant="h5" fontWeight={700}>
                MediConnect
              </Typography>
            </Box>

            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Connecting patients, doctors, and pharmacies with a seamless digital
              healthcare experience.
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Security sx={{ mr: 1, color: "success.main" }} />
              <Typography variant="body2" color="success.main">
                HIPAA Compliant • Secure Platform
              </Typography>
            </Box>

            {/* Contact */}
            <List dense>
              <ListItem>
                <Phone sx={{ color: "primary.main", mr: 1 }} />
                <ListItemText primary="+1 (555) 123-HELP" />
              </ListItem>

              <ListItem>
                <Email sx={{ color: "primary.main", mr: 1 }} />
                <ListItemText primary="support@mediconnect.com" />
              </ListItem>

              <ListItem>
                <LocationOn sx={{ color: "primary.main", mr: 1 }} />
                <ListItemText primary="123 Healthcare Ave, Medical City" />
              </ListItem>

              <ListItem>
                <AccessTime sx={{ color: "primary.main", mr: 1 }} />
                <ListItemText primary="24/7 Emergency Support" />
              </ListItem>
            </List>

            {/* Social Icons */}
            <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
              {[Facebook, Twitter, LinkedIn, Instagram, WhatsApp].map((Icon, i) => (
                <IconButton
                  key={i}
                  sx={{
                    border: "1px solid",
                    borderColor: "primary.main",
                    color: "primary.main",
                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "#fff",
                    },
                  }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Sections */}
          <Grid item xs={12} md={8}>
            <Grid container spacing={4}>
              {Object.entries(sections).map(([title, items]) => (
                <Grid item xs={6} sm={3} key={title}>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    color="primary.main"
                    gutterBottom
                  >
                    {title}
                  </Typography>

                  {items.map((item) => (
                    <Typography
                      key={item}
                      sx={{
                        color: "text.secondary",
                        fontSize: ".9rem",
                        mb: 1,
                        cursor: "pointer",
                        "&:hover": { color: "primary.main" },
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Bottom */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            pb: 3,
          }}
        >
          <Typography color="text.secondary">
            © {currentYear} MediConnect. All Rights Reserved.
          </Typography>

          <Box sx={{ display: "flex", gap: 3 }}>
            <Link sx={{ color: "text.secondary" }}>Privacy</Link>
            <Link sx={{ color: "text.secondary" }}>Terms</Link>
            <Link sx={{ color: "text.secondary" }}>HIPAA</Link>
          </Box>
        </Box>

        {/* Badges */}
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Chip label="SSL Secure" sx={{ mx: 1 }} />
          <Chip label="HIPAA" sx={{ mx: 1 }} />
          <Chip label="GDPR Ready" sx={{ mx: 1 }} />
          <Chip label="24/7 Monitoring" sx={{ mx: 1 }} />
        </Box>
      </Container>

      {/* Emergency */}
      <Box sx={{ py: 1.5, bgcolor: "error.main", color: "#fff", textAlign: "center" }}>
        🚨 For medical emergencies call your local emergency number.
      </Box>

      {/* Feedback Dialog */}
      <Dialog open={feedbackOpen} onClose={() => setFeedbackOpen(false)} fullWidth>
        <DialogTitle>Send Feedback</DialogTitle>
        <DialogContent>
          {submitted ? (
            <Alert severity="success">Thank you for your feedback!</Alert>
          ) : (
            <>
              <TextField
                margin="normal"
                label="Your Email (Optional)"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <TextField
                margin="normal"
                label="Your Feedback"
                fullWidth
                multiline
                rows={4}
                value={feedback}
                required
                onChange={(e) => setFeedback(e.target.value)}
              />
            </>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setFeedbackOpen(false)}>Cancel</Button>
          {!submitted && (
            <Button variant="contained" onClick={handleFeedbackSubmit}>
              Submit
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default Footer;
