import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const PendingPrescriptions = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Pending Prescriptions
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Pending prescriptions component placeholder
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PendingPrescriptions;