import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import WifiIcon from '@mui/icons-material/Wifi';
import WifiOffIcon from '@mui/icons-material/WifiOff';

const NetworkStatus = ({ isOnline = true }) => {
  return (
    <Box sx={{ position: 'fixed', top: 16, right: 16, zIndex: 9999 }}>
      {isOnline ? (
        <Chip
          icon={<WifiIcon />}
          label="Online"
          color="success"
          variant="outlined"
        />
      ) : (
        <Chip
          icon={<WifiOffIcon />}
          label="Offline"
          color="error"
          variant="filled"
        />
      )}
    </Box>
  );
};

export default NetworkStatus;