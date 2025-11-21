import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  LinearProgress,
  useTheme,
  useMediaQuery,
  IconButton,
  Menu,
  MenuItem,
  Alert,
  Tabs,
  Tab
} from '@mui/material';
import {
  CalendarToday,
  People,
  AccessTime,
  TrendingUp,
  VideoCall,
  Notifications,
  MoreVert,
  HealthAndSafety,
  LocalPharmacy,
  RecentActors,
  Emergency,
  Download
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import { patientAPI } from '../../services/api';
import RealTimeStats from '../../components/RealTimeStats';
import UpcomingAppointments from '../../components/UpcomingAppointments';
import HealthMetrics from '../../components/HealthMetrics';
import QuickActions from '../../components/QuickActions';
import MedicineReminders from '../../components/MedicineReminders';
import EmergencyAccess from '../../components/EmergencyAccess';
import { useNavigate } from 'react-router-dom';

const PatientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [dashboardData, setDashboardData] = useState({
    upcomingAppointments: [],
    recentPrescriptions: [],
    healthMetrics: {},
    medicineReminders: [],
    quickStats: {
      totalAppointments: 0,
      completedConsultations: 0,
      pendingPrescriptions: 0,
      healthScore: 0
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      const response = await patientAPI.getDashboardData();
      setDashboardData(response.data);
    } catch (error) {
      setError('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
    
    // Set up real-time updates
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, [fetchDashboardData]);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleExportData = () => {
    // Export health data
    patientAPI.exportHealthData()
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'my-health-data.pdf');
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch(error => {
        console.error('Export failed:', error);
      });
    handleMenuClose();
  };

  const StatsCard = ({ icon, title, value, subtitle, color, onClick }) => (
    <Card 
      sx={{ 
        height: '100%', 
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        '&:hover': onClick ? {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8]
        } : {}
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: `${color}.light`, color: `${color}.dark`, mr: 2 }}>
            {icon}
          </Avatar>
          <Typography variant="h6" color="textSecondary">
            {title}
          </Typography>
        </Box>
        <Typography variant="h4" component="div" gutterBottom fontWeight="bold">
          {value}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Box sx={{ width: '100%', p: 3 }}>
        <LinearProgress />
        <Typography variant="h6" sx={{ mt: 2, textAlign: 'center' }}>
          Loading your health dashboard...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, p: { xs: 1, sm: 2, md: 3 } }}>
      {/* Header */}
      <Box sx={{ 
        mb: 4,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: 2
      }}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Welcome back, {user?.firstName}!
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ mb: 1 }}>
            Here's your health overview for today
          </Typography>
          <Chip 
            icon={<HealthAndSafety />} 
            label={`Health Score: ${dashboardData.quickStats.healthScore}/100`}
            color={dashboardData.quickStats.healthScore > 80 ? 'success' : 'warning'}
            variant="outlined"
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={handleExportData}
            size={isMobile ? 'small' : 'medium'}
          >
            Export Data
          </Button>
          <IconButton onClick={handleMenuOpen}>
            <MoreVert />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleExportData}>
              <Download sx={{ mr: 1 }} /> Export Health Data
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <Notifications sx={{ mr: 1 }} /> Notification Settings
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Emergency Access - Top Priority */}
      <Box sx={{ mb: 3 }}>
        <EmergencyAccess />
      </Box>

      {/* Quick Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<CalendarToday />}
            title="Upcoming Appointments"
            value={dashboardData.quickStats.totalAppointments}
            subtitle="Scheduled consultations"
            color="primary"
            onClick={() => setActiveTab(1)}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<AccessTime />}
            title="Completed Visits"
            value={dashboardData.quickStats.completedConsultations}
            subtitle="Past consultations"
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<LocalPharmacy />}
            title="Active Prescriptions"
            value={dashboardData.quickStats.pendingPrescriptions}
            subtitle="Current medications"
            color="secondary"
            onClick={() => setActiveTab(2)}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<TrendingUp />}
            title="Health Score"
            value={dashboardData.quickStats.healthScore}
            subtitle="Overall wellness"
            color="info"
            onClick={() => setActiveTab(3)}
          />
        </Grid>
      </Grid>

      {/* Tabbed Content */}
      <Paper sx={{ width: '100%', mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Overview" icon={<HealthAndSafety />} iconPosition="start" />
          <Tab label="Appointments" icon={<CalendarToday />} iconPosition="start" />
          <Tab label="Medications" icon={<LocalPharmacy />} iconPosition="start" />
          <Tab label="Health Metrics" icon={<TrendingUp />} iconPosition="start" />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {activeTab === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                <UpcomingAppointments 
                  appointments={dashboardData.upcomingAppointments}
                  onAppointmentUpdate={fetchDashboardData}
                  patientView
                />
              </Grid>
              <Grid item xs={12} lg={4}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <MedicineReminders reminders={dashboardData.medicineReminders} />
                  <QuickActions role="patient" />
                </Box>
              </Grid>
            </Grid>
          )}

          {activeTab === 1 && (
            <UpcomingAppointments 
              appointments={dashboardData.upcomingAppointments}
              onAppointmentUpdate={fetchDashboardData}
              patientView
              showAll
            />
          )}

          {activeTab === 2 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <MedicineReminders 
                  reminders={dashboardData.medicineReminders}
                  showAll
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Recent Prescriptions
                    </Typography>
                    {dashboardData.recentPrescriptions.map((prescription, index) => (
                      <Box key={index} sx={{ mb: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                        <Typography variant="subtitle2">
                          Dr. {prescription.doctorName}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {new Date(prescription.date).toLocaleDateString()}
                        </Typography>
                        <Chip 
                          label={prescription.status} 
                          size="small"
                          color={prescription.status === 'active' ? 'success' : 'default'}
                          sx={{ mt: 1 }}
                        />
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {activeTab === 3 && (
            <HealthMetrics 
              metrics={dashboardData.healthMetrics}
              patientId={user?.id}
            />
          )}
        </Box>
      </Paper>

      {/* Real-time Alerts */}
      <RealTimeStats role="patient" />

      {/* Emergency Quick Access */}
      <Box sx={{ mt: 3 }}>
        <Card 
          sx={{ 
            border: '2px solid',
            borderColor: 'error.main',
            bgcolor: 'error.light',
            color: 'error.contrastText'
          }}
        >
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <Emergency sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h6" gutterBottom>
              Emergency Medical Assistance
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Need immediate medical help? Access emergency services quickly.
            </Typography>
            <Button
              variant="contained"
              color="error"
              size="large"
              onClick={() => window.open('tel:911')}
              sx={{ 
                mr: 2,
                bgcolor: 'error.main',
                '&:hover': { bgcolor: 'error.dark' }
              }}
            >
              Call Emergency
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              onClick={() => navigate('/emergency-services')}
            >
              Emergency Services
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default PatientDashboard;