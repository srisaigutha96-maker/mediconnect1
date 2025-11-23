import React from 'react';
import { Box, Typography, Container, Grid, Card, CardContent } from '@mui/material';
import { LocalHospital, People, Security, Speed } from '@mui/icons-material';
import PublicNavbar from '../components/PublicNavbar';
import Footer from '../components/Footer';

const About = () => {
  const values = [
    {
      title: 'Patient Care',
      description: 'We prioritize patient well-being and satisfaction in everything we do.',
      icon: <LocalHospital sx={{ fontSize: 40 }} />
    },
    {
      title: 'Expert Team',
      description: 'Our platform connects you with qualified healthcare professionals.',
      icon: <People sx={{ fontSize: 40 }} />
    },
    {
      title: 'Data Security',
      description: 'Your health information is protected with industry-leading security measures.',
      icon: <Security sx={{ fontSize: 40 }} />
    },
    {
      title: 'Efficiency',
      description: 'Streamlined processes to save you time and reduce healthcare costs.',
      icon: <Speed sx={{ fontSize: 40 }} />
    }
  ];

  return (
    <Box sx={{ bgcolor: '#F5F5F5', minHeight: '100vh' }}>
      <PublicNavbar />
      <Container maxWidth="lg">
      <Box sx={{ py: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          About MediConnect
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph align="center">
          Revolutionizing healthcare through technology and innovation
        </Typography>
      </Box>

      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" gutterBottom>
          Our Mission
        </Typography>
        <Typography variant="body1" paragraph>
          MediConnect is dedicated to bridging the gap between patients and healthcare providers through 
          innovative technology solutions. We believe that quality healthcare should be accessible, 
          convenient, and affordable for everyone.
        </Typography>
        <Typography variant="body1" paragraph>
          Our platform empowers patients to take control of their health journey while providing 
          healthcare professionals with the tools they need to deliver exceptional care.
        </Typography>
      </Box>

      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" gutterBottom>
          Our Values
        </Typography>
        <Grid container spacing={4}>
          {values.map((value, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ color: 'primary.main', mb: 2 }}>
                    {value.icon}
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3">
                    {value.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {value.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ py: 6, bgcolor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom>
          Our Story
        </Typography>
        <Typography variant="body1" paragraph>
          Founded in 2023, MediConnect began with a simple idea: healthcare should be easier to access 
          and manage. What started as a small team of healthcare professionals and technologists has 
          grown into a comprehensive platform serving thousands of patients and providers.
        </Typography>
        <Typography variant="body1">
          Today, we continue to innovate and expand our services to meet the evolving needs of the 
          healthcare community, always keeping our core mission at the heart of everything we do.
        </Typography>
      </Box>
      </Container>
      <Footer />
    </Box>
  );
};

export default About;