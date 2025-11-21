import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  TrendingFlat
} from '@mui/icons-material';

const PerformanceMetrics = ({ data, detailed = false }) => {
  // Mock data if not provided
  const metricsData = data || {
    responseTime: 120,
    uptime: 99.9,
    requests: 12500,
    errors: 5
  };

  const getTrendIcon = (value, isPositiveGood = true) => {
    if (value > 0) {
      return isPositiveGood ? 
        <TrendingUp sx={{ color: 'success.main', fontSize: 16 }} /> : 
        <TrendingUp sx={{ color: 'error.main', fontSize: 16 }} />;
    } else if (value < 0) {
      return isPositiveGood ? 
        <TrendingDown sx={{ color: 'error.main', fontSize: 16 }} /> : 
        <TrendingDown sx={{ color: 'success.main', fontSize: 16 }} />;
    }
    return <TrendingFlat sx={{ color: 'warning.main', fontSize: 16 }} />;
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Performance Metrics
        </Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography variant="h4" color="primary" fontWeight="bold">
                {metricsData.responseTime}ms
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Response Time
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                {getTrendIcon(-5, true)}
                <Typography variant="caption" sx={{ ml: 0.5 }}>5% faster</Typography>
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography variant="h4" color="success" fontWeight="bold">
                {metricsData.uptime}%
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Uptime
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                {getTrendIcon(0.1, true)}
                <Typography variant="caption" sx={{ ml: 0.5 }}>0.1% increase</Typography>
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography variant="h4" color="info" fontWeight="bold">
                {metricsData.requests.toLocaleString()}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Requests/Day
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                {getTrendIcon(12, true)}
                <Typography variant="caption" sx={{ ml: 0.5 }}>12% increase</Typography>
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography variant="h4" color="error" fontWeight="bold">
                {metricsData.errors}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Errors
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                {getTrendIcon(-2, false)}
                <Typography variant="caption" sx={{ ml: 0.5 }}>2 less errors</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
        
        {detailed && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Detailed Metrics
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Detailed performance analytics would be displayed here in a real application.
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default PerformanceMetrics;