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
  LocalPharmacy,
  Security,
  QrCode
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authAPI } from '../../services/api';

const PharmacyLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [twoFactorRequired, setTwoFactorRequired] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/pharmacy/dashboard';

  useEffect(() => {
    // Check for pharmacy-specific features
    if ('credentials' in navigator) {
      console.log('Credential Management API supported');
    }
  }, []);

  const { control, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      email: localStorage.getItem('pharmacy_rememberedEmail') || '',
      password: '',
      rememberMe: !!localStorage.getItem('pharmacy_rememberedEmail')
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      // Remember email if requested
      if (data.rememberMe) {
        localStorage.setItem('pharmacy_rememberedEmail', data.email);
      } else {
        localStorage.removeItem('pharmacy_rememberedEmail');
      }

      const response = await login(data.email, data.password, 'pharmacy');
      
      // Check if 2FA is required
      if (response.requires2FA) {
        setTwoFactorRequired(true);
        return;
      }

      // Track login event
      if (window.gtag && typeof window.gtag === 'function') {
        window.gtag('event', 'login', {
          method: 'email',
          role: 'pharmacy'
        });
      }
      
      navigate(from, { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || 
                     error.message || 
                     'Login failed. Please check your credentials.';
      setError(message);
      
      // Track failed login
      if (window.gtag && typeof window.gtag === 'function') {
        window.gtag('event', 'login_failed', {
          method: 'email',
          role: 'pharmacy',
          error: message
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFactorVerify = async () => {
    setLoading(true);
    try {
      await authAPI.verifyTwoFactor(verificationCode, 'pharmacy');
      navigate(from, { replace: true });
    } catch (error) {
      setError('Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleQrLogin = () => {
    // Implement QR-based pharmacy login
    navigate('/pharmacy/qr-login');
  };

  const handleForgotPassword = () => {
    navigate('/pharmacy/forgot-password');
  };

  const handleEmergencyAccess = () => {
    // Pharmacy emergency access for critical medication dispensing
    navigate('/pharmacy/emergency-access');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)',
        backgroundImage: 'url("/pharmacy-pattern.svg")',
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
                {/* Decorative Pharmacy Icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 100,
                    height: 100,
                    background: 'linear-gradient(135deg, #4caf50, #66bb6a)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    transform: 'rotate(15deg)'
                  }}
                >
                  <LocalPharmacy sx={{ fontSize: 40 }} />
                </Box>

                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4, position: 'relative' }}>
                  <LocalPharmacy 
                    sx={{ 
                      fontSize: 48, 
                      color: 'success.main',
                      mb: 2,
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
                    }} 
                  />
                  <Typography 
                    variant="h3" 
                    component="h1" 
                    gutterBottom 
                    fontWeight="bold"
                    sx={{
                      background: 'linear-gradient(135deg, #2e7d32, #4caf50)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent'
                    }}
                  >
                    Pharmacy Portal Login
                  </Typography>
                  <Typography variant="h6" color="text.secondary" fontWeight="normal" gutterBottom>
                    Healthcare Professional Access
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage inventory, validate prescriptions, and handle orders
                  </Typography>
                </Box>

                {error && (
                  <Alert 
                    severity="error" 
                    sx={{ 
                      mb: 3,
                      borderRadius: 2,
                      '& .MuiAlert-message': { width: '100%' }
                    }}
                    onClose={() => setError('')}
                  >
                    {error}
                  </Alert>
                )}

                {!twoFactorRequired ? (
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Box sx={{ mb: 3 }}>
                      <Controller
                        name="email"
                        control={control}
                        rules={{
                          required: 'Pharmacy email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Pharmacy Email"
                            type="email"
                            error={!!errors.email}
                            helperText={errors.email?.message}
                            disabled={loading}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Email color="action" />
                                </InputAdornment>
                              )
                            }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                borderRadius: 2,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  boxShadow: '0 4px 12px rgba(76, 175, 80, 0.1)'
                                }
                              }
                            }}
                          />
                        )}
                      />
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Controller
                        name="password"
                        control={control}
                        rules={{
                          required: 'Password is required',
                          minLength: {
                            value: 8,
                            message: 'Password must be at least 8 characters'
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
                            disabled={loading}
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
                                    disabled={loading}
                                  >
                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                  </IconButton>
                                </InputAdornment>
                              )
                            }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                borderRadius: 2
                              }
                            }}
                          />
                        )}
                      />
                    </Box>

                    <Box sx={{ 
                      mb: 3, 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <Controller
                        name="rememberMe"
                        control={control}
                        render={({ field }) => (
                          <FormControlLabel
                            control={
                              <Checkbox
                                {...field}
                                checked={field.value}
                                onChange={(e) => field.onChange(e.target.checked)}
                                color="success"
                              />
                            }
                            label="Remember me"
                          />
                        )}
                      />
                      
                      <Link
                        component="button"
                        type="button"
                        variant="body2"
                        onClick={handleForgotPassword}
                        sx={{ 
                          textDecoration: 'none',
                          fontWeight: 500,
                          '&:hover': { textDecoration: 'underline' }
                        }}
                        disabled={loading}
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
                        mb: 2, 
                        py: 1.5,
                        borderRadius: 2,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        textTransform: 'none',
                        backgroundColor: 'success.main',
                        boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)',
                        '&:hover': {
                          backgroundColor: 'success.dark',
                          boxShadow: '0 6px 20px rgba(76, 175, 80, 0.4)',
                          transform: 'translateY(-1px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        'Sign In to Pharmacy Portal'
                      )}
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      size="large"
                      startIcon={<QrCode />}
                      onClick={handleQrLogin}
                      disabled={loading}
                      sx={{ 
                        mb: 3,
                        py: 1.5,
                        borderRadius: 2,
                        borderColor: 'success.main',
                        color: 'success.main',
                        '&:hover': {
                          borderColor: 'success.dark',
                          backgroundColor: 'success.light',
                          transform: 'translateY(-1px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Sign in with QR Code
                    </Button>
                  </form>
                ) : (
                  // Two-Factor Authentication Form
                  <Box>
                    <Typography variant="h6" gutterBottom textAlign="center">
                      Two-Factor Authentication
                    </Typography>
                    <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
                      Enter the verification code sent to your registered device
                    </Typography>
                    
                    <TextField
                      fullWidth
                      label="Verification Code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      disabled={loading}
                      sx={{ mb: 2 }}
                    />
                    
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={handleTwoFactorVerify}
                      disabled={loading || !verificationCode}
                      sx={{ 
                        mb: 2,
                        py: 1.5,
                        backgroundColor: 'success.main'
                      }}
                    >
                      {loading ? <CircularProgress size={24} /> : 'Verify Code'}
                    </Button>
                    
                    <Button
                      fullWidth
                      variant="text"
                      onClick={() => setTwoFactorRequired(false)}
                    >
                      Back to Login
                    </Button>
                  </Box>
                )}

                <Box sx={{ textAlign: 'center', mt: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Need pharmacy access?{' '}
                    <Link
                      component={RouterLink}
                      to="/pharmacy/register"
                      variant="body2"
                      sx={{ 
                        fontWeight: 'bold', 
                        textDecoration: 'none',
                        color: 'success.main',
                        '&:hover': { textDecoration: 'underline' }
                      }}
                    >
                      Register your pharmacy
                    </Link>
                  </Typography>
                </Box>

                {/* Emergency Access */}
                <Card 
                  variant="outlined" 
                  sx={{ 
                    mt: 3,
                    borderColor: 'warning.main',
                    background: 'rgba(255, 152, 0, 0.02)'
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Emergency Medication Access
                    </Typography>
                    <Button
                      variant="text"
                      color="warning"
                      size="small"
                      onClick={handleEmergencyAccess}
                      sx={{ textTransform: 'none' }}
                    >
                      Critical medication dispensing required?
                    </Button>
                  </CardContent>
                </Card>

                {/* Security Notice */}
                <Alert 
                  severity="info" 
                  sx={{ 
                    mt: 3,
                    borderRadius: 2,
                    '& .MuiAlert-icon': { alignItems: 'center' }
                  }}
                  icon={<Security />}
                >
                  <Typography variant="caption">
                    <strong>🔒 Secure Pharmacy Portal:</strong> This system contains sensitive 
                    medication and patient data. All activities are logged and monitored for 
                    compliance with pharmaceutical regulations.
                  </Typography>
                </Alert>
              </Paper>
            </Zoom>
          </Box>
        </Fade>
      </Container>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </Box>
  );
};

export default PharmacyLogin;