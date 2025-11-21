import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box
} from '@mui/material';
import { VideoCall } from '@mui/icons-material';

const VideoCallModal = ({ open, onClose, appointment }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <VideoCall />
          <Typography variant="h6">Video Consultation</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body1">
          Video call functionality will be integrated here.
        </Typography>
        {appointment && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="textSecondary">
              Patient: {appointment.patientName || 'N/A'}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Appointment ID: {appointment.id || appointment._id || 'N/A'}
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button variant="contained" color="primary">
          Start Call
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default VideoCallModal;

