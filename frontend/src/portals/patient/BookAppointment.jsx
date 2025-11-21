import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Container,
  Paper,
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
  Avatar,
  Rating,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stepper,
  Step,
  StepLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Alert,
  CircularProgress,
  Tabs,
  Tab
} from '@mui/material';
import {
  Search,
  FilterList,
  LocationOn,
  AccessTime,
  VideoCall,
  Person,
  CalendarToday,
  Payment,
  ConfirmationNumber,
  Star,
  Emergency
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { patientAPI } from '../../services/api';
import DoctorProfileModal from '../../components/DoctorProfileModal';
import TimeSlotSelector from '../../components/TimeSlotSelector';
import PaymentModal from '../../components/PaymentModal';
import ConfirmationModal from '../../components/ConfirmationModal';

const appointmentTypes = [
  { value: 'in-person', label: 'In-Person Visit', icon: <Person /> },
  { value: 'video-consultation', label: 'Video Consultation', icon: <VideoCall /> },
  { value: 'follow-up', label: 'Follow-up', icon: <AccessTime /> },
  { value: 'emergency', label: 'Emergency', icon: <Emergency /> }
];

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [availability, setAvailability] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [appointmentDetails, setAppointmentDetails] = useState(null);

  const navigate = useNavigate();

  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      appointmentType: 'in-person',
      symptoms: '',
      priority: 'normal',
      insurance: '',
      notes: ''
    }
  });

  const appointmentType = watch('appointmentType');

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    filterDoctors();
  }, [doctors, searchTerm, specialization, availability]);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const response = await patientAPI.getDoctors();
      setDoctors(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterDoctors = () => {
    let filtered = doctors;

    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (specialization) {
      filtered = filtered.filter(doctor => doctor.specialization === specialization);
    }

    if (availability) {
      filtered = filtered.filter(doctor => doctor.availability === availability);
    }

    setFilteredDoctors(filtered);
  };

  const specializations = useMemo(() => {
    return [...new Set(doctors.map(doctor => doctor.specialization))];
  }, [doctors]);

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setProfileOpen(true);
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setActiveStep(1);
  };

  const handleAppointmentSubmit = async (data) => {
    setLoading(true);
    try {
      const appointmentData = {
        doctorId: selectedDoctor.id,
        slotId: selectedSlot.id,
        type: data.appointmentType,
        symptoms: data.symptoms,
        priority: data.priority,
        insurance: data.insurance,
        notes: data.notes,
        date: selectedSlot.date,
        time: selectedSlot.time
      };

      const response = await patientAPI.bookAppointment(appointmentData);
      setAppointmentDetails(response.data);
      
      if (selectedDoctor.consultationFee > 0) {
        setPaymentOpen(true);
      } else {
        setConfirmationOpen(true);
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    setPaymentOpen(false);
    setConfirmationOpen(true);
  };

  const DoctorCard = ({ doctor }) => (
    <Card 
      sx={{ 
        height: '100%',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6
        }
      }}
      onClick={() => handleDoctorSelect(doctor)}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
          <Avatar
            src={doctor.avatar}
            sx={{ width: 60, height: 60, mr: 2 }}
          >
            {doctor.name.charAt(0)}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" gutterBottom>
              Dr. {doctor.name}
            </Typography>
            <Typography variant="body2" color="primary" gutterBottom>
              {doctor.specialization}
            </Typography>
            <Rating value={doctor.rating} readOnly size="small" />
            <Typography variant="body2" color="textSecondary">
              ({doctor.reviewCount} reviews)
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="textSecondary">
            {doctor.location}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <AccessTime sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="textSecondary">
            {doctor.experience} years experience
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Chip 
            label={doctor.availability} 
            color={doctor.availability === 'available' ? 'success' : 'default'}
            size="small"
          />
          <Typography variant="h6" color="primary">
            ${doctor.consultationFee}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );

  const steps = ['Select Doctor', 'Choose Time', 'Confirm Details'];

  return (
    <Box sx={{ flexGrow: 1, py: 3 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Book an Appointment
          </Typography>
          <Typography variant="h6" color="textSecondary">
            Find and book appointments with trusted healthcare providers
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Filters Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
              <Typography variant="h6" gutterBottom>
                Filters
              </Typography>
              
              <TextField
                fullWidth
                label="Search doctors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
                }}
                sx={{ mb: 2 }}
              />

              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Specialization</InputLabel>
                <Select
                  value={specialization}
                  label="Specialization"
                  onChange={(e) => setSpecialization(e.target.value)}
                >
                  <MenuItem value="">All Specializations</MenuItem>
                  {specializations.map((spec) => (
                    <MenuItem key={spec} value={spec}>{spec}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Availability</InputLabel>
                <Select
                  value={availability}
                  label="Availability"
                  onChange={(e) => setAvailability(e.target.value)}
                >
                  <MenuItem value="">Any Availability</MenuItem>
                  <MenuItem value="available">Available Today</MenuItem>
                  <MenuItem value="this-week">This Week</MenuItem>
                  <MenuItem value="next-week">Next Week</MenuItem>
                </Select>
              </FormControl>

              <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                Appointment Type
              </Typography>
              <Controller
                name="appointmentType"
                control={control}
                render={({ field }) => (
                  <RadioGroup {...field}>
                    {appointmentTypes.map((type) => (
                      <FormControlLabel
                        key={type.value}
                        value={type.value}
                        control={<Radio />}
                        label={
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {type.icon}
                            <Typography variant="body2" sx={{ ml: 1 }}>
                              {type.label}
                            </Typography>
                          </Box>
                        }
                      />
                    ))}
                  </RadioGroup>
                )}
              />
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Paper sx={{ p: 3 }}>
              <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>

              {activeStep === 0 && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5">
                      Available Doctors ({filteredDoctors.length})
                    </Typography>
                    <Chip 
                      icon={<FilterList />}
                      label={`${specialization || 'All Specializations'}`}
                      variant="outlined"
                    />
                  </Box>

                  {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                      <CircularProgress />
                    </Box>
                  ) : filteredDoctors.length === 0 ? (
                    <Alert severity="info">
                      No doctors found matching your criteria. Try adjusting your filters.
                    </Alert>
                  ) : (
                    <Grid container spacing={3}>
                      {filteredDoctors.map((doctor) => (
                        <Grid item xs={12} sm={6} lg={4} key={doctor.id}>
                          <DoctorCard doctor={doctor} />
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </>
              )}

              {activeStep === 1 && selectedDoctor && (
                <TimeSlotSelector
                  doctor={selectedDoctor}
                  appointmentType={appointmentType}
                  onSlotSelect={handleSlotSelect}
                  onBack={() => setActiveStep(0)}
                />
              )}

              {activeStep === 2 && selectedDoctor && selectedSlot && (
                <Box>
                  <Typography variant="h5" gutterBottom>
                    Confirm Appointment Details
                  </Typography>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Card sx={{ mb: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            Doctor Information
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <Avatar src={selectedDoctor.avatar} sx={{ mr: 2 }} />
                            <Box>
                              <Typography variant="subtitle1">
                                Dr. {selectedDoctor.name}
                              </Typography>
                              <Typography variant="body2" color="textSecondary">
                                {selectedDoctor.specialization}
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="body2">
                            <strong>Date:</strong> {selectedSlot.date}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Time:</strong> {selectedSlot.time}
                          </Typography>
                          <Typography variant="body2">
                            <strong>Type:</strong> {appointmentType}
                          </Typography>
                          <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                            Fee: ${selectedDoctor.consultationFee}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <form onSubmit={handleSubmit(handleAppointmentSubmit)}>
                        <Controller
                          name="symptoms"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              multiline
                              rows={3}
                              label="Symptoms / Reason for Visit"
                              sx={{ mb: 2 }}
                            />
                          )}
                        />

                        <Controller
                          name="priority"
                          control={control}
                          render={({ field }) => (
                            <FormControl fullWidth sx={{ mb: 2 }}>
                              <InputLabel>Priority</InputLabel>
                              <Select {...field} label="Priority">
                                <MenuItem value="low">Low</MenuItem>
                                <MenuItem value="normal">Normal</MenuItem>
                                <MenuItem value="high">High</MenuItem>
                                <MenuItem value="emergency">Emergency</MenuItem>
                              </Select>
                            </FormControl>
                          )}
                        />

                        <Controller
                          name="notes"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              multiline
                              rows={2}
                              label="Additional Notes"
                              sx={{ mb: 3 }}
                            />
                          )}
                        />

                        <Box sx={{ display: 'flex', gap: 2 }}>
                          <Button
                            variant="outlined"
                            onClick={() => setActiveStep(1)}
                          >
                            Back
                          </Button>
                          <Button
                            type="submit"
                            variant="contained"
                            disabled={loading}
                            startIcon={loading ? <CircularProgress size={20} /> : <ConfirmationNumber />}
                          >
                            {loading ? 'Booking...' : 'Confirm Booking'}
                          </Button>
                        </Box>
                      </form>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Modals */}
        <DoctorProfileModal
          open={profileOpen}
          doctor={selectedDoctor}
          onClose={() => setProfileOpen(false)}
          onBookAppointment={(doctor) => {
            setSelectedDoctor(doctor);
            setProfileOpen(false);
            setActiveStep(1);
          }}
        />

        <PaymentModal
          open={paymentOpen}
          appointment={appointmentDetails}
          onClose={() => setPaymentOpen(false)}
          onSuccess={handlePaymentSuccess}
        />

        <ConfirmationModal
          open={confirmationOpen}
          appointment={appointmentDetails}
          onClose={() => {
            setConfirmationOpen(false);
            navigate('/patient/dashboard');
          }}
        />
      </Container>
    </Box>
  );
};

export default BookAppointment;