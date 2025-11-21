import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';

const MaintenancePage = () => {
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh', 
      textAlign: 'center',
      p: 3
    }}>
      <BuildIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
      <Typography variant="h3" component="h1" gutterBottom>
        System Under Maintenance
      </Typography>
      <Typography variant="h6" color="text.secondary" paragraph>
        We're currently performing scheduled maintenance to improve your experience.
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Please check back shortly. We appreciate your patience.
      </Typography>
      <Button variant="contained" color="primary" size="large">
        Refresh Page
      </Button>
    </Box>
  );
};

export default MaintenancePage;