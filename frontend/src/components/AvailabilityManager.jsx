import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { Add, Edit, Delete, Schedule } from '@mui/icons-material';
import { doctorAPI } from '../services/api';

const AvailabilityManager = ({ doctorId }) => {
  const [availability, setAvailability] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [formData, setFormData] = useState({
    day: '',
    startTime: '',
    endTime: '',
    maxAppointments: 10
  });

  useEffect(() => {
    fetchAvailability();
  }, [doctorId]);

  const fetchAvailability = async () => {
    try {
      const response = await doctorAPI.getAvailability(doctorId);
      setAvailability(response.data);
    } catch (error) {
      console.error('Error fetching availability:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      if (editingSlot) {
        await doctorAPI.updateAvailabilitySlot(doctorId, editingSlot.id, formData);
      } else {
        await doctorAPI.addAvailabilitySlot(doctorId, formData);
      }
      setOpenDialog(false);
      setEditingSlot(null);
      setFormData({ day: '', startTime: '', endTime: '', maxAppointments: 10 });
      fetchAvailability();
    } catch (error) {
      console.error('Error saving availability:', error);
    }
  };

  const handleEdit = (slot) => {
    setEditingSlot(slot);
    setFormData({
      day: slot.day,
      startTime: slot.startTime,
      endTime: slot.endTime,
      maxAppointments: slot.maxAppointments
    });
    setOpenDialog(true);
  };

  const handleDelete = async (slotId) => {
    if (window.confirm('Are you sure you want to delete this availability slot?')) {
      try {
        await doctorAPI.deleteAvailabilitySlot(doctorId, slotId);
        fetchAvailability();
      } catch (error) {
        console.error('Error deleting slot:', error);
      }
    }
  };

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Availability Schedule</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
        >
          Add Slot
        </Button>
      </Box>

      <Grid container spacing={2}>
        {availability.map((slot) => (
          <Grid item xs={12} sm={6} md={4} key={slot.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Chip label={slot.day} color="primary" />
                  <Box>
                    <IconButton size="small" onClick={() => handleEdit(slot)}>
                      <Edit />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(slot.id)} color="error">
                      <Delete />
                    </IconButton>
                  </Box>
                </Box>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <Schedule sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                  {slot.startTime} - {slot.endTime}
                </Typography>
                <Typography variant="body2">
                  Max Appointments: {slot.maxAppointments}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>
          {editingSlot ? 'Edit Availability Slot' : 'Add Availability Slot'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Day</InputLabel>
                <Select
                  value={formData.day}
                  onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                >
                  {daysOfWeek.map((day) => (
                    <MenuItem key={day} value={day}>{day}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Start Time"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="End Time"
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Max Appointments"
                type="number"
                value={formData.maxAppointments}
                onChange={(e) => setFormData({ ...formData, maxAppointments: parseInt(e.target.value) })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingSlot ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AvailabilityManager;