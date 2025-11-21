import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  LinearProgress
} from '@mui/material';
import { Warning } from '@mui/icons-material';

const SessionTimeout = ({ open, onExtend, onLogout, timeRemaining = 60 }) => {
  const [timeLeft, setTimeLeft] = useState(timeRemaining);

  useEffect(() => {
    if (open && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            onLogout?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [open, timeLeft, onLogout]);

  const progress = (timeLeft / timeRemaining) * 100;

  return (
    <Dialog open={open} onClose={onExtend}>
      <DialogTitle>
        <Warning color="warning" sx={{ mr: 1, verticalAlign: 'middle' }} />
        Session Timeout Warning
      </DialogTitle>
      <DialogContent>
        <Typography variant="body1" paragraph>
          Your session will expire in {timeLeft} seconds due to inactivity.
        </Typography>
        <LinearProgress variant="determinate" value={progress} sx={{ mt: 2 }} />
        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
          Would you like to extend your session?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onLogout} color="error">
          Logout
        </Button>
        <Button onClick={onExtend} variant="contained" color="primary">
          Extend Session
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SessionTimeout;

