import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Link,
  Alert,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Grid,
  InputAdornment,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
  Phone,
  CalendarToday,
  Female,
  Male,
  MedicalServices,
  AssignmentInd
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { authAPI } from '../../services/api';
import PasswordStrength from '../../components/PasswordStrength';
import TermsModal from '../../components/TermsModal';

const steps = ['Personal Info', 'Account Details', 'Health Profile'];

const PatientSignup = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const navigate = useNavigate();

  const { control, handleSubmit, watch, formState: { errors }, trigger } = useForm({
    defaultValues: {
      // Personal Info
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: '',
      emergencyContact: '',
      
      // Account Details
      password: '',
      confirmPassword: '',
      acceptTerms: false,
      
      // Health Profile
      bloodGroup: '',
      allergies: '',
      medicalConditions: '',
      currentMedications: '',
      insuranceProvider: '',
      insuranceNumber: ''
    }
  });

  const handleNext = async () => {
    let isValid = false;

    switch (activeStep) {
      case 0:
        isValid = await trigger(['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender']);
        break;
      case 1:
        isValid = await trigger(['password', 'confirmPassword', 'acceptTerms']);
        break;
      default:
        isValid = true;
    }

    if (isValid) {
      setActiveStep((prev) => prev + 1);
      setError('');
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    setError('');
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');

    try {
      // Prepare health profile
      const healthProfile = {
        bloodGroup: data.bloodGroup,
        allergies: data.allergies.split(',').map(a => a.trim()).filter(a => a),
        medicalConditions: data.medicalConditions.split(',').map(m => m.trim()).filter(m => m),
        currentMedications: data.currentMedications.split(',').map(m => m.trim()).filter(m => m),
        insurance: {
          provider: data.insuranceProvider,
          number: data.insuranceNumber
        }
      };

      const signupData = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        dateOfBirth: data.dateOfBirth,
        gender: data.gender,
        emergencyContact: data.emergencyContact,
        password: data.password,
        role: 'patient',
        healthProfile
      };

      await authAPI.register(signupData);

      // Track signup event
      window.gtag('event', 'sign_up', {
        method: 'email',
        role: 'patient'
      });

      navigate('/patient/login', { 
        state: { 
          message: 'Registration successful! Please check your email to verify your account.',
          type: 'success'
        }
      });
    } catch (error) {
      const message = error.response?.data?.message || 
                     'Registration failed. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const renderPersonalInfo = () => (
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
              error={!!errors.firstName}
              helperText={errors.firstName?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                )
              }}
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
              error={!!errors.lastName}
              helperText={errors.lastName?.message}
            />
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="email"
          control={control}
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address'
            }
          }}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Email Address"
              type="email"
              error={!!errors.email}
              helperText={errors.email?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email color="action" />
                  </InputAdornment>
                )
              }}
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
              error={!!errors.phone}
              helperText={errors.phone?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone color="action" />
                  </InputAdornment>
                )
              }}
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
              error={!!errors.dateOfBirth}
              helperText={errors.dateOfBirth?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarToday color="action" />
                  </InputAdornment>
                )
              }}
            />
          )}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <FormControl fullWidth error={!!errors.gender}>
          <InputLabel>Gender</InputLabel>
          <Controller
            name="gender"
            control={control}
            rules={{ required: 'Gender is required' }}
            render={({ field }) => (
              <Select {...field} label="Gender">
                <MenuItem value="male">
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Male sx={{ mr: 1 }} /> Male
                  </Box>
                </MenuItem>
                <MenuItem value="female">
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Female sx={{ mr: 1 }} /> Female
                  </Box>
                </MenuItem>
                <MenuItem value="other">Other</MenuItem>
                <MenuItem value="prefer-not-to-say">Prefer not to say</MenuItem>
              </Select>
            )}
          />
        </FormControl>
      </Grid>

      <Grid item xs={12} sm={6}>
        <Controller
          name="emergencyContact"
          control={control}
          rules={{
            required: 'Emergency contact is required',
            pattern: {
              value: /^[+]?[\d\s-()]{10,}$/,
              message: 'Invalid phone number'
            }
          }}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Emergency Contact"
              error={!!errors.emergencyContact}
              helperText={errors.emergencyContact?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone color="action" />
                  </InputAdornment>
                )
              }}
            />
          )}
        />
      </Grid>
    </Grid>
  );

  const renderAccountDetails = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Controller
          name="password"
          control={control}
          rules={{
            required: 'Password is required',
            minLength: {
              value: 8,
              message: 'Password must be at least 8 characters'
            },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
              message: 'Password must include uppercase, lowercase, number, and special character'
            }
          }}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          )}
        />
        <PasswordStrength password={watch('password')} />
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="confirmPassword"
          control={control}
          rules={{
            required: 'Please confirm your password',
            validate: value => value === watch('password') || 'Passwords do not match'
          }}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Confirm Password"
              type="password"
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock color="action" />
                  </InputAdornment>
                )
              }}
            />
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Controller
          name="acceptTerms"
          control={control}
          rules={{ required: 'You must accept the terms and conditions' }}
          render={({ field }) => (
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                id="acceptTerms"
                {...field}
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                style={{ marginTop: 4, marginRight: 8 }}
              />
              <Typography variant="body2" component="label" htmlFor="acceptTerms">
                I agree to the{' '}
                <Link
                  component="button"
                  type="button"
                  onClick={() => setTermsOpen(true)}
                  sx={{ textDecoration: 'none' }}
                >
                  Terms of Service
                </Link>
                {' '}and{' '}
                <Link
                  component="button"
                  type="button"
                  onClick={() => setTermsOpen(true)}
                  sx={{ textDecoration: 'none' }}
                >
                  Privacy Policy
                </Link>
              </Typography>
            </Box>
          )}
        />
        {errors.acceptTerms && (
          <Typography variant="caption" color="error" sx={{ display: 'block', mt: 0.5 }}>
            {errors.acceptTerms.message}
          </Typography>
        )}
      </Grid>
    </Grid>
  );

  const renderHealthProfile = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel>Blood Group</InputLabel>
          <Controller
            name="bloodGroup"
            control={control}
            render={({ field }) => (
              <Select {...field} label="Blood Group">
                <MenuItem value="A+">A+</MenuItem>
                <MenuItem value="A-">A-</MenuItem>
                <MenuItem value="B+">B+</MenuItem>
                <MenuItem value="B-">B-</MenuItem>
                <MenuItem value="AB+">AB+</MenuItem>
                <MenuItem value="AB-">AB-</MenuItem>
                <MenuItem value="O+">O+</MenuItem>
                <MenuItem value="O-">O-</MenuItem>
                <MenuItem value="unknown">Unknown</MenuItem>
              </Select>
            )}
          />
        </FormControl>
      </Grid>

      <Grid item xs={12} sm={6}>
        <Controller
          name="insuranceProvider"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Insurance Provider"
              placeholder="e.g., Blue Cross, Aetna"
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
              placeholder="Separate multiple allergies with commas"
              helperText="List any known allergies (e.g., Penicillin, Peanuts)"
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
              placeholder="Separate multiple conditions with commas"
              helperText="List any chronic conditions (e.g., Diabetes, Hypertension)"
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
              placeholder="Separate multiple medications with commas"
              helperText="List medications you're currently taking"
            />
          )}
        />
      </Grid>

      <Grid item xs={12}>
        <Card variant="outlined" sx={{ bgcolor: 'background.default' }}>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              <strong>Note:</strong> This health information helps healthcare providers 
              deliver better care. You can update this information anytime in your profile.
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const getStepContent = (step) => {
    switch (step) {
      case 0: return renderPersonalInfo();
      case 1: return renderAccountDetails();
      case 2: return renderHealthProfile();
      default: return 'Unknown step';
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        p: 2
      }}
    >
      <Container component="main" maxWidth="md">
        <Paper
          elevation={24}
          sx={{
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: 3
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <MedicalServices 
              sx={{ 
                fontSize: 48, 
                color: 'primary.main',
                mb: 2
              }} 
            />
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
              Patient Registration
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Create your personal health account
            </Typography>
          </Box>

          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            {getStepContent(activeStep)}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                onClick={handleBack}
                disabled={activeStep === 0 || loading}
                variant="outlined"
              >
                Back
              </Button>

              {activeStep === steps.length - 1 ? (
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} /> : <AssignmentInd />}
                  sx={{ px: 4 }}
                >
                  {loading ? 'Creating Account...' : 'Complete Registration'}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  variant="contained"
                >
                  Next
                </Button>
              )}
            </Box>
          </form>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link
                component={RouterLink}
                to="/patient/login"
                variant="body2"
                sx={{ fontWeight: 'bold', textDecoration: 'none' }}
              >
                Sign in here
              </Link>
            </Typography>
          </Box>
        </Paper>

        <TermsModal open={termsOpen} onClose={() => setTermsOpen(false)} />
      </Container>
    </Box>
  );
};

export default PatientSignup;