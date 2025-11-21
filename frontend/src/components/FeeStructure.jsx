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
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import { Add, Edit, Delete, Payment } from '@mui/icons-material';
import { doctorAPI } from '../services/api';

const FeeStructure = ({ doctorId }) => {
  const [feeStructure, setFeeStructure] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingFee, setEditingFee] = useState(null);
  const [formData, setFormData] = useState({
    serviceName: '',
    baseFee: '',
    duration: '30',
    currency: 'USD'
  });

  useEffect(() => {
    fetchFeeStructure();
  }, [doctorId]);

  const fetchFeeStructure = async () => {
    try {
      const response = await doctorAPI.getFeeStructure(doctorId);
      setFeeStructure(response.data);
    } catch (error) {
      console.error('Error fetching fee structure:', error);
    }
  };

  const handleSubmit = async () => {
    try {
      if (editingFee) {
        await doctorAPI.updateFeeStructure(doctorId, editingFee.id, formData);
      } else {
        await doctorAPI.addFeeStructure(doctorId, formData);
      }
      setOpenDialog(false);
      setEditingFee(null);
      setFormData({ serviceName: '', baseFee: '', duration: '30', currency: 'USD' });
      fetchFeeStructure();
    } catch (error) {
      console.error('Error saving fee structure:', error);
    }
  };

  const handleEdit = (fee) => {
    setEditingFee(fee);
    setFormData({
      serviceName: fee.serviceName,
      baseFee: fee.baseFee,
      duration: fee.duration,
      currency: fee.currency
    });
    setOpenDialog(true);
  };

  const handleDelete = async (feeId) => {
    if (window.confirm('Are you sure you want to delete this fee structure?')) {
      try {
        await doctorAPI.deleteFeeStructure(doctorId, feeId);
        fetchFeeStructure();
      } catch (error) {
        console.error('Error deleting fee:', error);
      }
    }
  };

  const serviceTypes = [
    'General Consultation',
    'Follow-up Visit',
    'Emergency Consultation',
    'Teleconsultation',
    'Specialized Procedure',
    'Diagnostic Review',
    'Prescription Renewal'
  ];

  const durations = ['15', '30', '45', '60', '90'];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Fee Structure</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
        >
          Add Service
        </Button>
      </Box>

      <Card>
        <CardContent>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Service</TableCell>
                  <TableCell>Duration</TableCell>
                  <TableCell>Fee</TableCell>
                  <TableCell>Currency</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {feeStructure.map((fee) => (
                  <TableRow key={fee.id} hover>
                    <TableCell>
                      <Typography variant="subtitle2">{fee.serviceName}</Typography>
                    </TableCell>
                    <TableCell>{fee.duration} minutes</TableCell>
                    <TableCell>${fee.baseFee}</TableCell>
                    <TableCell>{fee.currency}</TableCell>
                    <TableCell>
                      <IconButton size="small" onClick={() => handleEdit(fee)}>
                        <Edit />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDelete(fee.id)} color="error">
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>
          {editingFee ? 'Edit Service Fee' : 'Add Service Fee'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Service Type</InputLabel>
                <Select
                  value={formData.serviceName}
                  onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                >
                  {serviceTypes.map((service) => (
                    <MenuItem key={service} value={service}>{service}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Service Name (Custom)"
                value={formData.serviceName}
                onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                placeholder="Or enter custom service name"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Base Fee"
                type="number"
                value={formData.baseFee}
                onChange={(e) => setFormData({ ...formData, baseFee: e.target.value })}
                InputProps={{
                  startAdornment: <Payment sx={{ mr: 1 }} />
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Duration (minutes)</InputLabel>
                <Select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                >
                  {durations.map((duration) => (
                    <MenuItem key={duration} value={duration}>{duration} minutes</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Currency</InputLabel>
                <Select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                >
                  <MenuItem value="USD">USD ($)</MenuItem>
                  <MenuItem value="EUR">EUR (€)</MenuItem>
                  <MenuItem value="GBP">GBP (£)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingFee ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FeeStructure;