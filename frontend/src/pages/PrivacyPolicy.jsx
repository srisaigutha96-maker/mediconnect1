import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const PrivacyPolicy = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ py: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          Privacy Policy
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph align="center">
          Last Updated: November 20, 2025
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Introduction
        </Typography>
        <Typography variant="body1" paragraph>
          MediConnect ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
          explains how we collect, use, disclose, and safeguard your information when you use our healthcare 
          platform and related services.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Information We Collect
        </Typography>
        <Typography variant="h6" gutterBottom>
          Personal Information
        </Typography>
        <Typography variant="body1" paragraph>
          We collect personal information that you provide directly to us, including:
        </Typography>
        <ul>
          <li>Name, date of birth, gender</li>
          <li>Contact information (email address, phone number, mailing address)</li>
          <li>Health information (medical history, prescriptions, allergies, conditions)</li>
          <li>Insurance information</li>
          <li>Payment information</li>
          <li>Professional credentials (for healthcare providers)</li>
        </ul>

        <Typography variant="h6" gutterBottom>
          Usage Information
        </Typography>
        <Typography variant="body1" paragraph>
          We automatically collect information about your interaction with our services, including:
        </Typography>
        <ul>
          <li>Device information (IP address, browser type, operating system)</li>
          <li>Usage data (pages visited, features used, time spent)</li>
          <li>Log information (access times, error reports)</li>
        </ul>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          How We Use Your Information
        </Typography>
        <Typography variant="body1" paragraph>
          We use your information for various purposes, including:
        </Typography>
        <ul>
          <li>Providing and improving our services</li>
          <li>Facilitating appointments and consultations</li>
          <li>Processing prescriptions and pharmacy orders</li>
          <li>Communicating with you about your account and services</li>
          <li>Complying with legal and regulatory requirements</li>
          <li>Protecting against fraud and unauthorized access</li>
          <li>Conducting research and analytics (in de-identified form)</li>
        </ul>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Information Sharing and Disclosure
        </Typography>
        <Typography variant="body1" paragraph>
          We may share your information in the following circumstances:
        </Typography>
        <ul>
          <li>With healthcare providers involved in your care</li>
          <li>With pharmacies for prescription fulfillment</li>
          <li>With insurance companies for claims processing</li>
          <li>With service providers who assist us in operating our platform</li>
          <li>When required by law or to protect our rights and safety</li>
          <li>With your explicit consent</li>
        </ul>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Data Security
        </Typography>
        <Typography variant="body1" paragraph>
          We implement appropriate technical and organizational measures to protect your personal 
          information against unauthorized access, alteration, disclosure, or destruction. All health 
          information is encrypted both in transit and at rest.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Your Rights
        </Typography>
        <Typography variant="body1" paragraph>
          Depending on your location, you may have certain rights regarding your personal information, 
          including the right to access, correct, delete, or restrict the processing of your data. 
          You may also have the right to data portability and to object to certain processing activities.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Children's Privacy
        </Typography>
        <Typography variant="body1" paragraph>
          Our services are not intended for individuals under the age of 18. We do not knowingly collect 
          personal information from children. If we become aware that we have collected personal 
          information from a child, we will take steps to delete such information.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Changes to This Privacy Policy
        </Typography>
        <Typography variant="body1" paragraph>
          We may update this Privacy Policy from time to time. We will notify you of any changes by 
          posting the new Privacy Policy on this page and updating the "Last Updated" date.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
          Contact Us
        </Typography>
        <Typography variant="body1" paragraph>
          If you have any questions about this Privacy Policy, please contact us at:
        </Typography>
        <Typography variant="body1" paragraph>
          MediConnect Privacy Team<br />
          Email: privacy@mediconnect.com<br />
          Phone: +1 (555) 123-4567
        </Typography>
      </Box>
    </Container>
  );
};

export default PrivacyPolicy;