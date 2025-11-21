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
  CardContent
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  MedicalServices,
  Google,
  Facebook,
  Apple
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authAPI } from '../../services/api';
import PasswordStrength from '../../components/PasswordStrength';
import SocialLogin from '../../components/SocialLogin';
import SessionTimeout from '../../components/SessionTimeout';

const PatientLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/patient/dashboard';

  // Redirect if already logged in
  useEffect(() => {
    if (user && user.role === 'patient') {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const { control, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      email: localStorage.getItem('rememberedEmail') || '',
      password: '',
      rememberMe: !!localStorage.getItem('rememberedEmail')
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    
    try {
      // Remember email if requested
      if (data.rememberMe) {
        localStorage.setItem('rememberedEmail', data.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }

      await login(data.email, data.password, 'patient');
      
      // Track login event
      window.gtag('event', 'login', {
        method: 'email',
        role: 'patient'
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
        role: 'patient',
        error: message
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      setLoading(true);
      const response = await authAPI.socialLogin(provider, 'patient');
      window.location.href = response.data.authUrl;
    } catch (error) {
      setError(`Social login failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigate('/patient/forgot-password');
  };

  const handleEmergencyAccess = () => {
    navigate('/emergency-access');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        backgroundImage: 'url("/medical-pattern.svg")',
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
                {/* Decorative Medical Icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 100,
                    height: 100,
                    background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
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

                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4, position: 'relative' }}>
                  <MedicalServices 
                    sx={{ 
                      fontSize: 48, 
                      color: 'primary.main',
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
                      background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent'
                    }}
                  >
                    Patient Login
                  </Typography>
                  <Typography variant="h6" color="text.secondary" fontWeight="normal">
                    Access your personal health portal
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

                <form onSubmit={handleSubmit(onSubmit)}>
                  <Box sx={{ mb: 3 }}>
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
                                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.1)'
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
                    <PasswordStrength password={watch('password')} />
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
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <input
                            type="checkbox"
                            id="rememberMe"
                            {...field}
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                            style={{ marginRight: 8 }}
                          />
                          <Typography variant="body2" component="label" htmlFor="rememberMe">
                            Remember me
                          </Typography>
                        </Box>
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
                      mb: 3, 
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                      '&:hover': {
                        boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
                        transform: 'translateY(-1px)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      'Sign In to Patient Portal'
                    )}
                  </Button>
                </form>

                <Divider sx={{ my: 3 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ px: 2 }}>
                    OR CONTINUE WITH
                  </Typography>
                </Divider>

                <SocialLogin 
                  onSocialLogin={handleSocialLogin}
                  loading={loading}
                  role="patient"
                />

                <Box sx={{ textAlign: 'center', mt: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Don't have a patient account?{' '}
                    <Link
                      component={RouterLink}
                      to="/patient/signup"
                      variant="body2"
                      sx={{ 
                        fontWeight: 'bold', 
                        textDecoration: 'none',
                        color: 'primary.main',
                        '&:hover': { textDecoration: 'underline' }
                      }}
                    >
                      Sign up here
                    </Link>
                  </Typography>
                </Box>

                {/* Emergency Access */}
                <Card 
                  variant="outlined" 
                  sx={{ 
                    mt: 3,
                    borderColor: 'error.light',
                    background: 'rgba(211, 47, 47, 0.02)'
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Emergency Medical Access
                    </Typography>
                    <Button
                      variant="text"
                      color="error"
                      size="small"
                      onClick={handleEmergencyAccess}
                      sx={{ textTransform: 'none' }}
                    >
                      Need immediate medical assistance?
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
                  icon={false}
                >
                  <Typography variant="caption">
                    <strong>🔒 Secure Portal:</strong> This is a protected healthcare platform. 
                    Your medical data is encrypted and secure. Unauthorized access is prohibited.
                  </Typography>
                </Alert>
              </Paper>
            </Zoom>
          </Box>
        </Fade>

        {/* Session Timeout Handler */}
        <SessionTimeout />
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

export default PatientLogin;