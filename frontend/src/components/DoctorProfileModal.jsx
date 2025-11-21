import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Grid,
  Avatar,
  Chip,
  Rating
} from '@mui/material';
import { Close, LocationOn, AccessTime, Star } from '@mui/icons-material';

const DoctorProfileModal = ({ open, onClose, doctor }) => {
  if (!doctor) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Doctor Profile</Typography>
          <Button onClick={onClose} startIcon={<Close />}>
            Close
          </Button>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar sx={{ width: 100, height: 100, mb: 2 }}>
                {doctor.name?.[0] || 'D'}
              </Avatar>
              <Typography variant="h6">{doctor.name || 'Dr. Name'}</Typography>
              <Typography variant="body2" color="textSecondary">
                {doctor.specialization || 'General Practitioner'}
              </Typography>
              <Rating value={doctor.rating || 4.5} readOnly sx={{ mt: 1 }} />
            </Box>
          </Grid>
          <Grid item xs={12} sm={8}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Experience
            </Typography>
            <Typography variant="body1" paragraph>
              {doctor.experience || 'N/A'} years
            </Typography>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Consultation Fee
            </Typography>
            <Typography variant="body1" paragraph>
              ${doctor.fee || 'N/A'}
            </Typography>
            {doctor.location && (
              <>
                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                  Location
                </Typography>
                <Typography variant="body1" paragraph>
                  {doctor.location}
                </Typography>
              </>
            )}
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button variant="contained">Book Appointment</Button>
      </DialogActions>
    </Dialog>
  );
};

export default DoctorProfileModal;

