import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent
} from '@mui/material';
import {
  TrendingUp
} from '@mui/icons-material';

const EarningsChart = ({ data }) => {
  // Mock data for the chart
  const chartData = data || {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    values: [1200, 1900, 1500, 2200, 1800, 2500]
  };

  // Calculate max value for scaling
  const maxValue = Math.max(...chartData.values);

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <TrendingUp sx={{ mr: 1, color: 'success.main' }} />
          <Typography variant="h6">Earnings Overview</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'flex-end', height: 200, gap: 1, mt: 2 }}>
          {chartData.values.map((value, index) => (
            <Box key={index} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <Box
                sx={{
                  width: '100%',
                  height: `${(value / maxValue) * 100}%`,
                  bgcolor: 'success.main',
                  borderRadius: '4px 4px 0 0',
                  transition: 'height 0.3s ease'
                }}
              />
              <Typography variant="caption" sx={{ mt: 1 }}>
                {chartData.labels[index]}
              </Typography>
            </Box>
          ))}
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
          <Typography variant="body2" color="textSecondary">
            Last 6 months
          </Typography>
          <Typography variant="body2">
            Total: ${chartData.values.reduce((a, b) => a + b, 0).toLocaleString()}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default EarningsChart;