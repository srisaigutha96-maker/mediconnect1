import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Grid, 
  Paper,
  Typography, 
  Card, 
  CardContent,
  Chip,
  Avatar,
  LinearProgress,
  useTheme
} from '@mui/material';
import {
  CalendarToday,
  People,
  AccessTime,
  TrendingUp,
  VideoCall,
  Notifications
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import { doctorAPI } from '../../services/api';
import RealTimeStats from '../../components/RealTimeStats';
import UpcomingAppointments from '../../components/UpcomingAppointments';
import QuickActions from '../../components/QuickActions';
import EarningsChart from '../../components/EarningsChart';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const theme = useTheme();
  const [dashboardData, setDashboardData] = useState({
    todayAppointments: 0,
    pendingConsultations: 0,
    totalPatients: 0,
    monthlyEarnings: 0,
    upcomingAppointments: [],
    performanceStats: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    // Set up real-time updates
    const interval = setInterval(fetchDashboardData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await doctorAPI.getDashboardData();
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatsCard = ({ icon, title, value, subtitle, color }) => (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'visible' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: `${color}.light`, color: `${color}.dark`, mr: 2 }}>
            {icon}
          </Avatar>
          <Typography variant="h6" color="textSecondary">
            {title}
          </Typography>
        </Box>
        <Typography variant="h4" component="div" gutterBottom>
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
      <Box sx={{ width: '100%' }}>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome back, Dr. {user?.name}
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Here's what's happening with your practice today
        </Typography>
      </Box>

      {/* Real-time Stats */}
      <RealTimeStats />

      {/* Main Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<People />}
            title="Today's Appointments"
            value={dashboardData.todayAppointments}
            subtitle="Scheduled consultations"
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<AccessTime />}
            title="Pending Consultations"
            value={dashboardData.pendingConsultations}
            subtitle="Awaiting your review"
            color="secondary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<TrendingUp />}
            title="Monthly Earnings"
            value={`$${dashboardData.monthlyEarnings}`}
            subtitle="Current month revenue"
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<CalendarToday />}
            title="Total Patients"
            value={dashboardData.totalPatients}
            subtitle="Registered patients"
            color="info"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Upcoming Appointments */}
        <Grid item xs={12} md={8}>
          <UpcomingAppointments 
            appointments={dashboardData.upcomingAppointments}
            onAppointmentUpdate={fetchDashboardData}
          />
        </Grid>

        {/* Quick Actions & Performance */}
        <Grid item xs={12} md={4}>
          <QuickActions />
          <Box sx={{ mt: 3 }}>
            <EarningsChart data={dashboardData.performanceStats} />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DoctorDashboard;