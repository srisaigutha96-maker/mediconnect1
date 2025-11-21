import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  FormControlLabel,
  Switch,
  Divider,
  Alert,
  IconButton,
  InputAdornment,
  MenuItem
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff, 
  Security, 
  Password, 
  DeviceHub, 
  History,
  Fingerprint,
  QrCode
} from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';

const SecuritySettings = () => {
  const { user } = useAuth();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    emailNotifications: true,
    smsNotifications: false,
    sessionTimeout: '30'
  });

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    
    // In a real app, this would call an API to change the password
    console.log('Password change requested');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleSecuritySettingChange = (setting) => {
    setSecuritySettings({
      ...securitySettings,
      [setting]: !securitySettings[setting]
    });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Security Settings
      </Typography>
      
      <Grid container spacing={3}>
        {/* Password Change Section */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Password sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Change Password</Typography>
              </Box>
              
              <form onSubmit={handlePasswordChange}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Current Password"
                      type={showCurrentPassword ? 'text' : 'password'}
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              edge="end"
                            >
                              {showCurrentPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="New Password"
                      type={showNewPassword ? 'text' : 'password'}
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              edge="end"
                            >
                              {showNewPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Confirm New Password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              edge="end"
                            >
                              {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button type="submit" variant="contained">
                      Update Password
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Two-Factor Authentication */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Security sx={{ mr: 1, color: 'secondary.main' }} />
                <Typography variant="h6">Two-Factor Authentication</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="subtitle1">Enable 2FA</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Add an extra layer of security to your account
                  </Typography>
                </Box>
                <Switch
                  checked={securitySettings.twoFactorAuth}
                  onChange={() => handleSecuritySettingChange('twoFactorAuth')}
                  color="primary"
                />
              </Box>
              
              {securitySettings.twoFactorAuth && (
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="outlined"
                    startIcon={<QrCode />}
                    sx={{ mr: 2 }}
                  >
                    Setup with QR Code
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Fingerprint />}
                  >
                    Use Biometrics
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
        
        {/* Notification Preferences */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DeviceHub sx={{ mr: 1, color: 'info.main' }} />
                <Typography variant="h6">Notification Preferences</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="subtitle1">Email Notifications</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Receive security alerts via email
                  </Typography>
                </Box>
                <Switch
                  checked={securitySettings.emailNotifications}
                  onChange={() => handleSecuritySettingChange('emailNotifications')}
                  color="primary"
                />
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="subtitle1">SMS Notifications</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Receive security alerts via SMS
                  </Typography>
                </Box>
                <Switch
                  checked={securitySettings.smsNotifications}
                  onChange={() => handleSecuritySettingChange('smsNotifications')}
                  color="primary"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Session Management */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <History sx={{ mr: 1, color: 'warning.main' }} />
                <Typography variant="h6">Session Management</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="subtitle1">Session Timeout</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Automatically log out after inactivity
                  </Typography>
                </Box>
                <TextField
                  select
                  value={securitySettings.sessionTimeout}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: e.target.value })}
                  sx={{ minWidth: 120 }}
                >
                  <MenuItem value="15">15 minutes</MenuItem>
                  <MenuItem value="30">30 minutes</MenuItem>
                  <MenuItem value="60">1 hour</MenuItem>
                  <MenuItem value="120">2 hours</MenuItem>
                </TextField>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="subtitle1">Active Sessions</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Manage your active login sessions
                  </Typography>
                </Box>
                <Button variant="outlined" color="error">
                  Logout All Devices
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Security Tips */}
        <Grid item xs={12}>
          <Alert severity="info">
            <Typography variant="subtitle2">Security Best Practices</Typography>
            <Typography variant="body2">
              • Use a strong password with at least 12 characters
              • Enable two-factor authentication
              • Regularly update your password
              • Never share your credentials
              • Log out from shared devices
            </Typography>
          </Alert>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SecuritySettings;