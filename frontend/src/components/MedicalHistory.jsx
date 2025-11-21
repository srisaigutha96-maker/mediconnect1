import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const MedicalHistory = () => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Medical History
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Medical history component placeholder
        </Typography>
      </CardContent>
    </Card>
  );
};

export default MedicalHistory;