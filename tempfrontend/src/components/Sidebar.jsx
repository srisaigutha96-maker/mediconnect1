import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Collapse,
  Typography,
  Avatar,
  Chip,
  Divider,
  IconButton,
  Tooltip,
  Badge,
  useMediaQuery,
  useTheme,
  alpha
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore,
  Dashboard,
  MedicalServices,
  People,
  LocalPharmacy,
  Assignment,
  Inventory,
  Analytics,
  Settings,
  Help,
  Security,
  AdminPanelSettings,
  Emergency,
  CalendarToday,
  History,
  VideoCall,
  Medication,
  Description,
  Receipt,
  BarChart,
  BugReport,
  VerifiedUser,
  PersonAdd
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ open, onClose, variant = 'persistent' }) => {
  const { user, hasPermission, unreadNotifications = 0 } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [expandedItems, setExpandedItems] = useState({});

  // Role-based navigation configuration
  const navigationConfig = {
    patient: {
      main: [
        {
          label: 'Dashboard',
          icon: <Dashboard />,
          path: '/patient/dashboard',
          badge: unreadNotifications
        },
        {
          label: 'Book Appointment',
          icon: <MedicalServices />,
          path: '/patient/book-appointment'
        },
        {
          label: 'My Appointments',
          icon: <CalendarToday />,
          path: '/patient/appointments',
          children: [
            { label: 'Upcoming', path: '/patient/appointments/upcoming' },
            { label: 'Past Appointments', path: '/patient/appointments/history' },
            { label: 'Video Consultations', path: '/patient/appointments/video' }
          ]
        },
        {
          label: 'Prescriptions',
          icon: <Medication />,
          path: '/patient/prescriptions',
          children: [
            { label: 'Current', path: '/patient/prescriptions/current' },
            { label: 'History', path: '/patient/prescriptions/history' },
            { label: 'Upload Prescription', path: '/patient/prescriptions/upload' }
          ]
        },
        {
          label: 'Medical Records',
          icon: <Description />,
          path: '/patient/records',
          children: [
            { label: 'Health Profile', path: '/patient/records/profile' },
            { label: 'Lab Results', path: '/patient/records/labs' },
            { label: 'Medical History', path: '/patient/records/history' }
          ]
        },
        {
          label: 'Pharmacy',
          icon: <LocalPharmacy />,
          path: '/patient/pharmacy',
          children: [
            { label: 'Order Medicines', path: '/patient/pharmacy/order' },
            { label: 'Order History', path: '/patient/pharmacy/history' },
            { label: 'Price Check', path: '/patient/pharmacy/prices' }
          ]
        }
      ],
      quick: [
        { label: 'Emergency Help', icon: <Emergency />, path: '/emergency', color: 'error' },
        { label: 'Video Consultation', icon: <VideoCall />, path: '/video-consult', color: 'primary' },
        { label: 'Find Doctors', icon: <People />, path: '/doctors', color: 'secondary' }
      ]
    },
    doctor: {
      main: [
        {
          label: 'Doctor Dashboard',
          icon: <Dashboard />,
          path: '/doctor/dashboard',
          badge: unreadNotifications
        },
        {
          label: 'Appointments',
          icon: <CalendarToday />,
          path: '/doctor/appointments',
          children: [
            { label: 'Today', path: '/doctor/appointments/today' },
            { label: 'Upcoming', path: '/doctor/appointments/upcoming' },
            { label: 'Calendar View', path: '/doctor/appointments/calendar' }
          ]
        },
        {
          label: 'Patients',
          icon: <People />,
          path: '/doctor/patients',
          children: [
            { label: 'My Patients', path: '/doctor/patients/list' },
            { label: 'Patient Records', path: '/doctor/patients/records' },
            { label: 'Medical History', path: '/doctor/patients/history' }
          ]
        },
        {
          label: 'Prescriptions',
          icon: <Assignment />,
          path: '/doctor/prescriptions',
          children: [
            { label: 'Create Prescription', path: '/doctor/prescriptions/create' },
            { label: 'Prescription History', path: '/doctor/prescriptions/history' },
            { label: 'Templates', path: '/doctor/prescriptions/templates' }
          ]
        },
        {
          label: 'Telemedicine',
          icon: <VideoCall />,
          path: '/doctor/telemedicine',
          children: [
            { label: 'Video Calls', path: '/doctor/telemedicine/calls' },
            { label: 'Chat Consultations', path: '/doctor/telemedicine/chat' },
            { label: 'Remote Monitoring', path: '/doctor/telemedicine/monitoring' }
          ]
        },
        {
          label: 'Analytics',
          icon: <Analytics />,
          path: '/doctor/analytics',
          children: [
            { label: 'Practice Analytics', path: '/doctor/analytics/practice' },
            { label: 'Patient Statistics', path: '/doctor/analytics/patients' },
            { label: 'Revenue Reports', path: '/doctor/analytics/revenue' }
          ]
        }
      ],
      quick: [
        { label: 'Quick Prescription', icon: <Assignment />, path: '/doctor/prescriptions/quick', color: 'primary' },
        { label: 'Emergency Cases', icon: <Emergency />, path: '/doctor/emergency', color: 'error' },
        { label: 'Availability', icon: <CalendarToday />, path: '/doctor/availability', color: 'warning' }
      ]
    },
    pharmacy: {
      main: [
        {
          label: 'Pharmacy Dashboard',
          icon: <Dashboard />,
          path: '/pharmacy/dashboard',
          badge: unreadNotifications
        },
        {
          label: 'Prescription Validation',
          icon: <VerifiedUser />,
          path: '/pharmacy/validate',
          children: [
            { label: 'Pending', path: '/pharmacy/validate/pending' },
            { label: 'Validated', path: '/pharmacy/validate/completed' },
            { label: 'Rejected', path: '/pharmacy/validate/rejected' }
          ]
        },
        {
          label: 'Inventory Management',
          icon: <Inventory />,
          path: '/pharmacy/inventory',
          children: [
            { label: 'Stock Overview', path: '/pharmacy/inventory/overview' },
            { label: 'Low Stock Alerts', path: '/pharmacy/inventory/alerts' },
            { label: 'Medicine Database', path: '/pharmacy/inventory/medicines' },
            { label: 'Suppliers', path: '/pharmacy/inventory/suppliers' }
          ]
        },
        {
          label: 'Orders & Sales',
          icon: <Receipt />,
          path: '/pharmacy/orders',
          children: [
            { label: 'New Orders', path: '/pharmacy/orders/new' },
            { label: 'Order History', path: '/pharmacy/orders/history' },
            { label: 'Sales Report', path: '/pharmacy/orders/sales' }
          ]
        },
        {
          label: 'Customer Management',
          icon: <People />,
          path: '/pharmacy/customers',
          children: [
            { label: 'Customer Database', path: '/pharmacy/customers/database' },
            { label: 'Loyalty Program', path: '/pharmacy/customers/loyalty' },
            { label: 'Prescription History', path: '/pharmacy/customers/prescriptions' }
          ]
        },
        {
          label: 'Pharmacy Analytics',
          icon: <BarChart />,
          path: '/pharmacy/analytics',
          children: [
            { label: 'Sales Analytics', path: '/pharmacy/analytics/sales' },
            { label: 'Inventory Analytics', path: '/pharmacy/analytics/inventory' },
            { label: 'Customer Analytics', path: '/pharmacy/analytics/customers' }
          ]
        }
      ],
      quick: [
        { label: 'Quick Validation', icon: <VerifiedUser />, path: '/pharmacy/validate/quick', color: 'primary' },
        { label: 'Stock Check', icon: <Inventory />, path: '/pharmacy/inventory/check', color: 'warning' },
        { label: 'Emergency Orders', icon: <Emergency />, path: '/pharmacy/orders/emergency', color: 'error' }
      ]
    },
    admin: {
      main: [
        {
          label: 'Admin Dashboard',
          icon: <Dashboard />,
          path: '/admin/dashboard',
          badge: unreadNotifications
        },
        {
          label: 'User Management',
          icon: <People />,
          path: '/admin/users',
          children: [
            { label: 'All Users', path: '/admin/users/all' },
            { label: 'Pending Approvals', path: '/admin/users/pending' },
            { label: 'User Analytics', path: '/admin/users/analytics' },
            { label: 'Role Management', path: '/admin/users/roles' }
          ]
        },
        {
          label: 'System Monitoring',
          icon: <BarChart />,
          path: '/admin/monitoring',
          children: [
            { label: 'System Health', path: '/admin/monitoring/health' },
            { label: 'Performance Metrics', path: '/admin/monitoring/performance' },
            { label: 'Error Logs', path: '/admin/monitoring/errors' },
            { label: 'Audit Trail', path: '/admin/monitoring/audit' }
          ]
        },
        {
          label: 'Security',
          icon: <Security />,
          path: '/admin/security',
          children: [
            { label: 'Access Control', path: '/admin/security/access' },
            { label: 'Security Logs', path: '/admin/security/logs' },
            { label: 'Compliance', path: '/admin/security/compliance' },
            { label: 'Data Protection', path: '/admin/security/data' }
          ]
        },
        {
          label: 'Reports & Analytics',
          icon: <Analytics />,
          path: '/admin/reports',
          children: [
            { label: 'System Reports', path: '/admin/reports/system' },
            { label: 'Financial Reports', path: '/admin/reports/financial' },
            { label: 'User Reports', path: '/admin/reports/users' },
            { label: 'Custom Reports', path: '/admin/reports/custom' }
          ]
        },
        {
          label: 'System Settings',
          icon: <Settings />,
          path: '/admin/settings',
          children: [
            { label: 'General Settings', path: '/admin/settings/general' },
            { label: 'Email Templates', path: '/admin/settings/email' },
            { label: 'Notification Settings', path: '/admin/settings/notifications' },
            { label: 'Backup & Restore', path: '/admin/settings/backup' }
          ]
        }
      ],
      quick: [
        { label: 'System Health', icon: <BugReport />, path: '/admin/monitoring/health', color: 'warning' },
        { label: 'User Approvals', icon: <PersonAdd />, path: '/admin/users/pending', color: 'primary' },
        { label: 'Security Dashboard', icon: <Security />, path: '/admin/security/dashboard', color: 'error' }
      ]
    }
  };

  // Get user configuration or default to patient
  const userRole = user?.role || 'patient';
  const userConfig = navigationConfig[userRole] || navigationConfig.patient;
  const navigationItems = userConfig.main;
  const quickActions = userConfig.quick;

  useEffect(() => {
    // Initialize expanded state based on current path
    const initialExpanded = {};
    navigationItems.forEach(item => {
      if (item.children) {
        initialExpanded[item.label] = item.children.some(child => 
          location.pathname.startsWith(child.path)
        );
      }
    });
    setExpandedItems(initialExpanded);
  }, [navigationItems, location.pathname]);

  const handleItemClick = (item) => {
    if (item.children) {
      setExpandedItems(prev => ({
        ...prev,
        [item.label]: !prev[item.label]
      }));
    } else {
      navigate(item.path);
      if (isMobile) onClose();
    }
  };

  const handleSubItemClick = (path) => {
    navigate(path);
    if (isMobile) onClose();
  };

  const handleQuickActionClick = (path) => {
    navigate(path);
    if (isMobile) onClose();
  };

  const isItemActive = (item) => {
    if (item.path === location.pathname) return true;
    if (item.children) {
      return item.children.some(child => child.path === location.pathname);
    }
    return false;
  };

  const isSubItemActive = (path) => {
    return location.pathname === path;
  };

  const getRoleColor = (role) => {
    const colors = {
      patient: 'primary',
      doctor: 'secondary',
      pharmacy: 'success',
      admin: 'error'
    };
    return colors[role] || 'default';
  };

  const drawerWidth = 280;

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          border: 'none',
          background: theme.palette.mode === 'dark' 
            ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
            : 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
          boxShadow: theme.shadows[2]
        },
      }}
    >
      {/* User Profile Section */}
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            src={user?.avatar}
            sx={{ 
              width: 48, 
              height: 48,
              mr: 2,
              bgcolor: theme.palette[getRoleColor(userRole)]?.main || theme.palette.primary.main
            }}
          >
            {user?.name?.charAt(0) || 'U'}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight="bold" noWrap>
              {user?.name || 'User'}
            </Typography>
            <Chip 
              label={userRole} 
              size="small" 
              color={getRoleColor(userRole)}
              sx={{ height: 20, fontSize: '0.7rem' }}
            />
          </Box>
        </Box>

        {/* Quick Actions */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {quickActions.map((action, index) => (
            <Tooltip key={index} title={action.label}>
              <IconButton
                size="small"
                onClick={() => handleQuickActionClick(action.path)}
                sx={{
                  backgroundColor: theme.palette[action.color]?.light || theme.palette.primary.light,
                  color: theme.palette[action.color]?.main || theme.palette.primary.main,
                  '&:hover': {
                    backgroundColor: theme.palette[action.color]?.main || theme.palette.primary.main,
                    color: 'white'
                  }
                }}
              >
                {action.icon}
              </IconButton>
            </Tooltip>
          ))}
        </Box>
      </Box>

      {/* Navigation Items */}
      <List sx={{ flex: 1, overflow: 'auto', p: 1 }}>
        {navigationItems.map((item, index) => (
          <Box key={item.label}>
            <ListItem disablePadding sx={{ display: 'block', mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleItemClick(item)}
                selected={isItemActive(item)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  '&.Mui-selected': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.12),
                    color: theme.palette.primary.main,
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.18),
                    },
                  },
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isItemActive(item) ? theme.palette.primary.main : 'inherit',
                    minWidth: 40
                  }}
                >
                  {item.badge && item.badge > 0 ? (
                    <Badge badgeContent={item.badge} color="error" overlap="circular">
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )}
                </ListItemIcon>
                
                <ListItemText 
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isItemActive(item) ? 'bold' : 'normal',
                    fontSize: '0.9rem'
                  }}
                />
                
                {item.children && (
                  expandedItems[item.label] ? <ExpandLess /> : <ExpandMore />
                )}
              </ListItemButton>
            </ListItem>

            {/* Sub-items */}
            {item.children && (
              <Collapse in={expandedItems[item.label]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.children.map((child) => (
                    <ListItemButton
                      key={child.path}
                      onClick={() => handleSubItemClick(child.path)}
                      selected={isSubItemActive(child.path)}
                      sx={{
                        pl: 4,
                        borderRadius: 2,
                        mb: 0.5,
                        '&.Mui-selected': {
                          backgroundColor: alpha(theme.palette.primary.main, 0.08),
                          color: theme.palette.primary.main,
                          '&:hover': {
                            backgroundColor: alpha(theme.palette.primary.main, 0.15),
                          },
                        },
                        '&:hover': {
                          backgroundColor: theme.palette.action.hover,
                        },
                      }}
                    >
                      <ListItemText 
                        primary={child.label}
                        primaryTypographyProps={{
                          fontSize: '0.85rem',
                          fontWeight: isSubItemActive(child.path) ? 'medium' : 'normal'
                        }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </Box>
        ))}
      </List>

      <Divider />

      {/* Bottom Actions */}
      <Box sx={{ p: 2 }}>
        <List dense>
          <ListItemButton 
            onClick={() => handleQuickActionClick('/settings')}
            sx={{ borderRadius: 2, mb: 0.5 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Settings />
            </ListItemIcon>
            <ListItemText 
              primary="Settings"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItemButton>
          
          <ListItemButton 
            onClick={() => handleQuickActionClick('/help')}
            sx={{ borderRadius: 2 }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Help />
            </ListItemIcon>
            <ListItemText 
              primary="Help & Support"
              primaryTypographyProps={{ fontSize: '0.9rem' }}
            />
          </ListItemButton>
        </List>
      </Box>

      {/* System Status (Admin only) */}
      {userRole === 'admin' && (
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
            System Status
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: 'success.main',
                animation: 'pulse 2s infinite'
              }}
            />
            <Typography variant="caption" color="success.main">
              All Systems Operational
            </Typography>
          </Box>
        </Box>
      )}

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </Drawer>
  );
};

export default Sidebar;