import React from 'react';
import {
  Box,
  Typography,
  Container,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Grid
} from '@mui/material';
import {
  ExpandMore,
  AccountCircle,
  EventNote,
  LocalPharmacy,
  Description,
  HelpOutline
} from '@mui/icons-material';

const Help = () => {
  const faqs = [
    {
      question: 'How do I create an account?',
      answer: 'To create an account, click on the "Sign Up" button in the top right corner. Select your user type (Patient, Doctor, or Pharmacy) and fill in the required information. You will receive a confirmation email to verify your account.'
    },
    {
      question: 'How do I book an appointment with a doctor?',
      answer: 'After logging in as a patient, navigate to the "Book Appointment" section. You can search for doctors by specialty, location, or name. Select a suitable time slot and confirm your appointment. You will receive a confirmation email with the details.'
    },
    {
      question: 'How do I upload a prescription?',
      answer: 'Doctors can upload prescriptions after a consultation by navigating to the "Upload Prescription" section in their dashboard. Fill in the medication details and any special instructions. The prescription will be sent to the patient and connected pharmacies.'
    },
    {
      question: 'How do I validate a prescription at my pharmacy?',
      answer: 'Pharmacies can validate prescriptions by logging into their dashboard and navigating to the "Validate Prescription" section. Enter the prescription code provided by the patient or search by patient information. Verify the prescription details and mark it as filled.'
    },
    {
      question: 'Is my health information secure?',
      answer: 'Yes, we take data security very seriously. All health information is encrypted both in transit and at rest. We comply with healthcare privacy regulations and never sell or share your personal health information with third parties without your explicit consent.'
    }
  ];

  const helpTopics = [
    {
      title: 'Patient Help',
      icon: <AccountCircle />,
      topics: [
        'Creating and managing your profile',
        'Booking and managing appointments',
        'Viewing medical records and prescriptions',
        'Communicating with doctors',
        'Managing insurance information'
      ]
    },
    {
      title: 'Doctor Help',
      icon: <EventNote />,
      topics: [
        'Setting up your profile and availability',
        'Managing appointments and schedules',
        'Uploading prescriptions',
        'Accessing patient records',
        'Teleconsultation features'
      ]
    },
    {
      title: 'Pharmacy Help',
      icon: <LocalPharmacy />,
      topics: [
        'Managing inventory and stock',
        'Validating prescriptions',
        'Processing orders',
        'Managing supplier information',
        'Generating reports'
      ]
    }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Help Center
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Find answers to common questions and learn how to use MediConnect
        </Typography>
      </Box>

      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" gutterBottom>
          Frequently Asked Questions
        </Typography>
        {faqs.map((faq, index) => (
          <Accordion key={index} sx={{ mb: 2 }}>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography variant="h6">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" gutterBottom>
          Help by User Type
        </Typography>
        <Grid container spacing={3}>
          {helpTopics.map((topic, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card>
                <CardHeader
                  avatar={topic.icon}
                  title={topic.title}
                />
                <Divider />
                <CardContent>
                  <List>
                    {topic.topics.map((item, itemIndex) => (
                      <ListItem key={itemIndex} disableGutters>
                        <ListItemIcon>
                          <Description />
                        </ListItemIcon>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ py: 4, textAlign: 'center', bgcolor: 'background.paper', borderRadius: 2 }}>
        <HelpOutline sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Need More Help?
        </Typography>
        <Typography variant="body1" paragraph>
          If you can't find what you're looking for, our support team is here to help.
        </Typography>
        <Typography variant="body1">
          Contact us at support@mediconnect.com or call +1 (555) 123-4567
        </Typography>
      </Box>
    </Container>
  );
};

export default Help;