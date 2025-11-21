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
  ListItemIcon
} from '@mui/material';
import {
  LocalPharmacy,
  Assignment,
  Inventory,
  TrendingUp,
  Warning,
  Notifications,
  MoreVert,
  Add,
  Download,
  Upload,
  Schedule,
  People,
  Payment,
  Analytics,
  Emergency
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import { pharmacyAPI } from '../../services/api';
import RealTimeStats from '../../components/RealTimeStats';
import PendingPrescriptions from '../../components/PendingPrescriptions';
import InventoryAlerts from '../../components/InventoryAlerts';
import QuickActions from '../../components/QuickActions';
import SalesAnalytics from '../../components/SalesAnalytics';
import PharmacyMetrics from '../../components/PharmacyMetrics';

const PharmacyDashboard = () => {
  const { user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [dashboardData, setDashboardData] = useState({
    pendingPrescriptions: [],
    inventoryAlerts: [],
    todayOrders: [],
    pharmacyMetrics: {},
    recentActivity: [],
    quickStats: {
      pendingValidation: 0,
      lowStockItems: 0,
      todayOrders: 0,
      monthlyRevenue: 0
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      const response = await pharmacyAPI.getDashboardData();
      setDashboardData(response.data);
    } catch (error) {
      setError('Failed to load pharmacy dashboard data');
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
    
    // Set up real-time updates for pharmacy
    const interval = setInterval(fetchDashboardData, 15000); // 15 seconds for pharmacy
    return () => clearInterval(interval);
  }, [fetchDashboardData]);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleExportReport = (type) => {
    pharmacyAPI.exportReport(type)
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `pharmacy-report-${type}-${new Date().toISOString().split('T')[0]}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch(error => {
        console.error('Export failed:', error);
      });
    handleMenuClose();
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'validate_prescriptions':
        // Navigate to validation page
        window.location.href = '/pharmacy/validate-prescriptions';
        break;
      case 'manage_inventory':
        window.location.href = '/pharmacy/manage-stock';
        break;
      case 'add_medicine':
        // Open add medicine modal
        break;
      default:
        break;
    }
  };

  const StatsCard = ({ icon, title, value, subtitle, color, trend, onClick }) => (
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
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Avatar sx={{ bgcolor: `${color}.light`, color: `${color}.dark` }}>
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
          Loading Pharmacy Dashboard...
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
            Pharmacy Dashboard
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ mb: 1 }}>
            {user?.pharmacyName} • Managing medications and prescriptions
          </Typography>
          <Chip 
            icon={<LocalPharmacy />} 
            label={`License: ${user?.pharmacyLicense || 'Active'}`}
            color="success"
            variant="outlined"
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Badge badgeContent={dashboardData.quickStats.pendingValidation} color="error">
            <Button
              variant="contained"
              startIcon={<Assignment />}
              onClick={() => handleQuickAction('validate_prescriptions')}
              color="warning"
            >
              Validate Prescriptions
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
            <MenuItem onClick={() => handleExportReport('daily')}>
              <Download sx={{ mr: 1 }} /> Daily Report
            </MenuItem>
            <MenuItem onClick={() => handleExportReport('inventory')}>
              <Inventory sx={{ mr: 1 }} /> Inventory Report
            </MenuItem>
            <MenuItem onClick={() => handleExportReport('sales')}>
              <Analytics sx={{ mr: 1 }} /> Sales Report
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Critical Alerts */}
      {dashboardData.inventoryAlerts.filter(alert => alert.priority === 'critical').length > 0 && (
        <Alert 
          severity="error" 
          icon={<Emergency />}
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={() => setActiveTab(2)}>
              VIEW STOCK
            </Button>
          }
        >
          {dashboardData.inventoryAlerts.filter(alert => alert.priority === 'critical').length} 
          critical stock items need immediate attention
        </Alert>
      )}

      {/* Quick Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<Assignment />}
            title="Pending Prescriptions"
            value={dashboardData.quickStats.pendingValidation}
            subtitle="Awaiting validation"
            color="warning"
            trend={12}
            onClick={() => setActiveTab(1)}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<Inventory />}
            title="Low Stock Items"
            value={dashboardData.quickStats.lowStockItems}
            subtitle="Need reordering"
            color="error"
            trend={-5}
            onClick={() => setActiveTab(2)}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<Schedule />}
            title="Today's Orders"
            value={dashboardData.quickStats.todayOrders}
            subtitle="To be processed"
            color="info"
            trend={8}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            icon={<TrendingUp />}
            title="Monthly Revenue"
            value={`$${dashboardData.quickStats.monthlyRevenue}`}
            subtitle="Current month"
            color="success"
            trend={15}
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
          <Tab label="Overview" icon={<Analytics />} iconPosition="start" />
          <Tab 
            label={
              <Badge badgeContent={dashboardData.quickStats.pendingValidation} color="error">
                Prescriptions
              </Badge>
            } 
            icon={<Assignment />} 
            iconPosition="start" 
          />
          <Tab 
            label={
              <Badge badgeContent={dashboardData.quickStats.lowStockItems} color="warning">
                Inventory
              </Badge>
            } 
            icon={<Inventory />} 
            iconPosition="start" 
          />
          <Tab label="Analytics" icon={<TrendingUp />} iconPosition="start" />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {activeTab === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <PendingPrescriptions 
                      prescriptions={dashboardData.pendingPrescriptions.slice(0, 5)}
                      onUpdate={fetchDashboardData}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <SalesAnalytics data={dashboardData.pharmacyMetrics.sales} />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} lg={4}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <InventoryAlerts alerts={dashboardData.inventoryAlerts} />
                  <QuickActions 
                    role="pharmacy" 
                    onAction={handleQuickAction}
                    actions={[
                      { id: 'validate_prescriptions', label: 'Validate Prescriptions', icon: <Assignment /> },
                      { id: 'manage_inventory', label: 'Manage Inventory', icon: <Inventory /> },
                      { id: 'add_medicine', label: 'Add Medicine', icon: <Add /> },
                      { id: 'view_reports', label: 'View Reports', icon: <Analytics /> }
                    ]}
                  />
                  <PharmacyMetrics metrics={dashboardData.pharmacyMetrics} />
                </Box>
              </Grid>
            </Grid>
          )}

          {activeTab === 1 && (
            <PendingPrescriptions 
              prescriptions={dashboardData.pendingPrescriptions}
              onUpdate={fetchDashboardData}
              showAll
            />
          )}

          {activeTab === 2 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <InventoryAlerts 
                  alerts={dashboardData.inventoryAlerts}
                  showAll
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Quick Stock Actions
                    </Typography>
                    <List>
                      <ListItem button onClick={() => handleQuickAction('add_medicine')}>
                        <ListItemIcon>
                          <Add color="primary" />
                        </ListItemIcon>
                        <ListItemText primary="Add New Medicine" secondary="Add to inventory" />
                      </ListItem>
                      <ListItem button onClick={() => handleExportReport('inventory')}>
                        <ListItemIcon>
                          <Download color="action" />
                        </ListItemIcon>
                        <ListItemText primary="Export Stock Report" secondary="PDF/Excel format" />
                      </ListItem>
                      <ListItem button>
                        <ListItemIcon>
                          <Upload color="action" />
                        </ListItemIcon>
                        <ListItemText primary="Bulk Update" secondary="Update multiple items" />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {activeTab === 3 && (
            <SalesAnalytics 
              data={dashboardData.pharmacyMetrics.sales}
              detailed
            />
          )}
        </Box>
      </Paper>

      {/* Recent Activity */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Pharmacy Activity
          </Typography>
          <List>
            {dashboardData.recentActivity.map((activity, index) => (
              <ListItem key={index} divider={index < dashboardData.recentActivity.length - 1}>
                <ListItemIcon>
                  {activity.type === 'prescription' && <Assignment color="primary" />}
                  {activity.type === 'inventory' && <Inventory color="secondary" />}
                  {activity.type === 'order' && <Payment color="success" />}
                </ListItemIcon>
                <ListItemText
                  primary={activity.description}
                  secondary={new Date(activity.timestamp).toLocaleString()}
                />
                <Chip 
                  label={activity.status} 
                  size="small"
                  color={
                    activity.status === 'completed' ? 'success' :
                    activity.status === 'pending' ? 'warning' : 'default'
                  }
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PharmacyDashboard;