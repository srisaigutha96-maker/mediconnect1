import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Button,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Card,
  CardContent,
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
  Alert
} from '@mui/material';
import {
  Add,
  Delete,
  Save,
  Print,
  Send,
  Medication,
  Warning
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { doctorAPI } from '../../services/api';
import DigitalSignature from '../../components/DigitalSignature';
import MedicineSearch from '../../components/MedicineSearch';
import TemplateSelector from '../../components/TemplateSelector';

const steps = ['Patient Selection', 'Medicine Entry', 'Review & Sign'];

const UploadPrescription = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patients, setPatients] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [signature, setSignature] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { control, handleSubmit, watch, setValue, reset } = useForm({
    defaultValues: {
      diagnosis: '',
      instructions: '',
      followUpDate: '',
      dietAdvice: '',
      testsRecommended: ''
    }
  });

  useEffect(() => {
    fetchPatients();
    fetchTemplates();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await doctorAPI.getRecentPatients();
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const fetchTemplates = async () => {
    try {
      const response = await doctorAPI.getPrescriptionTemplates();
      setTemplates(response.data);
    } catch (error) {
      console.error('Error fetching templates:', error);
    }
  };

  const handleAddMedicine = (medicine) => {
    const newMedicine = {
      id: Date.now(),
      name: medicine.name,
      dosage: '',
      frequency: '',
      duration: '',
      instructions: '',
      composition: medicine.composition,
      contraindications: medicine.contraindications
    };
    setMedicines([...medicines, newMedicine]);
  };

  const handleUpdateMedicine = (index, field, value) => {
    const updatedMedicines = [...medicines];
    updatedMedicines[index][field] = value;
    setMedicines(updatedMedicines);
  };

  const handleRemoveMedicine = (index) => {
    const updatedMedicines = medicines.filter((_, i) => i !== index);
    setMedicines(updatedMedicines);
  };

  const handleTemplateSelect = (template) => {
    setMedicines(template.medicines);
    setValue('diagnosis', template.diagnosis);
    setValue('instructions', template.instructions);
  };

  const validatePrescription = () => {
    if (!selectedPatient) {
      setError('Please select a patient');
      return false;
    }
    if (medicines.length === 0) {
      setError('Please add at least one medicine');
      return false;
    }
    if (!signature) {
      setError('Digital signature is required');
      return false;
    }
    return true;
  };

  const onSubmit = async (data) => {
    if (!validatePrescription()) return;

    setLoading(true);
    try {
      const prescriptionData = {
        patientId: selectedPatient.id,
        patientName: selectedPatient.name,
        diagnosis: data.diagnosis,
        instructions: data.instructions,
        followUpDate: data.followUpDate,
        dietAdvice: data.dietAdvice,
        testsRecommended: data.testsRecommended,
        medicines: medicines,
        signature: signature,
        doctorId: selectedPatient.doctorId
      };

      await doctorAPI.createPrescription(prescriptionData);
      
      // Reset form and show success
      reset();
      setMedicines([]);
      setSignature('');
      setSelectedPatient(null);
      setActiveStep(0);
      
      alert('Prescription created successfully!');
    } catch (error) {
      setError('Failed to create prescription: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderPatientSelection = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <FormControl fullWidth>
          <InputLabel>Select Patient</InputLabel>
          <Select
            value={selectedPatient?.id || ''}
            label="Select Patient"
            onChange={(e) => {
              const patient = patients.find(p => p.id === e.target.value);
              setSelectedPatient(patient);
            }}
          >
            {patients.map((patient) => (
              <MenuItem key={patient.id} value={patient.id}>
                {patient.name} - {patient.age} years - {patient.gender}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      
      {selectedPatient && (
        <Grid item xs={12}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Patient Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2"><strong>Name:</strong> {selectedPatient.name}</Typography>
                  <Typography variant="body2"><strong>Age:</strong> {selectedPatient.age}</Typography>
                  <Typography variant="body2"><strong>Gender:</strong> {selectedPatient.gender}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2"><strong>Blood Group:</strong> {selectedPatient.bloodGroup}</Typography>
                  <Typography variant="body2"><strong>Allergies:</strong> {selectedPatient.allergies || 'None'}</Typography>
                  <Typography variant="body2"><strong>Last Visit:</strong> {selectedPatient.lastVisit}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      )}
    </Grid>
  );

  const renderMedicineEntry = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Medicines</Typography>
          <TemplateSelector templates={templates} onSelect={handleTemplateSelect} />
        </Box>
        
        <MedicineSearch onMedicineSelect={handleAddMedicine} />
      </Grid>

      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Medicine Name</TableCell>
                <TableCell>Dosage</TableCell>
                <TableCell>Frequency</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Instructions</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {medicines.map((medicine, index) => (
                <TableRow key={medicine.id}>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {medicine.name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {medicine.composition}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={medicine.dosage}
                      onChange={(e) => handleUpdateMedicine(index, 'dosage', e.target.value)}
                      placeholder="e.g., 500mg"
                    />
                  </TableCell>
                  <TableCell>
                    <FormControl size="small" fullWidth>
                      <Select
                        value={medicine.frequency}
                        onChange={(e) => handleUpdateMedicine(index, 'frequency', e.target.value)}
                      >
                        <MenuItem value="OD">Once Daily (OD)</MenuItem>
                        <MenuItem value="BD">Twice Daily (BD)</MenuItem>
                        <MenuItem value="TDS">Thrice Daily (TDS)</MenuItem>
                        <MenuItem value="QID">Four Times Daily (QID)</MenuItem>
                        <MenuItem value="SOS">As Required (SOS)</MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={medicine.duration}
                      onChange={(e) => handleUpdateMedicine(index, 'duration', e.target.value)}
                      placeholder="e.g., 5 days"
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={medicine.instructions}
                      onChange={(e) => handleUpdateMedicine(index, 'instructions', e.target.value)}
                      placeholder="e.g., After food"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="error"
                      onClick={() => handleRemoveMedicine(index)}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="diagnosis"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              multiline
              rows={3}
              label="Diagnosis"
              placeholder="Enter diagnosis details..."
            />
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="instructions"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              multiline
              rows={2}
              label="Additional Instructions"
              placeholder="Any additional instructions for the patient..."
            />
          )}
        />
      </Grid>
    </Grid>
  );

  const renderReviewSign = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Prescription Review
            </Typography>
            
            {/* Patient Info */}
            <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="subtitle1" gutterBottom>
                Patient: {selectedPatient?.name}
              </Typography>
              <Typography variant="body2">
                Date: {new Date().toLocaleDateString()}
              </Typography>
            </Box>

            {/* Medicines */}
            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              Medicines Prescribed
            </Typography>
            {medicines.map((medicine, index) => (
              <Box key={index} sx={{ mb: 2, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                <Typography variant="subtitle2">{medicine.name}</Typography>
                <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                  <Chip label={`Dosage: ${medicine.dosage}`} size="small" />
                  <Chip label={`Frequency: ${medicine.frequency}`} size="small" />
                  <Chip label={`Duration: ${medicine.duration}`} size="small" />
                  {medicine.instructions && (
                    <Chip label={`Instructions: ${medicine.instructions}`} size="small" />
                  )}
                </Box>
              </Box>
            ))}

            {/* Additional Information */}
            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" gutterBottom>
                Additional Information
              </Typography>
              <Typography variant="body2">
                <strong>Diagnosis:</strong> {watch('diagnosis')}
              </Typography>
              <Typography variant="body2">
                <strong>Instructions:</strong> {watch('instructions')}
              </Typography>
              {watch('followUpDate') && (
                <Typography variant="body2">
                  <strong>Follow-up Date:</strong> {watch('followUpDate')}
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <DigitalSignature onSave={setSignature} />
      </Grid>

      {error && (
        <Grid item xs={12}>
          <Alert severity="error">{error}</Alert>
        </Grid>
      )}
    </Grid>
  );

  const getStepContent = (step) => {
    switch (step) {
      case 0: return renderPatientSelection();
      case 1: return renderMedicineEntry();
      case 2: return renderReviewSign();
      default: return 'Unknown step';
    }
  };

  const handleNext = () => {
    if (activeStep === 0 && !selectedPatient) {
      setError('Please select a patient');
      return;
    }
    if (activeStep === 1 && medicines.length === 0) {
      setError('Please add at least one medicine');
      return;
    }
    setError('');
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    setError('');
  };

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Digital Prescription
      </Typography>
      
      <Paper sx={{ p: 3 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <form onSubmit={handleSubmit(onSubmit)}>
          {getStepContent(activeStep)}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
            >
              Back
            </Button>
            
            <Box>
              {activeStep === steps.length - 1 ? (
                <>
                  <Button
                    variant="outlined"
                    startIcon={<Print />}
                    sx={{ mr: 1 }}
                    onClick={() => window.print()}
                  >
                    Print
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<Send />}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save & Send'}
                  </Button>
                </>
              ) : (
                <Button variant="contained" onClick={handleNext}>
                  Next
                </Button>
              )}
            </Box>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default UploadPrescription;