import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Grid,
  Typography,
  TextField,
  Button,
  Avatar,
  Card,
  CardContent,
  Divider,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  Alert,
  Snackbar,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  MenuItem
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  PhotoCamera,
  Security,
  Notifications,
  HealthAndSafety,
  LocalPharmacy,
  History,
  Download,
  QrCode,
  Emergency,
  Vaccines,
  Warning as Allergy,
  Person
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import { patientAPI } from '../../services/api';
import MedicalHistory from '../../components/MedicalHistory';
import InsuranceInfo from '../../components/InsuranceInfo';
import EmergencyContacts from '../../components/EmergencyContacts';
import DataExport from '../../components/DataExport';

const TabPanel = ({ children, value, index, ...other }) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`patient-profile-tabpanel-${index}`}
    aria-labelledby={`patient-profile-tab-${index}`}
    {...other}
  >
    {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
  </div>
);

const PatientProfile = () => {
  const { user, updateUser } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [avatarDialog, setAvatarDialog] = useState(false);
  const [qrDialog, setQrDialog] = useState(false);

  const { control, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const response = await patientAPI.getProfile();
      setProfileData(response.data);
      reset(response.data);
    } catch (error) {
      console.error('Error fetching profile data:', error);
      showSnackbar('Failed to load profile data', 'error');
    }
  };

  const handleSave = async (data) => {
    setLoading(true);
    try {
      const response = await patientAPI.updateProfile(data);
      setProfileData(response.data);
      updateUser(response.data);
      setEditMode(false);
      showSnackbar('Profile updated successfully!', 'success');
    } catch (error) {
      showSnackbar('Error updating profile: ' + error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        const formData = new FormData();
        formData.append('avatar', file);
        const response = await patientAPI.uploadAvatar(formData);
        setProfileData(response.data);
        updateUser(response.data);
        setAvatarDialog(false);
        showSnackbar('Profile picture updated successfully!', 'success');
      } catch (error) {
        showSnackbar('Error uploading image: ' + error.message, 'error');
      }
    }
  };

  const handleExportData = async (format) => {
    try {
      const response = await patientAPI.exportHealthData(format);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `health-data-${new Date().toISOString().split('T')[0]}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showSnackbar('Health data exported successfully!', 'success');
    } catch (error) {
      showSnackbar('Error exporting data: ' + error.message, 'error');
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  if (!profileData) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Typography variant="h6">Loading profile...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, py: 3 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Patient Profile
          </Typography>
          <Typography variant="h6" color="textSecondary">
            Manage your personal and health information
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center', p: 4 }}>
                <Box sx={{ position: 'relative', display: 'inline-block' }}>
                  <Avatar
                    src={profileData.avatar}
                    sx={{ width: 120, height: 120, mb: 2 }}
                  />
                  <IconButton
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      bgcolor: 'background.paper',
                      boxShadow: 2
                    }}
                    onClick={() => setAvatarDialog(true)}
                  >
                    <PhotoCamera />
                  </IconButton>
                </Box>
                
                <Typography variant="h5" gutterBottom fontWeight="bold">
                  {profileData.firstName} {profileData.lastName}
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Patient ID: {profileData.patientId}
                </Typography>
                
                <Chip 
                  label="Verified Patient" 
                  color="success"
                  variant="outlined"
                  sx={{ mt: 1, mb: 2 }}
                />

                {/* Quick Health Stats */}
                <Box sx={{ mt: 3, textAlign: 'left' }}>
                  <Typography variant="subtitle2" gutterBottom color="primary">
                    Health Overview
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon>
                        <Vaccines color="primary" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Active Medications" 
                        secondary={profileData.healthProfile?.currentMedications?.length || 0}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Allergy color="secondary" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Allergies" 
                        secondary={profileData.healthProfile?.allergies?.length || 0}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <History color="action" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Last Visit" 
                        secondary={profileData.lastVisit ? new Date(profileData.lastVisit).toLocaleDateString() : 'Never'}
                      />
                    </ListItem>
                  </List>
                </Box>

                <Button
                  variant="outlined"
                  startIcon={<QrCode />}
                  onClick={() => setQrDialog(true)}
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  Medical ID QR
                </Button>
              </CardContent>
            </Card>

            {/* Emergency Quick Access */}
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom color="error">
                  <Emergency sx={{ mr: 1 }} />
                  Emergency Access
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Make your medical information available in emergencies
                </Typography>
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  fullWidth
                >
                  Setup Emergency Access
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <Card>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
                  <Tab icon={<Person />} label="Personal Info" />
                  <Tab icon={<HealthAndSafety />} label="Health Profile" />
                  <Tab icon={<LocalPharmacy />} label="Medical History" />
                  <Tab icon={<Security />} label="Insurance" />
                  <Tab icon={<Emergency />} label="Emergency Contacts" />
                  <Tab icon={<Download />} label="Data Export" />
                </Tabs>
              </Box>

              <TabPanel value={activeTab} index={0}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5">Personal Information</Typography>
                  <Button
                    startIcon={editMode ? <Cancel /> : <Edit />}
                    onClick={() => setEditMode(!editMode)}
                    variant={editMode ? "outlined" : "contained"}
                  >
                    {editMode ? 'Cancel' : 'Edit Profile'}
                  </Button>
                </Box>

                <form onSubmit={handleSubmit(handleSave)}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Controller
                        name="firstName"
                        control={control}
                        rules={{ required: 'First name is required' }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="First Name"
                            disabled={!editMode}
                            error={!!errors.firstName}
                            helperText={errors.firstName?.message}
                          />
                        )}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Controller
                        name="lastName"
                        control={control}
                        rules={{ required: 'Last name is required' }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Last Name"
                            disabled={!editMode}
                            error={!!errors.lastName}
                            helperText={errors.lastName?.message}
                          />
                        )}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Controller
                        name="email"
                        control={control}
                        rules={{
                          required: 'Email is required',
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: 'Invalid email address'
                          }
                        }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Email"
                            type="email"
                            disabled={!editMode}
                            error={!!errors.email}
                            helperText={errors.email?.message}
                          />
                        )}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Controller
                        name="phone"
                        control={control}
                        rules={{
                          required: 'Phone number is required',
                          pattern: {
                            value: /^[+]?[\d\s-()]{10,}$/,
                            message: 'Invalid phone number'
                          }
                        }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Phone Number"
                            disabled={!editMode}
                            error={!!errors.phone}
                            helperText={errors.phone?.message}
                          />
                        )}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Controller
                        name="dateOfBirth"
                        control={control}
                        rules={{ required: 'Date of birth is required' }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Date of Birth"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            disabled={!editMode}
                            error={!!errors.dateOfBirth}
                            helperText={errors.dateOfBirth?.message}
                          />
                        )}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Controller
                        name="gender"
                        control={control}
                        rules={{ required: 'Gender is required' }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Gender"
                            select
                            disabled={!editMode}
                            error={!!errors.gender}
                            helperText={errors.gender?.message}
                          >
                            <MenuItem value="male">Male</MenuItem>
                            <MenuItem value="female">Female</MenuItem>
                            <MenuItem value="other">Other</MenuItem>
                            <MenuItem value="prefer-not-to-say">Prefer not to say</MenuItem>
                          </TextField>
                        )}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <Controller
                        name="address"
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            multiline
                            rows={2}
                            label="Address"
                            disabled={!editMode}
                          />
                        )}
                      />
                    </Grid>

                    {editMode && (
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                          <Button
                            onClick={() => setEditMode(false)}
                            variant="outlined"
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            variant="contained"
                            startIcon={<Save />}
                            disabled={loading}
                          >
                            {loading ? 'Saving...' : 'Save Changes'}
                          </Button>
                        </Box>
                      </Grid>
                    )}
                  </Grid>
                </form>
              </TabPanel>

              <TabPanel value={activeTab} index={1}>
                <HealthProfile 
                  data={profileData.healthProfile}
                  onUpdate={fetchProfileData}
                  editMode={editMode}
                />
              </TabPanel>

              <TabPanel value={activeTab} index={2}>
                <MedicalHistory patientId={user.id} />
              </TabPanel>

              <TabPanel value={activeTab} index={3}>
                <InsuranceInfo 
                  insurance={profileData.insurance}
                  onUpdate={fetchProfileData}
                />
              </TabPanel>

              <TabPanel value={activeTab} index={4}>
                <EmergencyContacts 
                  contacts={profileData.emergencyContacts}
                  onUpdate={fetchProfileData}
                />
              </TabPanel>

              <TabPanel value={activeTab} index={5}>
                <DataExport onExport={handleExportData} />
              </TabPanel>
            </Card>
          </Grid>
        </Grid>

        {/* Avatar Upload Dialog */}
        <Dialog open={avatarDialog} onClose={() => setAvatarDialog(false)}>
          <DialogTitle>Update Profile Picture</DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              Upload a clear photo for your medical records. Recommended size: 500x500 pixels.
            </Typography>
            <Button
              variant="contained"
              component="label"
              startIcon={<PhotoCamera />}
            >
              Choose Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleAvatarUpload}
              />
            </Button>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAvatarDialog(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>

        {/* QR Code Dialog */}
        <Dialog open={qrDialog} onClose={() => setQrDialog(false)} maxWidth="sm">
          <DialogTitle>Medical ID QR Code</DialogTitle>
          <DialogContent sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              This QR code contains essential medical information for emergencies.
            </Typography>
            {/* QR Code would be generated here */}
            <Box
              sx={{
                width: 200,
                height: 200,
                bgcolor: 'grey.100',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2
              }}
            >
              <QrCode sx={{ fontSize: 100, color: 'grey.400' }} />
            </Box>
            <Typography variant="caption" color="textSecondary">
              Scan this code in emergencies to access critical health information
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setQrDialog(false)}>Close</Button>
            <Button variant="contained" onClick={() => window.print()}>
              Print
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert 
            severity={snackbar.severity} 
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

// Health Profile Component
const HealthProfile = ({ data, onUpdate, editMode }) => {
  const { control, handleSubmit } = useForm({
    defaultValues: data || {}
  });

  const onSubmit = async (formData) => {
    try {
      await patientAPI.updateHealthProfile(formData);
      onUpdate();
    } catch (error) {
      console.error('Error updating health profile:', error);
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Health Profile
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Controller
              name="bloodGroup"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Blood Group"
                  select
                  disabled={!editMode}
                >
                  <MenuItem value="A+">A+</MenuItem>
                  <MenuItem value="A-">A-</MenuItem>
                  <MenuItem value="B+">B+</MenuItem>
                  <MenuItem value="B-">B-</MenuItem>
                  <MenuItem value="AB+">AB+</MenuItem>
                  <MenuItem value="AB-">AB-</MenuItem>
                  <MenuItem value="O+">O+</MenuItem>
                  <MenuItem value="O-">O-</MenuItem>
                  <MenuItem value="unknown">Unknown</MenuItem>
                </TextField>
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name="height"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Height (cm)"
                  type="number"
                  disabled={!editMode}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name="weight"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Weight (kg)"
                  type="number"
                  disabled={!editMode}
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Controller
              name="allergies"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Allergies"
                  multiline
                  rows={2}
                  disabled={!editMode}
                  placeholder="Separate multiple allergies with commas"
                  helperText="List any known allergies (e.g., Penicillin, Peanuts, Latex)"
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Controller
              name="medicalConditions"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Medical Conditions"
                  multiline
                  rows={2}
                  disabled={!editMode}
                  placeholder="Separate multiple conditions with commas"
                  helperText="List any chronic conditions (e.g., Diabetes, Hypertension, Asthma)"
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Controller
              name="currentMedications"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Current Medications"
                  multiline
                  rows={2}
                  disabled={!editMode}
                  placeholder="Separate multiple medications with commas"
                  helperText="List medications you're currently taking"
                />
              )}
            />
          </Grid>

          {editMode && (
            <Grid item xs={12}>
              <Button type="submit" variant="contained">
                Update Health Profile
              </Button>
            </Grid>
          )}
        </Grid>
      </form>
    </Box>
  );
};

export default PatientProfile;