import React from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  Paper
} from '@mui/material';
import { CheckCircle, Cancel, AccessTime } from '@mui/icons-material';

const VerificationHistory = ({ history = [] }) => {
  if (history.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Verification History
        </Typography>
        <Typography variant="body2" color="textSecondary">
          No verification history available
        </Typography>
      </Paper>
    );
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle color="success" />;
      case 'rejected':
        return <Cancel color="error" />;
      default:
        return <AccessTime color="warning" />;
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Verification History
      </Typography>
      <List>
        {history.map((item, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {getStatusIcon(item.status)}
                  <Typography variant="subtitle1">
                    {item.action || 'Verification'}
                  </Typography>
                  <Chip
                    label={item.status}
                    size="small"
                    color={item.status === 'approved' ? 'success' : item.status === 'rejected' ? 'error' : 'warning'}
                  />
                </Box>
              }
              secondary={
                <Box>
                  <Typography variant="body2" color="textSecondary">
                    {item.notes || 'No notes'}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {item.date ? new Date(item.date).toLocaleString() : 'Date not available'}
                  </Typography>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default VerificationHistory;

