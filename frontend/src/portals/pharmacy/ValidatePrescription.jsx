import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Tooltip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import {
  Assignment,
  CheckCircle,
  Cancel,
  Warning,
  Visibility,
  LocalPharmacy,
  Person,
  MedicalServices,
  CalendarToday,
  AccessTime,
  Download,
  Print,
  Chat,
  History
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { pharmacyAPI } from '../../services/api';
import PrescriptionViewer from '../../components/PrescriptionViewer';
import DrugInteractionChecker from '../../components/DrugInteractionChecker';
import PatientHistory from '../../components/PatientHistory';
import VerificationLog from '../../components/VerificationLog';

const ValidatePrescription = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [verificationOpen, setVerificationOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [verificationStep, setVerificationStep] = useState(0);

  const { control, handleSubmit, reset, watch } = useForm({
    defaultValues: {
      verificationStatus: '',
      pharmacistNotes: '',
      rejectionReason: '',
      alternativeSuggestions: ''
    }
  });

  useEffect(() => {
    fetchPendingPrescriptions();
  }, []);

  const fetchPendingPrescriptions = useCallback(async () => {
    setLoading(true);
    try {
      const response = await pharmacyAPI.getPendingPrescriptions();
      setPrescriptions(response.data);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePrescriptionSelect = (prescription) => {
    setSelectedPrescription(prescription);
    setViewerOpen(true);
  };

  const handleVerificationStart = (prescription) => {
    setSelectedPrescription(prescription);
    setVerificationOpen(true);
    setVerificationStep(0);
    reset({
      verificationStatus: '',
      pharmacistNotes: '',
      rejectionReason: '',
      alternativeSuggestions: ''
    });
  };

  const handleVerificationSubmit = async (data) => {
    setLoading(true);
    try {
      await pharmacyAPI.verifyPrescription(selectedPrescription.id, data);
      setVerificationOpen(false);
      fetchPendingPrescriptions();
      // Track verification event
      window.gtag('event', 'prescription_verified', {
        status: data.verificationStatus,
        prescription_id: selectedPrescription.id
      });
    } catch (error) {
      console.error('Error verifying prescription:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (prescriptionId, action) => {
    switch (action) {
      case 'approve':
        pharmacyAPI.verifyPrescription(prescriptionId, { verificationStatus: 'approved' })
          .then(() => fetchPendingPrescriptions());
        break;
      case 'reject':
        pharmacyAPI.verifyPrescription(prescriptionId, { verificationStatus: 'rejected' })
          .then(() => fetchPendingPrescriptions());
        break;
      case 'hold':
        pharmacyAPI.verifyPrescription(prescriptionId, { verificationStatus: 'on_hold' })
          .then(() => fetchPendingPrescriptions());
        break;
      default:
        break;
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      approved: 'success',
      rejected: 'error',
      on_hold: 'info',
      dispensed: 'primary'
    };
    return colors[status] || 'default';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'error',
      medium: 'warning',
      low: 'info'
    };
    return colors[priority] || 'default';
  };

  const PrescriptionCard = ({ prescription }) => (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h6" gutterBottom>
              Prescription #{prescription.id}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Person color="action" />
              <Typography variant="body2">
                {prescription.patientName} • {prescription.patientAge} years
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <MedicalServices color="action" />
              <Typography variant="body2">
                Dr. {prescription.doctorName} • {prescription.doctorSpecialization}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarToday color="action" />
              <Typography variant="body2">
                {new Date(prescription.prescriptionDate).toLocaleDateString()}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
            <Chip 
              label={prescription.status} 
              color={getStatusColor(prescription.status)}
              size="small"
            />
            <Chip 
              label={prescription.priority} 
              color={getPriorityColor(prescription.priority)}
              size="small"
              variant="outlined"
            />
          </Box>
        </Box>

        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Medications: {prescription.medications.length}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" color="textSecondary">
              Insurance: {prescription.insuranceCovered ? 'Covered' : 'Not Covered'}
            </Typography>
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            size="small"
            startIcon={<Visibility />}
            onClick={() => handlePrescriptionSelect(prescription)}
          >
            View Details
          </Button>
          <Button
            size="small"
            variant="outlined"
            startIcon={<CheckCircle />}
            onClick={() => handleVerificationStart(prescription)}
          >
            Verify
          </Button>
          <Button
            size="small"
            variant="text"
            startIcon={<History />}
            onClick={() => {
              setSelectedPrescription(prescription);
              setHistoryOpen(true);
            }}
          >
            History
          </Button>
          <Tooltip title="Quick Approve">
            <IconButton
              size="small"
              color="success"
              onClick={() => handleQuickAction(prescription.id, 'approve')}
            >
              <CheckCircle />
            </IconButton>
          </Tooltip>
          <Tooltip title="Quick Reject">
            <IconButton
              size="small"
              color="error"
              onClick={() => handleQuickAction(prescription.id, 'reject')}
            >
              <Cancel />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );

  const verificationSteps = [
    'Prescription Details',
    'Medication Check',
    'Insurance Verification',
    'Final Review'
  ];

  return (
    <Box sx={{ flexGrow: 1, py: 3 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Prescription Validation
          </Typography>
          <Typography variant="h6" color="textSecondary">
            Verify and process patient prescriptions with accuracy and care
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Filters Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
              <Typography variant="h6" gutterBottom>
                Filters & Actions
              </Typography>
              
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={activeTab === 0 ? 'pending' : 'all'}
                  label="Status"
                  onChange={(e) => setActiveTab(e.target.value === 'pending' ? 0 : 1)}
                >
                  <MenuItem value="pending">Pending Validation</MenuItem>
                  <MenuItem value="all">All Prescriptions</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Priority</InputLabel>
                <Select defaultValue="">
                  <MenuItem value="">All Priorities</MenuItem>
                  <MenuItem value="high">High Priority</MenuItem>
                  <MenuItem value="medium">Medium Priority</MenuItem>
                  <MenuItem value="low">Low Priority</MenuItem>
                </Select>
              </FormControl>

              <Button
                variant="outlined"
                fullWidth
                startIcon={<Download />}
                sx={{ mb: 2 }}
              >
                Export Report
              </Button>

              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  <strong>Tip:</strong> Always check for drug interactions and patient allergies before approval.
                </Typography>
              </Alert>
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Paper sx={{ p: 3 }}>
              <Tabs
                value={activeTab}
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{ mb: 3 }}
              >
                <Tab 
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Assignment sx={{ mr: 1 }} />
                      Pending Validation
                      <Chip 
                        label={prescriptions.filter(p => p.status === 'pending').length} 
                        size="small" 
                        color="warning"
                        sx={{ ml: 1 }}
                      />
                    </Box>
                  } 
                />
                <Tab 
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <History sx={{ mr: 1 }} />
                      Verification History
                    </Box>
                  } 
                />
              </Tabs>

              {activeTab === 0 && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5">
                      Pending Prescriptions ({prescriptions.filter(p => p.status === 'pending').length})
                    </Typography>
                    <Chip 
                      icon={<Warning />}
                      label="High Priority First"
                      color="error"
                      variant="outlined"
                    />
                  </Box>

                  {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                      <CircularProgress />
                    </Box>
                  ) : prescriptions.filter(p => p.status === 'pending').length === 0 ? (
                    <Alert severity="success">
                      All prescriptions have been processed! Great work!
                    </Alert>
                  ) : (
                    <Box>
                      {/* High Priority First */}
                      {prescriptions
                        .filter(p => p.status === 'pending' && p.priority === 'high')
                        .map(prescription => (
                          <PrescriptionCard key={prescription.id} prescription={prescription} />
                        ))
                      }
                      
                      {/* Medium Priority */}
                      {prescriptions
                        .filter(p => p.status === 'pending' && p.priority === 'medium')
                        .map(prescription => (
                          <PrescriptionCard key={prescription.id} prescription={prescription} />
                        ))
                      }
                      
                      {/* Low Priority */}
                      {prescriptions
                        .filter(p => p.status === 'pending' && p.priority === 'low')
                        .map(prescription => (
                          <PrescriptionCard key={prescription.id} prescription={prescription} />
                        ))
                      }
                    </Box>
                  )}
                </>
              )}

              {activeTab === 1 && (
                <VerificationLog />
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Prescription Viewer Modal */}
        <PrescriptionViewer
          open={viewerOpen}
          prescription={selectedPrescription}
          onClose={() => setViewerOpen(false)}
          onVerify={() => {
            setViewerOpen(false);
            handleVerificationStart(selectedPrescription);
          }}
        />

        {/* Verification Process Modal */}
        <Dialog 
          open={verificationOpen} 
          onClose={() => setVerificationOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Typography variant="h5" component="div">
              Prescription Verification
            </Typography>
            <Stepper activeStep={verificationStep} sx={{ mt: 2 }}>
              {verificationSteps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </DialogTitle>
          
          <DialogContent>
            <form onSubmit={handleSubmit(handleVerificationSubmit)}>
              {verificationStep === 0 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Prescription Details
                  </Typography>
                  {/* Prescription details view */}
                </Box>
              )}
              
              {verificationStep === 1 && (
                <DrugInteractionChecker 
                  medications={selectedPrescription?.medications || []}
                  patientId={selectedPrescription?.patientId}
                />
              )}
              
              {verificationStep === 2 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Insurance & Coverage
                  </Typography>
                  {/* Insurance verification */}
                </Box>
              )}
              
              {verificationStep === 3 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Final Verification
                  </Typography>
                  <Controller
                    name="verificationStatus"
                    control={control}
                    rules={{ required: 'Verification status is required' }}
                    render={({ field }) => (
                      <FormControl fullWidth sx={{ mb: 2 }}>
                        <InputLabel>Verification Status</InputLabel>
                        <Select {...field} label="Verification Status">
                          <MenuItem value="approved">Approve</MenuItem>
                          <MenuItem value="rejected">Reject</MenuItem>
                          <MenuItem value="on_hold">Put on Hold</MenuItem>
                          <MenuItem value="needs_clarification">Needs Clarification</MenuItem>
                        </Select>
                      </FormControl>
                    )}
                  />
                  
                  <Controller
                    name="pharmacistNotes"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        multiline
                        rows={3}
                        label="Pharmacist Notes"
                        placeholder="Add any notes or observations..."
                      />
                    )}
                  />
                  
                  {watch('verificationStatus') === 'rejected' && (
                    <Controller
                      name="rejectionReason"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          multiline
                          rows={2}
                          label="Rejection Reason"
                          sx={{ mt: 2 }}
                          placeholder="Explain why this prescription is being rejected..."
                        />
                      )}
                    />
                  )}
                </Box>
              )}
            </form>
          </DialogContent>
          
          <DialogActions>
            <Button
              onClick={() => setVerificationStep(prev => prev - 1)}
              disabled={verificationStep === 0}
            >
              Back
            </Button>
            <Button
              onClick={() => setVerificationStep(prev => prev + 1)}
              disabled={verificationStep === verificationSteps.length - 1}
              variant="contained"
            >
              Next
            </Button>
            {verificationStep === verificationSteps.length - 1 && (
              <Button
                onClick={handleSubmit(handleVerificationSubmit)}
                variant="contained"
                color="success"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} /> : <CheckCircle />}
              >
                {loading ? 'Processing...' : 'Complete Verification'}
              </Button>
            )}
          </DialogActions>
        </Dialog>

        {/* Patient History Modal */}
        <PatientHistory
          open={historyOpen}
          patientId={selectedPrescription?.patientId}
          onClose={() => setHistoryOpen(false)}
        />
      </Container>
    </Box>
  );
};

export default ValidatePrescription;