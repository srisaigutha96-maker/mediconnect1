import React from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  IconButton,
  Paper
} from '@mui/material';
import { Delete, Schedule } from '@mui/icons-material';

const ScheduledReports = ({ reports = [], onDelete }) => {
  if (reports.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Scheduled Reports
        </Typography>
        <Typography variant="body2" color="textSecondary">
          No scheduled reports
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Scheduled Reports
      </Typography>
      <List>
        {reports.map((report, index) => (
          <ListItem
            key={index}
            secondaryAction={
              <IconButton edge="end" onClick={() => onDelete?.(report.id)}>
                <Delete />
              </IconButton>
            }
          >
            <Schedule sx={{ mr: 2, color: 'primary.main' }} />
            <ListItemText
              primary={report.name || 'Unnamed Report'}
              secondary={
                <Box>
                  <Typography variant="body2" color="textSecondary">
                    Type: {report.type || 'N/A'}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Schedule: {report.schedule || 'Not scheduled'}
                  </Typography>
                </Box>
              }
            />
            <Chip label={report.status || 'active'} size="small" color="primary" />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ScheduledReports;

