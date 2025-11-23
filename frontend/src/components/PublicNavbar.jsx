import React from 'react';
import { Box, Container, Button, Typography } from '@mui/material';
import { LocalHospital } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const PublicNavbar = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      py: 2
    }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Left - Logo/Name */}
          <Box 
            sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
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
      </Container>
    </Box>
  );
};

export default PublicNavbar;
