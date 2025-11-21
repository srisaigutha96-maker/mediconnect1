import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const TermsOfService = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ py: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          Terms of Service
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph align="center">
          Last Updated: November 20, 2025
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Acceptance of Terms
        </Typography>
        <Typography variant="body1" paragraph>
          By accessing or using the MediConnect platform and related services, you agree to be bound by 
          these Terms of Service and all applicable laws and regulations. If you do not agree with any 
          of these terms, you are prohibited from using or accessing this site.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Description of Service
        </Typography>
        <Typography variant="body1" paragraph>
          MediConnect provides a healthcare platform that connects patients, doctors, and pharmacies 
          for appointment scheduling, teleconsultations, prescription management, and pharmacy services. 
          The platform is intended for informational and facilitation purposes only and does not 
          constitute medical advice.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          User Accounts
        </Typography>
        <Typography variant="body1" paragraph>
          To access certain features of our services, you may be required to create an account. You agree 
          to provide accurate, current, and complete information during the registration process and to 
          update such information to keep it accurate, current, and complete.
        </Typography>
        <Typography variant="body1" paragraph>
          You are responsible for maintaining the confidentiality of your account credentials and for 
          all activities that occur under your account. You agree to notify us immediately of any 
          unauthorized use of your account.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          User Responsibilities
        </Typography>
        <Typography variant="body1" paragraph>
          You agree to use our services only for lawful purposes and in accordance with these Terms. 
          You agree not to:
        </Typography>
        <ul>
          <li>Violate any applicable laws or regulations</li>
          <li>Impersonate any person or entity</li>
          <li>Interfere with or disrupt the services</li>
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>Transmit any harmful or malicious code</li>
          <li>Use our services to harm others or engage in fraudulent activities</li>
        </ul>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Healthcare Services Disclaimer
        </Typography>
        <Typography variant="body1" paragraph>
          MediConnect is a technology platform that facilitates connections between users and healthcare 
          providers. We do not provide medical advice, diagnosis, or treatment. The healthcare services 
          are provided solely by licensed healthcare professionals.
        </Typography>
        <Typography variant="body1" paragraph>
          You should always consult with a qualified healthcare professional before making any medical 
          decisions. We do not endorse or recommend any specific healthcare providers, treatments, 
          or medications.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Intellectual Property
        </Typography>
        <Typography variant="body1" paragraph>
          All content, features, and functionality on our platform, including but not limited to text, 
          graphics, logos, icons, images, audio clips, digital downloads, data compilations, and 
          software, are the exclusive property of MediConnect or its licensors and are protected by 
          international copyright laws.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Limitation of Liability
        </Typography>
        <Typography variant="body1" paragraph>
          To the fullest extent permitted by law, MediConnect shall not be liable for any direct, 
          indirect, incidental, special, consequential, or exemplary damages, including but not limited 
          to damages for loss of profits, goodwill, use, data, or other intangible losses resulting 
          from the use or inability to use our services.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Termination
        </Typography>
        <Typography variant="body1" paragraph>
          We may terminate or suspend your account and access to our services immediately, without 
          prior notice, for any reason whatsoever, including without limitation if you breach the Terms.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Governing Law
        </Typography>
        <Typography variant="body1" paragraph>
          These Terms shall be governed and construed in accordance with the laws of [Your Jurisdiction], 
          without regard to its conflict of law provisions.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Changes to Terms
        </Typography>
        <Typography variant="body1" paragraph>
          We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
          We will provide notice of any significant changes by updating the "Last Updated" date at the 
          top of this page.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Contact Us
        </Typography>
        <Typography variant="body1" paragraph>
          If you have any questions about these Terms of Service, please contact us at:
        </Typography>
        <Typography variant="body1" paragraph>
          MediConnect Legal Team<br />
          Email: legal@mediconnect.com<br />
          Phone: +1 (555) 123-4567
        </Typography>
      </Box>
    </Container>
  );
};

export default TermsOfService;