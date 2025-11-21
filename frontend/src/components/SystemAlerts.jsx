import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip
} from '@mui/material';
import {
  Warning,
  Error,
  Info
} from '@mui/icons-material';

const SystemAlerts = ({ alerts }) => {
  // Mock data if not provided
  const alertData = alerts || [
    {
      id: 1,
      type: 'warning',
      title: 'High CPU Usage',
      description: 'CPU usage has exceeded 80% for the last 5 minutes',
      timestamp: new Date(Date.now() - 3600000),
      priority: 'high'
    },
    {
      id: 2,
      type: 'info',
      title: 'Backup Completed',
      description: 'Daily backup process completed successfully',
      timestamp: new Date(Date.now() - 86400000),
      priority: 'low'
    },
    {
      id: 3,
      type: 'error',
      title: 'Database Connection',
      description: 'Intermittent database connection issues detected',
      timestamp: new Date(Date.now() - 1800000),
      priority: 'medium'
    }
  ];

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error': return <Error color="error" />;
      case 'warning': return <Warning color="warning" />;
      default: return <Info color="info" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      default: return 'info';
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          System Alerts
        </Typography>
        
        <List>
          {alertData.map((alert) => (
            <ListItem 
              key={alert.id} 
              divider
              sx={{
                borderRadius: 1,
                mb: 1,
                bgcolor: alert.type === 'error' ? 'error.light' : 
                         alert.type === 'warning' ? 'warning.light' : 'info.light',
                opacity: 0.9
              }}
            >
              <ListItemIcon>
                {getAlertIcon(alert.type)}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="subtitle2">{alert.title}</Typography>
                    <Chip
                      label={alert.priority}
                      size="small"
                      color={getPriorityColor(alert.priority)}
                      variant="outlined"
                    />
                  </Box>
                }
                secondary={
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      {alert.description}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {alert.timestamp.toLocaleString()}
                    </Typography>
                  </Box>
                }
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default SystemAlerts;