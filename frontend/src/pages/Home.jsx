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
  Divider,
  Paper,
  Avatar,
  Chip,
  TextField,
  InputAdornment,
  IconButton
} from '@mui/material';
import { 
  LocalHospital, 
  EventNote, 
  LocalPharmacy, 
  People,
  Search,
  LocalShipping,
  VerifiedUser,
  AttachMoney,
  Schedule,
  Star,
  ArrowForward,
  Phone,
  Email,
  LocationOn,
  Medication,
  VideoCall,
  Assignment
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: 'Order Medicines',
      description: 'Prescription & OTC products delivered to your doorstep',
      icon: <Medication sx={{ fontSize: 50 }} />,
      color: '#00A651',
      bgColor: '#E8F5E9',
      action: () => navigate('/login')
    },
    {
      title: 'Book Lab Tests',
      description: 'Home sample collection & reports online',
      icon: <Assignment sx={{ fontSize: 50 }} />,
      color: '#2196F3',
      bgColor: '#E3F2FD',
      action: () => navigate('/login')
    },
    {
      title: 'Consult Doctors',
      description: 'Video consultation with certified doctors',
      icon: <VideoCall sx={{ fontSize: 50 }} />,
      color: '#FF6B6B',
      bgColor: '#FFEBEE',
      action: () => navigate('/login')
    },
    {
      title: 'Health Records',
      description: 'Store & access your medical history anytime',
      icon: <People sx={{ fontSize: 50 }} />,
      color: '#9C27B0',
      bgColor: '#F3E5F5',
      action: () => navigate('/login')
    }
  ];

  const benefits = [
    {
      icon: <LocalShipping sx={{ fontSize: 40 }} />,
      title: 'Free Delivery',
      description: 'On orders above ₹999'
    },
    {
      icon: <VerifiedUser sx={{ fontSize: 40 }} />,
      title: '100% Authentic',
      description: 'Genuine medicines guaranteed'
    },
    {
      icon: <AttachMoney sx={{ fontSize: 40 }} />,
      title: 'Best Prices',
      description: 'Save up to 25% on medicines'
    },
    {
      icon: <Schedule sx={{ fontSize: 40 }} />,
      title: '24/7 Service',
      description: 'Round the clock support'
    }
  ];

  const popularCategories = [
    'Diabetes Care',
    'Heart Care',
    'Vitamins & Supplements',
    'Pain Relief',
    'Skin Care',
    'Baby Care',
    'Ayurveda',
    'Personal Care'
  ];



  return (
    <Box sx={{ bgcolor: '#F5F5F5', minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <Container maxWidth="lg">
          {/* Top Header Bar */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2 }}>
            {/* Left - Logo/Name */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocalHospital sx={{ fontSize: 40 }} />
              <Typography variant="h4" fontWeight="bold">
                MediConnect
              </Typography>
            </Box>

            {/* Center - Navigation Menu */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
              <Button 
                color="inherit"
                sx={{ fontSize: '1rem', fontWeight: 500, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/')}
              >
                Home
              </Button>
              <Button 
                color="inherit"
                sx={{ fontSize: '1rem', fontWeight: 500, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/medicines')}
              >
                Pharmacy
              </Button>
              <Button 
                color="inherit"
                sx={{ fontSize: '1rem', fontWeight: 500, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/about')}
              >
                About Us
              </Button>
              <Button 
                color="inherit"
                sx={{ fontSize: '1rem', fontWeight: 500, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                onClick={() => navigate('/contact')}
              >
                Contact
              </Button>
            </Box>

            {/* Right - Login and Sign Up */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button 
                variant="outlined" 
                sx={{ 
                  borderColor: 'white',
                  color: 'white',
                  '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' }
                }}
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
              <Button 
                variant="contained" 
                sx={{ 
                  bgcolor: 'white',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
                onClick={() => navigate('/patient/signup')}
              >
                Sign Up
              </Button>
            </Box>
          </Box>

          {/* Search Bar Below Header */}
          <Box sx={{ py: 3, maxWidth: 800, mx: 'auto' }}>
            <Paper elevation={3} sx={{ p: 1, borderRadius: 2, bgcolor: 'white' }}>
              <TextField
                fullWidth
                placeholder="Search for medicines, lab tests, doctors..."
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: 'primary.main' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <Button variant="contained" sx={{ borderRadius: 1 }}>
                      Search
                    </Button>
                  ),
                  sx: { border: 'none', '& fieldset': { border: 'none' } }
                }}
              />
            </Paper>
          </Box>

          {/* Hero Content */}
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
              Your Health, Our Priority
            </Typography>
            <Typography variant="h5" paragraph sx={{ mb: 4 }}>
              Order medicines, book lab tests, and consult doctors online
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" gutterBottom align="center" fontWeight="bold" sx={{ mb: 4 }}>
          Our Services
        </Typography>
        <Grid container spacing={3}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                sx={{ 
                  height: '100%',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 6
                  }
                }}
                onClick={service.action}
              >
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Box 
                    sx={{ 
                      bgcolor: service.bgColor,
                      color: service.color,
                      borderRadius: '50%',
                      width: 80,
                      height: 80,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    {service.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {service.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                  <Button size="small" endIcon={<ArrowForward />}>
                    Explore
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Popular Categories */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" gutterBottom align="center" fontWeight="bold" sx={{ mb: 4 }}>
          Popular Categories
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
          {popularCategories.map((category, index) => (
            <Chip
              key={index}
              label={category}
              onClick={() => navigate('/login')}
              sx={{ 
                py: 2.5,
                px: 1,
                fontSize: '1rem',
                fontWeight: 500,
                cursor: 'pointer',
                '&:hover': {
                  bgcolor: 'primary.main',
                  color: 'white'
                }
              }}
            />
          ))}
        </Box>
      </Container>



      {/* Stats Section */}
    <Container maxWidth="lg" sx={{ py: 6 }}>
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
    }}
  >
    <Grid
      container
      spacing={4}
      sx={{ 
        textAlign: "center",
        maxWidth: "900px",     // keeps it centered and not too wide
        justifyContent: "center"
      }}
    >
      <Grid item xs={6} sm={3}>
        <Typography variant="h3" color="primary" fontWeight="bold">500+</Typography>
        <Typography variant="body1" color="text.secondary">Doctors</Typography>
      </Grid>

      <Grid item xs={6} sm={3}>
        <Typography variant="h3" color="primary" fontWeight="bold">10K+</Typography>
        <Typography variant="body1" color="text.secondary">Happy Patients</Typography>
      </Grid>

      <Grid item xs={6} sm={3}>
        <Typography variant="h3" color="primary" fontWeight="bold">50K+</Typography>
        <Typography variant="body1" color="text.secondary">Medicines</Typography>
      </Grid>

      <Grid item xs={6} sm={3}>
        <Typography variant="h3" color="primary" fontWeight="bold">24/7</Typography>
        <Typography variant="body1" color="text.secondary">Support</Typography>
      </Grid>
    </Grid>
  </Box>
</Container>

      {/* Benefits Section */}
      <Box sx={{ bgcolor: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {benefits.map((benefit, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ color: 'primary.main', mb: 2 }}>
                    {benefit.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    {benefit.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {benefit.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>


      <Footer />
    </Box>
  );
};

export default Home;