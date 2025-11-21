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
  Checkbox,
  Chip
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Security,
  AdminPanelSettings,
  Fingerprint,
  QrCode,
  Warning
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authAPI } from '../../services/api';

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [twoFactorRequired, setTwoFactorRequired] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [securityLevel, setSecurityLevel] = useState('standard');
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/admin/dashboard';

  useEffect(() => {
    // Enhanced security checks for admin login
    checkSecurityEnvironment();
  }, []);

  const checkSecurityEnvironment = () => {
    // Check for secure connection
    if (window.location.protocol !== 'https:' && process.env.NODE_ENV === 'production') {
      setSecurityLevel('insecure');
    }
    
    // Check for admin-specific security headers
    if (navigator.userAgent.includes('AdminBrowser')) {
      setSecurityLevel('enhanced');
    }
  };

  const { control, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await login(data.email, data.password, 'admin');
      
      // Admin accounts always require 2FA in production
      if (response.requires2FA || process.env.NODE_ENV === 'production') {
        setTwoFactorRequired(true);
        return;
      }

      // Track admin login event
      window.gtag('event', 'admin_login', {
        method: 'email',
        security_level: securityLevel
      });
      
      navigate(from, { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || 
                     'Administrative access denied. Please verify your credentials.';
      setError(message);
      
      // Log failed admin login attempt
      console.error('Admin login failed:', {
        email: data.email,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        ip: await getClientIP()
      });
    } finally {
      setLoading(false);
    }
  };

  const getClientIP = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (error) {
      return 'unknown';
    }
  };

  const handleTwoFactorVerify = async () => {
    setLoading(true);
    try {
      await authAPI.verifyTwoFactor(verificationCode, 'admin');
      
      // Log successful admin authentication
      console.log('Admin 2FA successful:', {
        timestamp: new Date().toISOString(),
        securityLevel: securityLevel
      });
      
      navigate(from, { replace: true });
    } catch (error) {
      setError('Invalid verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricLogin = () => {
    if ('credentials' in navigator) {
      navigator.credentials.get({
        publicKey: {
          challenge: new Uint8Array(32),
          allowCredentials: [{ type: 'public-key', id: new Uint8Array(32) }]
        }
      }).then(assertion => {
        console.log('Biometric authentication successful:', assertion);
        // Handle biometric authentication
      }).catch(error => {
        setError('Biometric authentication failed: ' + error.message);
      });
    } else {
      setError('Biometric authentication not supported in this browser.');
    }
  };

  const handleEmergencyAccess = () => {
    navigate('/admin/emergency-access');
  };

  const handleSystemRecovery = () => {
    navigate('/admin/system-recovery');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)',
        backgroundImage: 'url("/admin-security-pattern.svg")',
        backgroundSize: 'cover',
        backgroundBlendMode: 'overlay',
        p: 2,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Security Animation */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)',
          animation: 'securitySpin 8s linear infinite'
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
                  border: '3px solid',
                  borderColor: securityLevel === 'insecure' ? 'error.main' : 'success.main',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Security Status Indicator */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: securityLevel === 'insecure' ? 
                      'linear-gradient(90deg, #f44336, #ff9800)' : 
                      'linear-gradient(90deg, #4caf50, #8bc34a)'
                  }}
                />

                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4, position: 'relative' }}>
                  <AdminPanelSettings 
                    sx={{ 
                      fontSize: 48, 
                      color: 'error.main',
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
                      background: 'linear-gradient(135deg, #d32f2f, #f44336)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent'
                    }}
                  >
                    Admin Portal Login
                  </Typography>
                  <Typography variant="h6" color="text.secondary" fontWeight="normal" gutterBottom>
                    Healthcare System Administration
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage users, reports, and system settings
                  </Typography>
                  
                  {/* Security Level Indicator */}
                  <Chip 
                    icon={<Security />}
                    label={`Security: ${securityLevel.toUpperCase()}`}
                    color={securityLevel === 'insecure' ? 'error' : 'success'}
                    variant="outlined"
                    sx={{ mt: 1 }}
                  />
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
                    <Typography variant="body2" fontWeight="bold">
                      Security Alert
                    </Typography>
                    {error}
                  </Alert>
                )}

                {securityLevel === 'insecure' && (
                  <Alert 
                    severity="warning" 
                    sx={{ mb: 3 }}
                    icon={<Warning />}
                  >
                    <Typography variant="body2">
                      <strong>Insecure Connection:</strong> For enhanced security, 
                      please use HTTPS when accessing the admin portal.
                    </Typography>
                  </Alert>
                )}

                {!twoFactorRequired ? (
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <Box sx={{ mb: 3 }}>
                      <Controller
                        name="email"
                        control={control}
                        rules={{
                          required: 'Admin email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          },
                          validate: {
                            adminEmail: value => 
                              value.endsWith('@mediconnect.com') || 
                              'Must use authorized admin email domain'
                          }
                        }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Admin Email"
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
                                  boxShadow: '0 4px 12px rgba(211, 47, 47, 0.1)'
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
                          required: 'Admin password is required',
                          minLength: {
                            value: 12,
                            message: 'Admin password must be at least 12 characters'
                          },
                          pattern: {
                            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
                            message: 'Must include uppercase, lowercase, number, and special character'
                          }
                        }}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Admin Password"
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

                    <Box sx={{ mb: 3 }}>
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
                                color="error"
                              />
                            }
                            label="Remember this device (30 days)"
                          />
                        )}
                      />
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
                        backgroundColor: 'error.main',
                        boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)',
                        '&:hover': {
                          backgroundColor: 'error.dark',
                          boxShadow: '0 6px 20px rgba(211, 47, 47, 0.4)',
                          transform: 'translateY(-1px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        'Authenticate as Administrator'
                      )}
                    </Button>

                    <Button
                      fullWidth
                      variant="outlined"
                      size="large"
                      startIcon={<Fingerprint />}
                      onClick={handleBiometricLogin}
                      disabled={loading}
                      sx={{ 
                        mb: 3,
                        py: 1.5,
                        borderRadius: 2,
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        '&:hover': {
                          borderColor: 'primary.dark',
                          backgroundColor: 'primary.light',
                          transform: 'translateY(-1px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Biometric Authentication
                    </Button>
                  </form>
                ) : (
                  // Two-Factor Authentication Form
                  <Box>
                    <Typography variant="h6" gutterBottom textAlign="center">
                      Multi-Factor Authentication Required
                    </Typography>
                    <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
                      Enter the verification code from your authenticator app
                    </Typography>
                    
                    <TextField
                      fullWidth
                      label="6-Digit Verification Code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      disabled={loading}
                      inputProps={{ maxLength: 6 }}
                      sx={{ mb: 2 }}
                    />
                    
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={handleTwoFactorVerify}
                      disabled={loading || verificationCode.length !== 6}
                      sx={{ 
                        mb: 2,
                        py: 1.5,
                        backgroundColor: 'error.main'
                      }}
                    >
                      {loading ? <CircularProgress size={24} /> : 'Verify & Access System'}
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

                <Divider sx={{ my: 3 }} />

                {/* Emergency Access Section */}
                <Card 
                  variant="outlined" 
                  sx={{ 
                    borderColor: 'warning.main',
                    background: 'rgba(255, 152, 0, 0.02)'
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Emergency System Access
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                      <Button
                        variant="text"
                        color="warning"
                        size="small"
                        onClick={handleEmergencyAccess}
                        sx={{ textTransform: 'none' }}
                      >
                        Emergency Access
                      </Button>
                      <Button
                        variant="text"
                        color="warning"
                        size="small"
                        onClick={handleSystemRecovery}
                        sx={{ textTransform: 'none' }}
                      >
                        System Recovery
                      </Button>
                    </Box>
                  </CardContent>
                </Card>

                {/* Security Compliance Notice */}
                <Alert 
                  severity="info" 
                  sx={{ 
                    mt: 3,
                    borderRadius: 2
                  }}
                  icon={<Security />}
                >
                  <Typography variant="caption">
                    <strong>COMPLIANCE NOTICE:</strong> This admin portal is monitored and logged. 
                    All activities are recorded for security and compliance purposes. 
                    Unauthorized access attempts will be reported.
                  </Typography>
                </Alert>

                {/* Login Attempts Counter */}
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    Last successful login: {new Date().toLocaleDateString()} • 
                    Session timeout: 30 minutes
                  </Typography>
                </Box>
              </Paper>
            </Zoom>
          </Box>
        </Fade>
      </Container>

      <style jsx>{`
        @keyframes securitySpin {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-20px) rotate(360deg); }
        }
      `}</style>
    </Box>
  );
};

export default AdminLogin;