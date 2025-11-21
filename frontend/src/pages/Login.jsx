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
  Card,
  CardContent,
  Grid
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  MedicalServices,
  LocalPharmacy,
  AdminPanelSettings,
  ArrowForward
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { authAPI } from '../services/api';

const Login = () => {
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
      
      navigate(from, { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || 
                     error.message || 
                     'Login failed. Please check your credentials.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const roleLoginOptions = [
    {
      title: 'Doctor Login',
      description: 'Access your doctor portal',
      icon: <MedicalServices />,
      path: '/doctor/login',
      color: 'secondary'
    },
    {
      title: 'Pharmacy Login',
      description: 'Access your pharmacy portal',
      icon: <LocalPharmacy />,
      path: '/pharmacy/login',
      color: 'success'
    },
    {
      title: 'Admin Login',
      description: 'Access admin dashboard',
      icon: <AdminPanelSettings />,
      path: '/admin/login',
      color: 'warning'
    }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        py: 4 
      }}>
        <Grid container spacing={4}>
          {/* Login Form */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 4 }}>
              <Box sx={{ mb: 3, textAlign: 'center' }}>
                <Person sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" component="h1" gutterBottom>
                  Patient Portal Login
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Sign in to access your health records, book appointments, and manage your medical care
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
                  {error}
                </Alert>
              )}

              <form onSubmit={handleSubmit(onSubmit)}>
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
                      margin="normal"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email />
                          </InputAdornment>
                        )
                      }}
                    />
                  )}
                />

                <Controller
                  name="password"
                  control={control}
                  rules={{
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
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
                      margin="normal"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock />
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

                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  mt: 2,
                  mb: 3
                }}>
                  <Controller
                    name="rememberMe"
                    control={control}
                    render={({ field }) => (
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          style={{ marginRight: 8 }}
                        />
                        <Typography variant="body2">Remember me</Typography>
                      </Box>
                    )}
                  />
                  <Link 
                    component={RouterLink} 
                    to="/forgot-password" 
                    variant="body2"
                  >
                    Forgot Password?
                  </Link>
                </Box>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{ mb: 2 }}
                >
                  {loading ? <CircularProgress size={24} /> : 'Sign In'}
                </Button>

                <Divider sx={{ my: 3 }}>OR</Divider>

                <Box sx={{ textAlign: 'center', mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Don't have an account?{' '}
                    <Link component={RouterLink} to="/patient/signup">
                      Sign Up
                    </Link>
                  </Typography>
                </Box>
              </form>
            </Paper>
          </Grid>

          {/* Role Selection */}
          <Grid item xs={12} md={6}>
            <Box>
              <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
                Healthcare Professional?
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Access your dedicated portal by selecting your role below
              </Typography>
              
              <Grid container spacing={2} sx={{ mt: 2 }}>
                {roleLoginOptions.map((option, index) => (
                  <Grid item xs={12} key={index}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateX(8px)',
                          boxShadow: 4
                        }
                      }}
                      onClick={() => navigate(option.path)}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box sx={{ color: `${option.color}.main` }}>
                              {option.icon}
                            </Box>
                            <Box>
                              <Typography variant="h6">
                                {option.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {option.description}
                              </Typography>
                            </Box>
                          </Box>
                          <ArrowForward sx={{ color: 'text.secondary' }} />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Login;

