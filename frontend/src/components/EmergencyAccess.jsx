import React, { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Alert,
  IconButton,
  InputAdornment
} from '@mui/material';
import { 
  Emergency as EmergencyIcon,
  Visibility,
  VisibilityOff,
  Security,
  LocalHospital
} from '@mui/icons-material';

const EmergencyAccess = () => {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emergencyCode, setEmergencyCode] = useState('');
  const [error, setError] = useState('');

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEmergencyCode('');
    setError('');
    setShowPassword(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would verify the emergency code
    if (emergencyCode.length >= 6) {
      // Grant emergency access
      alert('Emergency access granted!');
      handleClose();
    } else {
      setError('Invalid emergency code');
    }
  };

  return (
    <>
      <IconButton
        onClick={handleClickOpen}
        sx={{
          position: 'fixed',
          bottom: 16,
          right: 16,
          bgcolor: 'error.main',
          color: 'white',
          '&:hover': {
            bgcolor: 'error.dark',
          },
          zIndex: 1000
        }}
      >
        <EmergencyIcon />
      </IconButton>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <EmergencyIcon color="error" />
            <span>Emergency Access</span>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Box sx={{ mt: 1 }}>
            <Alert severity="warning" sx={{ mb: 2 }}>
              Emergency access should only be used in critical situations
            </Alert>
            
            <Typography variant="body2" color="text.secondary" paragraph>
              Enter your emergency access code to bypass normal authentication.
              This action will be logged for security purposes.
            </Typography>
            
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                autoFocus
                margin="dense"
                label="Emergency Code"
                type={showPassword ? "text" : "password"}
                fullWidth
                variant="outlined"
                value={emergencyCode}
                onChange={(e) => setEmergencyCode(e.target.value)}
                error={!!error}
                helperText={error}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Security />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Box>
          </Box>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            color="error"
            startIcon={<LocalHospital />}
          >
            Access
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default EmergencyAccess;