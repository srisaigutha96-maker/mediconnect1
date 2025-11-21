import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  IconButton
} from '@mui/material';
import {
  Medication,
  AccessTime,
  Notifications
} from '@mui/icons-material';

const MedicineReminders = ({ reminders = [], showAll = false }) => {
  const displayReminders = showAll ? reminders : reminders.slice(0, 5);

  if (reminders.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Medicine Reminders
          </Typography>
          <Typography variant="body2" color="textSecondary">
            No active medication reminders.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            Medicine Reminders
          </Typography>
          <Chip
            icon={<Notifications />}
            label={`${reminders.length} Active`}
            size="small"
            color="primary"
          />
        </Box>
        <List>
          {displayReminders.map((reminder, index) => (
            <ListItem
              key={index}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                mb: 1
              }}
            >
              <Medication sx={{ mr: 2, color: 'primary.main' }} />
              <ListItemText
                primary={reminder.medicineName || 'Medicine'}
                secondary={
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      {reminder.dosage || 'Dosage not specified'}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                      <AccessTime sx={{ fontSize: 14 }} />
                      <Typography variant="body2" color="textSecondary">
                        {reminder.time || 'Time not specified'}
                      </Typography>
                    </Box>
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

export default MedicineReminders;

