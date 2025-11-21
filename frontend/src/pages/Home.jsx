import React from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActions, 
  Button, 
  Container,
  Divider
} from '@mui/material';
import { 
  LocalHospital, 
  EventNote, 
  LocalPharmacy, 
  People
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Find Doctors',
      description: 'Connect with experienced healthcare professionals',
      icon: <LocalHospital sx={{ fontSize: 40 }} />,
      color: 'primary.main',
      action: () => navigate('/login')
    },
    {
      title: 'Book Appointments',
      description: 'Schedule consultations at your convenience',
      icon: <EventNote sx={{ fontSize: 40 }} />,
      color: 'secondary.main',
      action: () => navigate('/login')
    },
    {
      title: 'Pharmacy Services',
      description: 'Order prescriptions and medications online',
      icon: <LocalPharmacy sx={{ fontSize: 40 }} />,
      color: 'success.main',
      action: () => navigate('/login')
    },
    {
      title: 'Patient Records',
      description: 'Securely store and access your medical history',
      icon: <People sx={{ fontSize: 40 }} />,
      color: 'info.main',
      action: () => navigate('/login')
    }
  ];



  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to MediConnect
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Your comprehensive healthcare platform for appointments, consultations, and pharmacy management
        </Typography>
      </Box>

      <Grid container spacing={4} sx={{ mb: 8 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Box sx={{ color: feature.color, mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography gutterBottom variant="h5" component="h2">
                  {feature.title}
                </Typography>
                <Typography>
                  {feature.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                <Button 
                  size="small" 
                  variant="outlined"
                  onClick={feature.action}
                >
                  Get Started
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Patient Login Section - Prominent */}
      <Box sx={{ py: 6, mb: 6, bgcolor: 'primary.light', borderRadius: 2, p: 4 }}>
        <Typography variant="h4" gutterBottom align="center" sx={{ mb: 1, color: 'primary.contrastText' }}>
          Patient Portal
        </Typography>
        <Typography variant="body1" align="center" paragraph sx={{ mb: 4, color: 'primary.contrastText' }}>
          Access your health records, book appointments, and manage your medical care
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button 
            variant="contained" 
            size="large"
            sx={{ 
              bgcolor: 'background.paper',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'background.paper',
                opacity: 0.9
              }
            }}
            onClick={() => navigate('/login')}
          >
            Patient Login
          </Button>
          <Button 
            variant="outlined" 
            size="large"
            sx={{ 
              borderColor: 'background.paper',
              color: 'background.paper',
              '&:hover': {
                borderColor: 'background.paper',
                bgcolor: 'background.paper',
                color: 'primary.main'
              }
            }}
            onClick={() => navigate('/patient/signup')}
          >
            Sign Up
          </Button>
        </Box>
      </Box>



      <Divider sx={{ my: 4 }} />

      <Box sx={{ py: 6, textAlign: 'center', bgcolor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom>
          Trusted by Healthcare Professionals
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Join thousands of doctors, patients, and pharmacies using MediConnect to streamline healthcare services.
        </Typography>
        <Button 
          variant="contained" 
          size="large" 
          sx={{ mt: 2 }}
          onClick={() => navigate('/patient/signup')}
        >
          Get Started Today
        </Button>
      </Box>
    </Container>
  );
};

export default Home;