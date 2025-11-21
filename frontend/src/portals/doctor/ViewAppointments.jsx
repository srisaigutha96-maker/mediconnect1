import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Paper,
  Typography,
  Tabs,
  Tab,
  TextField,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  Grid,
  Card,
  CardContent,
  Avatar,
  Tooltip
} from '@mui/material';
import {
  FilterList,
  MoreVert,
  VideoCall,
  Edit,
  Cancel,
  AccessTime,
  CheckCircle,
  Pending
} from '@mui/icons-material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import { format, parseISO, isToday, isTomorrow } from 'date-fns';
import { useAuth } from '../../hooks/useAuth';
import { doctorAPI } from '../../services/api';
import AppointmentDetails from '../../components/AppointmentDetails';
import RescheduleModal from '../../components/RescheduleModal';
import VideoCallModal from '../../components/VideoCallModal';

const ViewAppointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [videoCallOpen, setVideoCallOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, [filter]);

  const fetchAppointments = async () => {
    try {
      const response = await doctorAPI.getAppointments({ status: filter });
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAppointments = useMemo(() => {
    return appointments.filter(appointment =>
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.patientEmail.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [appointments, searchTerm]);

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    try {
      await doctorAPI.updateAppointmentStatus(appointmentId, newStatus);
      fetchAppointments();
    } catch (error) {
      console.error('Error updating appointment status:', error);
    }
  };

  const handleReschedule = async (appointmentId, newDateTime) => {
    try {
      await doctorAPI.rescheduleAppointment(appointmentId, newDateTime);
      fetchAppointments();
      setRescheduleOpen(false);
    } catch (error) {
      console.error('Error rescheduling appointment:', error);
    }
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      scheduled: { color: 'primary', icon: <AccessTime /> },
      confirmed: { color: 'secondary', icon: <CheckCircle /> },
      completed: { color: 'success', icon: <CheckCircle /> },
      cancelled: { color: 'error', icon: <Cancel /> },
      pending: { color: 'warning', icon: <Pending /> }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <Chip
        icon={config.icon}
        label={status.charAt(0).toUpperCase() + status.slice(1)}
        color={config.color}
        size="small"
      />
    );
  };

  const getTimeDisplay = (dateTime) => {
    const date = parseISO(dateTime);
    if (isToday(date)) return `Today, ${format(date, 'hh:mm a')}`;
    if (isTomorrow(date)) return `Tomorrow, ${format(date, 'hh:mm a')}`;
    return format(date, 'MMM dd, yyyy hh:mm a');
  };

  const columns = [
    {
      field: 'patient',
      headerName: 'Patient',
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ mr: 2 }} src={params.row.patientAvatar}>
            {params.row.patientName.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="subtitle2">{params.row.patientName}</Typography>
            <Typography variant="body2" color="textSecondary">
              {params.row.patientEmail}
            </Typography>
          </Box>
        </Box>
      )
    },
    {
      field: 'appointmentDate',
      headerName: 'Date & Time',
      width: 180,
      valueGetter: (params) => getTimeDisplay(params.row.appointmentDate)
    },
    {
      field: 'type',
      headerName: 'Type',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.row.type}
          variant="outlined"
          size="small"
        />
      )
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (params) => getStatusChip(params.row.status)
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 150,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<VideoCall />}
          label="Start Video Call"
          onClick={() => handleVideoCall(params.row)}
          showInMenu
        />,
        <GridActionsCellItem
          icon={<Edit />}
          label="Reschedule"
          onClick={() => handleRescheduleClick(params.row)}
          showInMenu
        />,
        <GridActionsCellItem
          icon={<MoreVert />}
          label="More Actions"
          onClick={(event) => handleMenuOpen(event, params.row)}
          showInMenu
        />
      ]
    }
  ];

  const handleVideoCall = (appointment) => {
    setSelectedAppointment(appointment);
    setVideoCallOpen(true);
  };

  const handleRescheduleClick = (appointment) => {
    setSelectedAppointment(appointment);
    setRescheduleOpen(true);
  };

  const handleMenuOpen = (event, appointment) => {
    setAnchorEl(event.currentTarget);
    setSelectedAppointment(appointment);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Appointments
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Manage your patient appointments and consultations
        </Typography>
      </Box>

      {/* Filters and Search */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Filter by Status</InputLabel>
              <Select
                value={filter}
                label="Filter by Status"
                onChange={(e) => setFilter(e.target.value)}
              >
                <MenuItem value="all">All Appointments</MenuItem>
                <MenuItem value="scheduled">Scheduled</MenuItem>
                <MenuItem value="confirmed">Confirmed</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={5}>
            <Tabs
              value={filter}
              onChange={(e, newValue) => setFilter(newValue)}
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab label="All" value="all" />
              <Tab label="Today" value="today" />
              <Tab label="Upcoming" value="upcoming" />
              <Tab label="Pending" value="pending" />
            </Tabs>
          </Grid>
        </Grid>
      </Paper>

      {/* Appointments Grid */}
      <Paper sx={{ width: '100%' }}>
        <DataGrid
          rows={filteredAppointments}
          columns={columns}
          loading={loading}
          autoHeight
          pageSize={10}
          rowsPerPageOptions={[10, 25, 50]}
          disableSelectionOnClick
          onRowClick={(params) => {
            setSelectedAppointment(params.row);
            setDetailsOpen(true);
          }}
          sx={{
            '& .MuiDataGrid-cell:hover': {
              cursor: 'pointer'
            }
          }}
        />
      </Paper>

      {/* Modals */}
      <AppointmentDetails
        open={detailsOpen}
        appointment={selectedAppointment}
        onClose={() => setDetailsOpen(false)}
        onStatusUpdate={handleStatusUpdate}
      />

      <RescheduleModal
        open={rescheduleOpen}
        appointment={selectedAppointment}
        onClose={() => setRescheduleOpen(false)}
        onConfirm={handleReschedule}
      />

      <VideoCallModal
        open={videoCallOpen}
        appointment={selectedAppointment}
        onClose={() => setVideoCallOpen(false)}
      />

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => handleStatusUpdate(selectedAppointment?.id, 'confirmed')}>
          <CheckCircle sx={{ mr: 1 }} /> Confirm Appointment
        </MenuItem>
        <MenuItem onClick={() => handleStatusUpdate(selectedAppointment?.id, 'cancelled')}>
          <Cancel sx={{ mr: 1 }} /> Cancel Appointment
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default ViewAppointments;