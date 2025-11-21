import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from '@mui/material';

const BulkUpdateModal = ({ open, onClose, onConfirm }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Bulk Update</DialogTitle>
      <DialogContent>
        <Typography variant="body1" paragraph>
          Are you sure you want to perform a bulk update on the selected items?
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This action will update multiple records at once and cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onConfirm} variant="contained" color="primary">
          Confirm Update
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BulkUpdateModal;