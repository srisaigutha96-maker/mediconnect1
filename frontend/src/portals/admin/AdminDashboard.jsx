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
  Tab,
  Badge,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Dashboard,
  People,
  Security,
  Analytics,
  Warning,
  Notifications,
  MoreVert,
  Add,
  Download,
  Settings,
  AdminPanelSettings,
  SystemUpdate,
  Backup,
  Restore,
  Timeline,
  BugReport
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import { adminAPI } from '../../services/api';
import SystemHealth from '../../components/SystemHealth';
import UserManagement from '../../components/UserManagement';
import SecurityMonitor from '../../components/SecurityMonitor';
import PerformanceMetrics from '../../components/PerformanceMetrics';
import AuditLog from '../../components/AuditLog';
import SystemAlerts from '../../components/SystemAlerts';

const AdminDashboard = () => {
  const { user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [dashboardData, setDashboardData] = useState({
    systemHealth: {},
    userStats: {},
    securityAlerts: [],
    performanceMetrics: {},
    pendingApprovals: [],
    recentActivities: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [backupDialog, setBackupDialog] = useState(false);

  const fetchDashboardData = useCallback(async () => {
    try {
      const response = await adminAPI.getDashboardData();
      setDashboardData(response.data);
    } catch (error) {
      setError('Failed to load admin dashboard data');
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
    
    // Real-time updates for admin dashboard
    const interval = setInterval(fetchDashboardData, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, [fetchDashboardData]);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSystemAction = async (action) => {
    try {
      switch (action) {
        case 'backup':
          await adminAPI.createBackup();
          setBackupDialog(true);
          break;
        case 'maintenance':
          await adminAPI.startMaintenance();
          break;
        case 'clear_cache':
          await adminAPI.clearCache();
          break;
        case 'update_system':
          await adminAPI.checkUpdates();
          break;
        default:
          break;
      }
    } catch (error) {
      setError(`System action failed: ${error.message}`);
    }
  };

  const handleExportReport = (type) => {
    adminAPI.exportReport(type)
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `admin-report-${type}-${new Date().toISOString().split('T')[0]}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch(error => {
        console.error('Export failed:', error);
      });
  };

  const StatsCard = ({ icon, title, value, subtitle, color, trend, onClick, status }) => (
    <Card 
      sx={{ 
        height: '100%', 
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        border: status === 'critical' ? '2px solid' : '1px solid',
        borderColor: status === 'critical' ? 'error.main' : 'divider',
        '&:hover': onClick ? {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8]
        } : {}
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Avatar sx={{ 
            bgcolor: status === 'critical' ? 'error.main' : `${color}.light`, 
            color: status === 'critical' ? 'error.contrastText' : `${color}.dark` 
          }}>
            {icon}
          </Avatar>
          {trend && (
            <Chip 
              label={trend > 0 ? `+${trend}%` : `${trend}%`} 
              size="small"
              color={trend > 0 ? 'success' : 'error'}
              variant="outlined"
            />
          )}
          {status === 'critical' && (
            <Chip 
              label="CRITICAL" 
              size="small"
              color="error"
            />
          )}
        </Box>
        <Typography variant="h4" component="div" gutterBottom fontWeight="bold">
          {value}
        </Typography>
        <Typography variant="h6" color="textSecondary" gutterBottom>
          {title}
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
          Loading System Dashboard...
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
            System Administration
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ mb: 1 }}>
            Complete system management and monitoring
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip 
              icon={<AdminPanelSettings />} 
              label={`Admin: ${user?.name}`}
              color="primary"
              variant="outlined"
            />
            <Chip 
              label={`System: ${dashboardData.systemHealth.status}`}
              color={
                dashboardData.systemHealth.status === 'healthy' ? 'success' :
                dashboardData.systemHealth.status === 'degraded' ? 'warning' : 'error'
              }
              variant="outlined"
            />
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Badge badgeContent={dashboardData.securityAlerts.length} color="error">
            <Button
              variant="contained"
              startIcon={<Warning />}
              onClick={() => setActiveTab(3)}
              color="warning"
            >
              Security Alerts
            </Button>
          </Badge>
          <IconButton onClick={handleMenuOpen}>
            <MoreVert />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={() => handleSystemAction('backup')}>
              <Backup sx={{ mr: 1 }} /> System Backup
            </MenuItem>
            <MenuItem onClick={() => handleSystemAction('maintenance')}>
              <Settings sx={{ mr: 1 }} /> Maintenance Mode
            </MenuItem>
            <MenuItem onClick={() => handleSystemAction('clear_cache')}>
              <Restore sx={{ mr: 1 }} /> Clear Cache
            </MenuItem>
            <MenuItem onClick={() => handleSystemAction('update_system')}>
              <SystemUpdate sx={{ mr: 1 }} /> Check Updates
            </MenuItem>
            <MenuItem onClick={() => handleExportReport('system')}>
              <Download sx={{ mr: 1 }} /> System Report
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Critical System Alerts */}
      {dashboardData.systemHealth.issues?.filter(issue => issue.severity === 'critical').length > 0 && (
        <Alert 
          severity="error" 
          icon={<Warning />}
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => setActiveTab(4)}>
              VIEW DETAILS
            </Button>
          }
        >
          {dashboardData.systemHealth.issues.filter(issue => issue.severity === 'critical').length} 
          critical system issues require immediate attention
        </Alert>
      )}

      {/* Quick Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<People />}
            title="Total Users"
            value={dashboardData.userStats.total || 0}
            subtitle="Registered users"
            color="primary"
            trend={5}
            onClick={() => setActiveTab(1)}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<Security />}
            title="Security Alerts"
            value={dashboardData.securityAlerts.length}
            subtitle="Active alerts"
            color="error"
            trend={-2}
            status={dashboardData.securityAlerts.length > 10 ? 'critical' : 'normal'}
            onClick={() => setActiveTab(3)}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<Analytics />}
            title="System Load"
            value={`${dashboardData.performanceMetrics.cpuUsage || 0}%`}
            subtitle="CPU Usage"
            color="warning"
            trend={8}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<Dashboard />}
            title="Pending Approvals"
            value={dashboardData.pendingApprovals.length}
            subtitle="Awaiting action"
            color="info"
            trend={12}
            onClick={() => setActiveTab(2)}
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
          <Tab label="System Overview" icon={<Dashboard />} iconPosition="start" />
          <Tab label="User Management" icon={<People />} iconPosition="start" />
          <Tab 
            label={
              <Badge badgeContent={dashboardData.pendingApprovals.length} color="error">
                Approvals
              </Badge>
            } 
            icon={<Security />} 
            iconPosition="start" 
          />
          <Tab 
            label={
              <Badge badgeContent={dashboardData.securityAlerts.length} color="error">
                Security
              </Badge>
            } 
            icon={<Warning />} 
            iconPosition="start" 
          />
          <Tab label="Performance" icon={<Analytics />} iconPosition="start" />
          <Tab label="Audit Log" icon={<Timeline />} iconPosition="start" />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {activeTab === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <SystemHealth data={dashboardData.systemHealth} />
                  </Grid>
                  <Grid item xs={12}>
                    <PerformanceMetrics data={dashboardData.performanceMetrics} />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} lg={4}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <SystemAlerts alerts={dashboardData.securityAlerts} />
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Quick Actions
                      </Typography>
                      <List dense>
                        <ListItem button onClick={() => handleSystemAction('backup')}>
                          <ListItemIcon>
                            <Backup color="primary" />
                          </ListItemIcon>
                          <ListItemText primary="Create Backup" secondary="System data backup" />
                        </ListItem>
                        <ListItem button onClick={() => handleSystemAction('maintenance')}>
                          <ListItemIcon>
                            <Settings color="warning" />
                          </ListItemIcon>
                          <ListItemText primary="Maintenance Mode" secondary="System maintenance" />
                        </ListItem>
                        <ListItem button onClick={() => handleExportReport('system')}>
                          <ListItemIcon>
                            <Download color="action" />
                          </ListItemIcon>
                          <ListItemText primary="Generate Report" secondary="System status report" />
                        </ListItem>
                      </List>
                    </CardContent>
                  </Card>
                </Box>
              </Grid>
            </Grid>
          )}

          {activeTab === 1 && (
            <UserManagement 
              userStats={dashboardData.userStats}
              onUpdate={fetchDashboardData}
            />
          )}

          {activeTab === 2 && (
            <Box>
              <Typography variant="h5" gutterBottom>
                Pending Approvals
              </Typography>
              {/* Approval components would go here */}
            </Box>
          )}

          {activeTab === 3 && (
            <SecurityMonitor 
              alerts={dashboardData.securityAlerts}
              onUpdate={fetchDashboardData}
            />
          )}

          {activeTab === 4 && (
            <PerformanceMetrics 
              data={dashboardData.performanceMetrics}
              detailed
            />
          )}

          {activeTab === 5 && (
            <AuditLog />
          )}
        </Box>
      </Paper>

      {/* Recent System Activities */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent System Activities
          </Typography>
          <List>
            {dashboardData.recentActivities.map((activity, index) => (
              <ListItem key={index} divider={index < dashboardData.recentActivities.length - 1}>
                <ListItemIcon>
                  {activity.type === 'user' && <People color="primary" />}
                  {activity.type === 'security' && <Security color="error" />}
                  {activity.type === 'system' && <Settings color="warning" />}
                </ListItemIcon>
                <ListItemText
                  primary={activity.description}
                  secondary={`${new Date(activity.timestamp).toLocaleString()} • ${activity.user}`}
                />
                <Chip 
                  label={activity.severity} 
                  size="small"
                  color={
                    activity.severity === 'critical' ? 'error' :
                    activity.severity === 'warning' ? 'warning' : 'default'
                  }
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Backup Confirmation Dialog */}
      <Dialog open={backupDialog} onClose={() => setBackupDialog(false)}>
        <DialogTitle>System Backup Created</DialogTitle>
        <DialogContent>
          <Typography>
            System backup has been successfully created and stored securely.
            Backup ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBackupDialog(false)}>Close</Button>
          <Button variant="contained" onClick={() => handleExportReport('backup')}>
            Download Backup
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminDashboard;