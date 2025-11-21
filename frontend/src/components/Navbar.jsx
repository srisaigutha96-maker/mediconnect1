import React, { useState, useEffect, useRef } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Box,
  Avatar,
  Chip,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  InputBase,
  alpha,
  useScrollTrigger,
  Slide,
  Tooltip,
  Switch,
  FormControlLabel
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications,
  AccountCircle,
  Search,
  MedicalServices,
  Brightness4,
  Brightness7,
  ExitToApp,
  Settings,
  Help,
  Dashboard,
  People,
  LocalPharmacy,
  AdminPanelSettings,
  Emergency,
  Language,
  QrCode,
  Inventory,
  Assignment,
  Analytics
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';

// Scroll hide functionality
function HideOnScroll(props) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const Navbar = ({ onThemeToggle, darkMode, ...props }) => {
  const { user, logout, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const searchRef = useRef(null);

  // Sample notifications - in real app, this would come from API
  const sampleNotifications = [
    {
      id: 1,
      title: 'New Appointment Booking',
      message: 'John Smith booked an appointment for tomorrow',
      time: '5 minutes ago',
      type: 'appointment',
      read: false,
      priority: 'medium'
    },
    {
      id: 2,
      title: 'Prescription Ready',
      message: 'Prescription #12345 is ready for validation',
      time: '1 hour ago',
      type: 'prescription',
      read: false,
      priority: 'high'
    },
    {
      id: 3,
      title: 'System Update',
      message: 'Scheduled maintenance tonight at 2 AM',
      time: '2 hours ago',
      type: 'system',
      read: true,
      priority: 'low'
    }
  ];

  useEffect(() => {
    setNotifications(sampleNotifications);
    setUnreadCount(sampleNotifications.filter(n => !n.read).length);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationMenuOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationMenuClose = () => {
    setNotificationAnchor(null);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
      handleProfileMenuClose();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleNotificationClick = (notification) => {
    // Mark as read and handle navigation based on notification type
    const updatedNotifications = notifications.map(n =>
      n.id === notification.id ? { ...n, read: true } : n
    );
    setNotifications(updatedNotifications);
    setUnreadCount(updatedNotifications.filter(n => !n.read).length);

    // Navigate based on notification type
    switch (notification.type) {
      case 'appointment':
        navigate('/appointments');
        break;
      case 'prescription':
        navigate('/prescriptions');
        break;
      case 'system':
        navigate('/admin/system');
        break;
      default:
        break;
    }

    handleNotificationMenuClose();
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'emergency':
        navigate('/emergency');
        break;
      case 'qr_scanner':
        navigate('/qr-scanner');
        break;
      case 'search_patients':
        setSearchOpen(true);
        break;
      default:
        break;
    }
  };

  const getRoleBasedNavigation = () => {
    // If user is not logged in, show portal links
    if (!user) {
      return [
        { label: 'Home', path: '/', icon: <Dashboard />, show: true },
        { label: 'Doctor Portal', path: '/doctor/login', icon: <MedicalServices />, show: true },
        { label: 'Pharmacy Portal', path: '/pharmacy/login', icon: <LocalPharmacy />, show: true },
        { label: 'Admin Portal', path: '/admin/login', icon: <AdminPanelSettings />, show: true }
      ];
    }

    const baseItems = [
      { label: 'Dashboard', path: '/dashboard', icon: <Dashboard />, show: true }
    ];

    switch (user?.role) {
      case 'patient':
        return [
          ...baseItems,
          { label: 'Book Appointment', path: '/book-appointment', icon: <MedicalServices /> },
          { label: 'My Prescriptions', path: '/prescriptions', icon: <LocalPharmacy /> },
          { label: 'Medical Records', path: '/medical-records', icon: <People /> }
        ];
      case 'doctor':
        return [
          ...baseItems,
          { label: 'Appointments', path: '/doctor/appointments', icon: <MedicalServices /> },
          { label: 'Patients', path: '/doctor/patients', icon: <People /> },
          { label: 'Prescriptions', path: '/doctor/prescriptions', icon: <LocalPharmacy /> }
        ];
      case 'pharmacy':
        return [
          ...baseItems,
          { label: 'Validate Prescriptions', path: '/pharmacy/validate', icon: <LocalPharmacy /> },
          { label: 'Manage Stock', path: '/pharmacy/stock', icon: <Inventory /> },
          { label: 'Orders', path: '/pharmacy/orders', icon: <Assignment /> }
        ];
      case 'admin':
        return [
          ...baseItems,
          { label: 'User Management', path: '/admin/users', icon: <People /> },
          { label: 'System Reports', path: '/admin/reports', icon: <Analytics /> },
          { label: 'System Settings', path: '/admin/settings', icon: <Settings /> }
        ];
      default:
        return baseItems;
    }
  };

  const navigationItems = getRoleBasedNavigation();

  const getRoleColor = (role) => {
    const colors = {
      patient: 'primary',
      doctor: 'secondary',
      pharmacy: 'success',
      admin: 'error'
    };
    return colors[role] || 'default';
  };

  const getWelcomeText = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <>
      <HideOnScroll {...props}>
        <AppBar 
          position="fixed" 
          sx={{ 
            zIndex: theme.zIndex.drawer + 1,
            background: darkMode 
              ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
              : 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            boxShadow: theme.shadows[4],
            backdropFilter: 'blur(10px)',
            borderBottom: `1px solid ${alpha(theme.palette.common.white, 0.1)}`
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between', minHeight: { xs: 56, sm: 64 } }}>
            {/* Left Section - Logo and Menu */}
            <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={() => setMobileMenuOpen(true)}
                sx={{ mr: 2, display: { md: 'none' } }}
              >
                <MenuIcon />
              </IconButton>

              {/* Logo */}
              <Box 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  cursor: 'pointer',
                  textDecoration: 'none',
                  color: 'inherit'
                }}
                component={RouterLink}
                to="/"
              >
                <MedicalServices sx={{ mr: 1, fontSize: 32 }} />
                <Typography
                  variant="h6"
                  noWrap
                  component="div"
                  sx={{ 
                    display: { xs: 'none', sm: 'block' },
                    fontWeight: 'bold',
                    background: 'linear-gradient(45deg, #ffffff, #e3f2fd)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent'
                  }}
                >
                  MediConnect
                </Typography>
              </Box>

              {/* Desktop Navigation */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, ml: 4, gap: 1 }}>
                {navigationItems.map((item) => (
                  <Button
                    key={item.path}
                    color="inherit"
                    startIcon={item.icon}
                    component={RouterLink}
                    to={item.path}
                    sx={{
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                      transition: 'all 0.3s ease',
                      backgroundColor: location.pathname === item.path 
                        ? alpha(theme.palette.common.white, 0.15)
                        : 'transparent',
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.common.white, 0.1),
                        transform: 'translateY(-1px)'
                      }
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            </Box>

            {/* Center Section - Search (Conditional) */}
            {searchOpen && (
              <Box
                ref={searchRef}
                sx={{
                  position: 'absolute',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: { xs: 'none', md: 'flex' },
                  alignItems: 'center',
                  backgroundColor: alpha(theme.palette.common.white, 0.15),
                  borderRadius: 2,
                  px: 2,
                  py: 0.5,
                  minWidth: 300
                }}
              >
                <Search sx={{ mr: 1, color: 'inherit' }} />
                <InputBase
                  placeholder="Search patients, doctors, medications..."
                  sx={{ color: 'inherit', flex: 1 }}
                  autoFocus
                />
              </Box>
            )}

            {/* Right Section - Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {user ? (
                // Logged in user actions
                <>
                  {/* Quick Actions */}
                  {hasPermission('emergency_access') && (
                    <Tooltip title="Emergency Access">
                      <IconButton color="inherit" onClick={() => handleQuickAction('emergency')}>
                        <Emergency />
                      </IconButton>
                    </Tooltip>
                  )}

                  {hasPermission('qr_scanner') && (
                    <Tooltip title="QR Scanner">
                      <IconButton color="inherit" onClick={() => handleQuickAction('qr_scanner')}>
                        <QrCode />
                      </IconButton>
                    </Tooltip>
                  )}

                  {/* Search Toggle */}
                  <Tooltip title="Search">
                    <IconButton color="inherit" onClick={() => setSearchOpen(!searchOpen)}>
                      <Search />
                    </IconButton>
                  </Tooltip>

                  {/* Theme Toggle */}
                  <Tooltip title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
                    <IconButton color="inherit" onClick={onThemeToggle}>
                      {darkMode ? <Brightness7 /> : <Brightness4 />}
                    </IconButton>
                  </Tooltip>

                  {/* Language Selector */}
                  <Tooltip title="Language">
                    <IconButton color="inherit">
                      <Language />
                    </IconButton>
                  </Tooltip>

                  {/* Notifications */}
                  <Tooltip title="Notifications">
                    <IconButton color="inherit" onClick={handleNotificationMenuOpen}>
                      <Badge badgeContent={unreadCount} color="error">
                        <Notifications />
                      </Badge>
                    </IconButton>
                  </Tooltip>

                  {/* User Profile */}
                  <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
                    <Tooltip title="Account settings">
                      <IconButton
                        onClick={handleProfileMenuOpen}
                        sx={{ 
                          p: 0.5,
                          border: `2px solid ${alpha(theme.palette.common.white, 0.3)}`,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: alpha(theme.palette.common.white, 0.6),
                            transform: 'scale(1.05)'
                          }
                        }}
                      >
                        <Avatar
                          src={user?.avatar}
                          sx={{ 
                            width: 32, 
                            height: 32,
                            bgcolor: theme.palette.secondary.main
                          }}
                        >
                          {user?.name?.charAt(0) || 'U'}
                        </Avatar>
                      </IconButton>
                    </Tooltip>
                  </Box>
                </>
              ) : (
                // Not logged in - show login/signup buttons
                <>
                  {/* Theme Toggle */}
                  <Tooltip title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
                    <IconButton color="inherit" onClick={onThemeToggle}>
                      {darkMode ? <Brightness7 /> : <Brightness4 />}
                    </IconButton>
                  </Tooltip>

                  <Button 
                    color="inherit" 
                    onClick={() => navigate('/login')}
                    sx={{ 
                      ml: 1,
                      borderRadius: 2,
                      px: 2,
                      '&:hover': {
                        backgroundColor: alpha(theme.palette.common.white, 0.1)
                      }
                    }}
                  >
                    Patient Login
                  </Button>
                  <Button 
                    variant="contained" 
                    onClick={() => navigate('/patient/signup')}
                    sx={{ 
                      ml: 1,
                      bgcolor: 'background.paper',
                      color: 'primary.main',
                      borderRadius: 2,
                      px: 2,
                      '&:hover': {
                        bgcolor: 'background.paper',
                        opacity: 0.9
                      }
                    }}
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </Box>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        sx={{
          display: { md: 'none' },
          '& .MuiDrawer-paper': {
            width: 280,
            background: darkMode 
              ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
              : 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            color: 'white'
          }
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <MedicalServices sx={{ mr: 1, fontSize: 32 }} />
            <Typography variant="h6" fontWeight="bold">
              MediConnect
            </Typography>
          </Box>

          {/* User Info */}
          {user && (
            <Box sx={{ mb: 2, p: 2, bgcolor: alpha(theme.palette.common.white, 0.1), borderRadius: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Avatar src={user.avatar} sx={{ mr: 2, width: 40, height: 40 }}>
                  {user.name?.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {user.name}
                  </Typography>
                  <Chip 
                    label={user.role} 
                    size="small" 
                    color={getRoleColor(user.role)}
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                </Box>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                {getWelcomeText()}
              </Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ borderColor: alpha(theme.palette.common.white, 0.1) }} />

        {/* Navigation Items */}
        <List sx={{ flex: 1 }}>
          {navigationItems.map((item) => (
            <ListItem
              key={item.path}
              button
              component={RouterLink}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                mb: 0.5,
                mx: 1,
                borderRadius: 2,
                backgroundColor: location.pathname === item.path 
                  ? alpha(theme.palette.common.white, 0.15)
                  : 'transparent',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.common.white, 0.1)
                }
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: alpha(theme.palette.common.white, 0.1) }} />

        {/* Theme Toggle in Mobile Menu */}
        <Box sx={{ p: 2 }}>
          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={onThemeToggle}
                color="default"
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', color: 'white' }}>
                {darkMode ? <Brightness7 sx={{ mr: 1 }} /> : <Brightness4 sx={{ mr: 1 }} />}
                {darkMode ? 'Dark Mode' : 'Light Mode'}
              </Box>
            }
          />
        </Box>
      </Drawer>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        onClick={handleProfileMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 200,
            borderRadius: 2,
            boxShadow: theme.shadows[8],
            '& .MuiMenuItem-root': {
              px: 2,
              py: 1.5
            }
          }
        }}
      >
        {/* User Info in Menu */}
        <MenuItem disabled>
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Avatar src={user?.avatar} sx={{ mr: 2, width: 32, height: 32 }}>
              {user?.name?.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                {user?.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
          </Box>
        </MenuItem>

        <Divider />

        <MenuItem onClick={() => navigate('/profile')}>
          <ListItemIcon>
            <AccountCircle fontSize="small" />
          </ListItemIcon>
          <ListItemText>My Profile</ListItemText>
        </MenuItem>

        <MenuItem onClick={() => navigate('/settings')}>
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>

        <MenuItem onClick={() => navigate('/help')}>
          <ListItemIcon>
            <Help fontSize="small" />
          </ListItemIcon>
          <ListItemText>Help & Support</ListItemText>
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <ExitToApp fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={handleNotificationMenuClose}
        PaperProps={{
          sx: {
            mt: 1.5,
            width: 360,
            maxHeight: 400,
            borderRadius: 2,
            boxShadow: theme.shadows[8]
          }
        }}
      >
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" fontWeight="bold">
            Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {unreadCount} unread messages
          </Typography>
        </Box>

        <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">
                No notifications
              </Typography>
            </Box>
          ) : (
            notifications.map((notification) => (
              <MenuItem
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                sx={{
                  borderLeft: notification.priority === 'high' ? '4px solid' : 'none',
                  borderColor: 'error.main',
                  backgroundColor: !notification.read ? alpha(theme.palette.primary.main, 0.04) : 'transparent'
                }}
              >
                <Box sx={{ width: '100%' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {notification.title}
                    </Typography>
                    {!notification.read && (
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: 'primary.main'
                        }}
                      />
                    )}
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                    {notification.message}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {notification.time}
                  </Typography>
                </Box>
              </MenuItem>
            ))
          )}
        </Box>

        <Divider />

        <Box sx={{ p: 1 }}>
          <Button fullWidth size="small" onClick={() => navigate('/notifications')}>
            View All Notifications
          </Button>
        </Box>
      </Menu>

      {/* Spacer for fixed AppBar */}
      <Toolbar />
    </>
  );
};

export default Navbar;