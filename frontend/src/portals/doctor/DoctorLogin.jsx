import React, { useState, useEffect } from 'react';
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
  Divider,
  InputAdornment,
  IconButton,
  Fade,
  Zoom,
  Card,
  CardContent,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  MedicalServices,
  Person,
  Security,
  QrCode
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authAPI } from '../../services/api';

const DoctorLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [twoFactorRequired, setTwoFactorRequired] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/doctor/dashboard';

  useEffect(() => {
    // Check for doctor-specific features
    if ('credentials' in navigator) {
      console.log('Credential Management API supported');
    }
  }, []);

  const { control, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      email: localStorage.getItem('doctor_rememberedEmail') || '',
      password: '',
      rememberMe: !!localStorage.getItem('doctor_rememberedEmail')
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      // Remember email if requested
      if (data.rememberMe) {
        localStorage.setItem('doctor_rememberedEmail', data.email);
      } else {
        localStorage.removeItem('doctor_rememberedEmail');
      }

      const response = await login(data.email, data.password, 'doctor');
      
      // Check if 2FA is required
      if (response.requires2FA) {
        setTwoFactorRequired(true);
        return;
      }

      // Track login event
      window.gtag('event', 'login', {
        method: 'email',
        role: 'doctor'
      });
      
      navigate(from, { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || 
                     error.message || 
                     'Login failed. Please check your credentials.';
      setError(message);
      
      // Track failed login
      window.gtag('event', 'login_failed', {
        method: 'email',
        role: 'doctor',
        error: message
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFactorVerify = async () => {
    setLoading(true);
    try {
      await authAPI.verifyTwoFactor(verificationCode, 'doctor');
      navigate(from, { replace: true });
    } catch (error) {
      setError('Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleQrLogin = () => {
    // Implement QR-based doctor login
    navigate('/doctor/qr-login');
  };

  const handleForgotPassword = () => {
    navigate('/doctor/forgot-password');
  };

  const handleEmergencyAccess = () => {
    // Doctor emergency access for critical patient care
    navigate('/doctor/emergency-access');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)',
        backgroundImage: 'url("/doctor-pattern.svg")',
        backgroundSize: 'cover',
        backgroundBlendMode: 'overlay',
        p: 2,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)',
          animation: 'float 6s ease-in-out infinite'
        }}
      />
      
      <Container component="main" maxWidth="sm">
        <Fade in timeout={800}>
          <Box>
            <Zoom in timeout={1000}>
              <Paper
                elevation={24}
                sx={{
                  p: { xs: 3, sm: 4, md: 6 },
                  borderRadius: 3,
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Decorative Doctor Icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 100,
                    height: 100,
                    background: 'linear-gradient(135deg, #2196f3, #42a5f5)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    transform: 'rotate(15deg)'
                  }}
                >
                  <MedicalServices sx={{ fontSize: 40 }} />
                </Box>
                
                <Box sx={{ textAlign: 'center', mb: 4, position: 'relative' }}>
                  <Box sx={{ mb: 2 }}>
                    <Person sx={{ fontSize: 60, color: 'primary.main' }} />
                  </Box>
                  <Typography component="h1" variant="h4" fontWeight="bold" gutterBottom>
                    Doctor Portal Login
                  </Typography>
                  <Typography variant="body1" color="textSecondary" gutterBottom>
                    Healthcare Professional Access
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Manage appointments, prescriptions, and patient care
                  </Typography>
                </Box>

                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                {twoFactorRequired ? (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Two-Factor Authentication
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                      Enter the verification code sent to your registered device
                    </Typography>
                    <TextField
                      fullWidth
                      label="Verification Code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      sx={{ mb: 2 }}
                    />
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleTwoFactorVerify}
                      disabled={loading}
                      sx={{ mb: 2 }}
                    >
                      {loading ? <CircularProgress size={24} /> : 'Verify'}
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => setTwoFactorRequired(false)}
                    >
                      Back to Login
                    </Button>
                  </Box>
                ) : (
                  <Box component="form" onSubmit={handleSubmit(onSubmit)}>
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
                          margin="normal"
                          fullWidth
                          label="Email Address"
                          autoComplete="email"
                          autoFocus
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

                    <Controller
                      name="password"
                      control={control}
                      rules={{ required: 'Password is required' }}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          margin="normal"
                          fullWidth
                          label="Password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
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

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, mb: 2 }}>
                      <Controller
                        name="rememberMe"
                        control={control}
                        render={({ field }) => (
                          <FormControlLabel
                            control={
                              <Checkbox
                                {...field}
                                checked={field.value}
                                color="primary"
                              />
                            }
                            label="Remember me"
                          />
                        )}
                      />
                      <Link 
                        component={RouterLink} 
                        to="/doctor/forgot-password" 
                        variant="body2"
                      >
                        Forgot password?
                      </Link>
                    </Box>

                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading}
                      sx={{ 
                        py: 1.5,
                        mb: 2,
                        background: 'linear-gradient(45deg, #2196f3 30%, #21cbf3 90%)',
                        boxShadow: '0 3px 5px 2px rgba(33, 150, 243, .3)'
                      }}
                    >
                      {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
                    </Button>

                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                      <Typography variant="body2">
                        Don't have an account?{' '}
                        <Link component={RouterLink} to="/doctor/register" variant="body2">
                          Register as a Doctor
                        </Link>
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }}>or</Divider>

                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<QrCode />}
                        onClick={handleQrLogin}
                      >
                        QR Login
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<Security />}
                        onClick={handleEmergencyAccess}
                      >
                        Emergency Access
                      </Button>
                    </Box>
                  </Box>
                )}
              </Paper>
            </Zoom>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default DoctorLogin;