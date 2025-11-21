import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  IconButton,
  Button
} from '@mui/material';
import {
  CalendarToday,
  AccessTime,
  VideoCall,
  Person,
  LocationOn
} from '@mui/icons-material';
import { format, parseISO, isToday, isTomorrow } from 'date-fns';

const UpcomingAppointments = ({ appointments = [], onAppointmentUpdate, patientView = false, showAll = false }) => {
  const displayAppointments = showAll ? appointments : appointments.slice(0, 5);

  const getAppointmentIcon = (type) => {
    switch (type) {
      case 'video-consultation':
        return <VideoCall />;
      case 'in-person':
        return <LocationOn />;
      default:
        return <CalendarToday />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'primary';
      case 'confirmed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString) => {
    const date = parseISO(dateString);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM dd, yyyy');
  };

  if (appointments.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Upcoming Appointments
          </Typography>
          <Typography variant="body2" color="textSecondary">
            No upcoming appointments scheduled.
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
            Upcoming Appointments
          </Typography>
          {!showAll && appointments.length > 5 && (
            <Button size="small" onClick={() => onAppointmentUpdate?.()}>
              View All ({appointments.length})
            </Button>
          )}
        </Box>
        <List>
          {displayAppointments.map((appointment) => (
            <ListItem
              key={appointment.id || appointment._id}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                mb: 1,
                '&:hover': {
                  bgcolor: 'action.hover'
                }
              }}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  {getAppointmentIcon(appointment.type || appointment.appointmentType)}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                    <Typography variant="subtitle1">
                      {patientView ? `Dr. ${appointment.doctorName || 'Doctor'}` : appointment.patientName || 'Patient'}
                    </Typography>
                    <Chip
                      label={appointment.status || 'scheduled'}
                      size="small"
                      color={getStatusColor(appointment.status)}
                    />
                  </Box>
                }
                secondary={
                  <Box sx={{ mt: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <AccessTime sx={{ fontSize: 14 }} />
                      <Typography variant="body2" color="textSecondary">
                        {formatDate(appointment.date || appointment.appointmentDate)} at{' '}
                        {appointment.time || appointment.appointmentTime}
                      </Typography>
                    </Box>
                    {appointment.type && (
                      <Typography variant="body2" color="textSecondary">
                        Type: {appointment.type === 'video-consultation' ? 'Video Consultation' : 'In-Person'}
                      </Typography>
                    )}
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

export default UpcomingAppointments;

