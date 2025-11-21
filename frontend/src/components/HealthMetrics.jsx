import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  LinearProgress,
  Chip
} from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

const HealthMetrics = ({ metrics = {}, patientId }) => {
  const defaultMetrics = {
    bloodPressure: { value: '120/80', status: 'normal', trend: 'stable' },
    heartRate: { value: 72, status: 'normal', trend: 'stable' },
    weight: { value: 70, status: 'normal', trend: 'stable' },
    bloodSugar: { value: 95, status: 'normal', trend: 'stable' }
  };

  const displayMetrics = { ...defaultMetrics, ...metrics };

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
        return 'success';
      case 'warning':
        return 'warning';
      case 'critical':
        return 'error';
      default:
        return 'default';
    }
  };

  const MetricCard = ({ title, value, status, trend, unit = '' }) => (
    <Card>
      <CardContent>
        <Typography variant="subtitle2" color="textSecondary" gutterBottom>
          {title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h5">
            {value} {unit}
          </Typography>
          {trend === 'up' ? (
            <TrendingUp color="success" />
          ) : trend === 'down' ? (
            <TrendingDown color="error" />
          ) : null}
        </Box>
        <Chip
          label={status}
          size="small"
          color={getStatusColor(status)}
          sx={{ mt: 1 }}
        />
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Health Metrics
      </Typography>
      <Grid container spacing={2}>
        {Object.entries(displayMetrics).map(([key, metric]) => (
          <Grid item xs={12} sm={6} key={key}>
            <MetricCard
              title={key.split(/(?=[A-Z])/).join(' ')}
              value={metric.value}
              status={metric.status}
              trend={metric.trend}
              unit={metric.unit || ''}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HealthMetrics;

