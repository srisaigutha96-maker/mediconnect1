import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Paper,
  Chip
} from '@mui/material';
import { AccessTime } from '@mui/icons-material';

const TimeSlotSelector = ({ slots = [], onSelect, selectedSlot }) => {
  const defaultSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  const availableSlots = slots.length > 0 ? slots : defaultSlots;

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Select Time Slot
      </Typography>
      <Grid container spacing={1}>
        {availableSlots.map((slot, index) => (
          <Grid item xs={6} sm={4} md={3} key={index}>
            <Button
              variant={selectedSlot === slot ? 'contained' : 'outlined'}
              fullWidth
              onClick={() => onSelect?.(slot)}
              sx={{ minHeight: 48 }}
            >
              {slot}
            </Button>
          </Grid>
        ))}
      </Grid>
      {selectedSlot && (
        <Box sx={{ mt: 2 }}>
          <Chip
            icon={<AccessTime />}
            label={`Selected: ${selectedSlot}`}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
};

export default TimeSlotSelector;

