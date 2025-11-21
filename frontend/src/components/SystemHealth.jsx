import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip
} from '@mui/material';
import {
  CheckCircle,
  Warning,
  Error
} from '@mui/icons-material';

const SystemHealth = ({ data }) => {
  // Mock data if not provided
  const healthData = data || {
    cpu: 75,
    memory: 60,
    disk: 45,
    network: 30,
    status: 'warning'
  };

  const getStatusColor = (value) => {
    if (value > 80) return 'error';
    if (value > 60) return 'warning';
    return 'success';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'error': return <Error color="error" />;
      case 'warning': return <Warning color="warning" />;
      default: return <CheckCircle color="success" />;
    }
  };

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">System Health</Typography>
          <Chip
            icon={getStatusIcon(healthData.status)}
            label={healthData.status.charAt(0).toUpperCase() + healthData.status.slice(1)}
            color={healthData.status === 'error' ? 'error' : healthData.status === 'warning' ? 'warning' : 'success'}
            variant="outlined"
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">CPU Usage</Typography>
            <Typography variant="body2">{healthData.cpu}%</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={healthData.cpu}
            color={getStatusColor(healthData.cpu)}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">Memory Usage</Typography>
            <Typography variant="body2">{healthData.memory}%</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={healthData.memory}
            color={getStatusColor(healthData.memory)}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">Disk Usage</Typography>
            <Typography variant="body2">{healthData.disk}%</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={healthData.disk}
            color={getStatusColor(healthData.disk)}
          />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">Network</Typography>
            <Typography variant="body2">{healthData.network}%</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={healthData.network}
            color={getStatusColor(healthData.network)}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default SystemHealth;