import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

const PasswordStrength = ({ password }) => {
  // Simple password strength calculation
  const calculateStrength = (pwd) => {
    if (!pwd) return 0;
    
    let strength = 0;
    if (pwd.length >= 8) strength += 25;
    if (/[A-Z]/.test(pwd)) strength += 25;
    if (/[0-9]/.test(pwd)) strength += 25;
    if (/[^A-Za-z0-9]/.test(pwd)) strength += 25;
    
    return strength;
  };

  const strength = calculateStrength(password);
  let strengthLabel = 'Very Weak';
  let strengthColor = 'error';

  if (strength >= 75) {
    strengthLabel = 'Strong';
    strengthColor = 'success';
  } else if (strength >= 50) {
    strengthLabel = 'Medium';
    strengthColor = 'warning';
  } else if (strength >= 25) {
    strengthLabel = 'Weak';
    strengthColor = 'secondary';
  }

  return (
    <Box sx={{ mt: 1 }}>
      <Typography variant="body2" color="text.secondary">
        Password Strength: {strengthLabel}
      </Typography>
      <LinearProgress 
        variant="determinate" 
        value={strength} 
        color={strengthColor}
        sx={{ mt: 0.5 }}
      />
    </Box>
  );
};

export default PasswordStrength;