import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Security,
  Warning,
  Error,
  CheckCircle,
  Info,
  VerifiedUser,
  Block
} from '@mui/icons-material';

const SecurityMonitor = ({ alerts, onUpdate }) => {
  const [securityAlerts, setSecurityAlerts] = useState(alerts || [
    {
      id: 1,
      type: 'warning',
      title: 'Multiple Failed Login Attempts',
      description: 'User john.doe@example.com had 5 failed login attempts in the last hour',
      timestamp: new Date(Date.now() - 3600000),
      severity: 'medium',
      resolved: false
    },
    {
      id: 2,
      type: 'error',
      title: 'Unauthorized Access Attempt',
      description: 'IP address 192.168.1.100 attempted to access admin panel without authorization',
      timestamp: new Date(Date.now() - 7200000),
      severity: 'high',
      resolved: false
    },
    {
      id: 3,
      type: 'info',
      title: 'Security Patch Applied',
      description: 'Security patch v2.1.5 has been successfully applied to the system',
      timestamp: new Date(Date.now() - 86400000),
      severity: 'low',
      resolved: true
    }
  ]);
  
  const [selectedAlert, setSelectedAlert] = useState(null);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error': return <Error color="error" />;
      case 'warning': return <Warning color="warning" />;
      case 'info': return <Info color="info" />;
      default: return <Security color="action" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'default';
    }
  };

  const handleResolveAlert = (alertId) => {
    setSecurityAlerts(securityAlerts.map(alert => 
      alert.id === alertId ? { ...alert, resolved: true } : alert
    ));
    setSelectedAlert(null);
  };

  const unresolvedAlerts = securityAlerts.filter(alert => !alert.resolved);

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">Security Monitor</Typography>
          <Chip 
            label={`${unresolvedAlerts.length} Unresolved Alerts`} 
            color={unresolvedAlerts.length > 0 ? 'error' : 'success'}
            variant="outlined"
          />
        </Box>

        <List>
          {securityAlerts.map((alert) => (
            <ListItem 
              key={alert.id} 
              divider
              sx={{
                borderRadius: 1,
                mb: 1,
                bgcolor: alert.resolved ? 'grey.100' : 
                         alert.severity === 'high' ? 'error.light' : 
                         alert.severity === 'medium' ? 'warning.light' : 'info.light',
                opacity: alert.resolved ? 0.7 : 1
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
                      label={alert.severity}
                      size="small"
                      color={getSeverityColor(alert.severity)}
                      variant="outlined"
                    />
                    {alert.resolved && (
                      <Chip
                        label="Resolved"
                        size="small"
                        color="success"
                        variant="outlined"
                        icon={<CheckCircle />}
                      />
                    )}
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
              {!alert.resolved && (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setSelectedAlert(alert)}
                >
                  Resolve
                </Button>
              )}
            </ListItem>
          ))}
        </List>

        <Dialog open={!!selectedAlert} onClose={() => setSelectedAlert(null)}>
          <DialogTitle>Resolve Security Alert</DialogTitle>
          <DialogContent>
            {selectedAlert && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  {selectedAlert.title}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {selectedAlert.description}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Reported at: {selectedAlert.timestamp.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Severity: 
                  <Chip
                    label={selectedAlert.severity}
                    size="small"
                    color={getSeverityColor(selectedAlert.severity)}
                    variant="outlined"
                    sx={{ ml: 1 }}
                  />
                </Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedAlert(null)}>Cancel</Button>
            <Button 
              onClick={() => handleResolveAlert(selectedAlert.id)} 
              variant="contained" 
              color="success"
              startIcon={<VerifiedUser />}
            >
              Mark as Resolved
            </Button>
          </DialogActions>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default SecurityMonitor;