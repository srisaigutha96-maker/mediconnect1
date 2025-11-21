import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box
} from '@mui/material';

const TermsModal = ({ open, onClose, onAccept }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Terms and Conditions</DialogTitle>
      <DialogContent dividers>
        <Typography variant="h6" gutterBottom>
          MediConnect Terms of Service
        </Typography>
        <Typography variant="body2" paragraph>
          By using MediConnect, you agree to these terms and conditions. Please read them carefully.
        </Typography>
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          1. Acceptance of Terms
        </Typography>
        <Typography variant="body2" paragraph>
          By accessing or using the MediConnect platform, you agree to be bound by these Terms of Service 
          and all applicable laws and regulations.
        </Typography>
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          2. Description of Service
        </Typography>
        <Typography variant="body2" paragraph>
          MediConnect provides a healthcare platform that connects patients, doctors, and pharmacies 
          for appointment scheduling, teleconsultations, prescription management, and pharmacy services.
        </Typography>
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          3. User Responsibilities
        </Typography>
        <Typography variant="body2" paragraph>
          You agree to use our services only for lawful purposes and in accordance with these Terms. 
          You agree not to violate any applicable laws or regulations.
        </Typography>
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          4. Privacy
        </Typography>
        <Typography variant="body2" paragraph>
          Your privacy is important to us. Please review our Privacy Policy, which explains how we 
          collect, use, and share your information.
        </Typography>
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          5. Disclaimer
        </Typography>
        <Typography variant="body2" paragraph>
          MediConnect is a technology platform that facilitates connections between users and healthcare 
          providers. We do not provide medical advice, diagnosis, or treatment.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onAccept} variant="contained" color="primary">
          I Accept
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TermsModal;