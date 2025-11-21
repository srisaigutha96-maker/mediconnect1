import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const PatientHistory = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Patient History
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Patient history component placeholder
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PatientHistory;