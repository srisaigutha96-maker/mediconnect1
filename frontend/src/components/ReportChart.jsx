import React from 'react';
import {
  Box,
  Typography,
  Paper
} from '@mui/material';

const ReportChart = ({ data = {}, type = 'line' }) => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Report Chart
      </Typography>
      <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="body2" color="textSecondary">
          Chart visualization will be implemented here
        </Typography>
      </Box>
    </Paper>
  );
};

export default ReportChart;

