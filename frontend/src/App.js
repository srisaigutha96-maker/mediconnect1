import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { 
  Box, 
  CircularProgress, 
  Backdrop,
  useTheme,
  useMediaQuery 
} from '@mui/material';
import { useAuth, useAuthStatus, useSecurity, useRoleFeatures } from './hooks/useAuth';
import { useSettings } from './context/SettingsContext';

// Components
import Layout from './components/Layout';
import EmergencyAccess from './components/EmergencyAccess';
import MaintenancePage from './components/MaintenancePage';
import NetworkStatus from './components/NetworkStatus';

// Lazy loaded components for code splitting
const PatientLogin = lazy(() => import('./portals/patient/PatientLogin'));
const PatientSignup = lazy(() => import('./portals/patient/PatientSignup'));
const PatientDashboard = lazy(() => import('./portals/patient/PatientDashboard'));
const BookAppointment = lazy(() => import('./portals/patient/BookAppointment'));
const PatientProfile = lazy(() => import('./portals/patient/PatientProfile'));

const DoctorLogin = lazy(() => import('./portals/doctor/DoctorLogin'));
const DoctorDashboard = lazy(() => import('./portals/doctor/DoctorDashboard'));
const ViewAppointments = lazy(() => import('./portals/doctor/ViewAppointments'));
const UploadPrescription = lazy(() => import('./portals/doctor/UploadPrescription'));
const DoctorProfile = lazy(() => import('./portals/doctor/DoctorProfile'));

const PharmacyLogin = lazy(() => import('./portals/pharmacy/PharmacyLogin'));
const PharmacyDashboard = lazy(() => import('./portals/pharmacy/PharmacyDashboard'));
const ValidatePrescription = lazy(() => import('./portals/pharmacy/ValidatePrescription'));
const ManageStock = lazy(() => import('./portals/pharmacy/ManageStock'));

const AdminLogin = lazy(() => import('./portals/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./portals/admin/AdminDashboard'));
const ApproveUsers = lazy(() => import('./portals/admin/ApproveUsers'));
const ViewReports = lazy(() => import('./portals/admin/ViewReports'));

// Public pages
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Medicines = lazy(() => import('./pages/Medicines'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Help = lazy(() => import('./pages/Help'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));

// Error pages
const NotFound = lazy(() => import('./pages/NotFound'));
const Unauthorized = lazy(() => import('./pages/Unauthorized'));
const ServerError = lazy(() => import('./pages/ServerError'));

// Loading component
const LoadingFallback = () => (
  <Backdrop open sx={{ color: '#fff', zIndex: 9999 }}>
    <Box sx={{ textAlign: 'center' }}>
      <CircularProgress color="inherit" size={60} />
      <Box sx={{ mt: 2 }}>
        <h3>Loading MediConnect</h3>
        <p>Your trusted healthcare platform</p>
      </Box>
    </Box>
  </Backdrop>
);

// Route protection components
const ProtectedRoute = ({ children, requiredRole = null, requiredPermissions = [] }) => {
  const { isAuthenticated, loading } = useAuth();
  const { hasPermission, hasAllPermissions } = useAuth();

  if (loading) {
    return <LoadingFallback />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (requiredRole && !hasPermission(requiredRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (requiredPermissions.length > 0 && !hasAllPermissions(requiredPermissions)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const { getDefaultRoute } = useRoleFeatures();

  if (loading) {
    return <LoadingFallback />;
  }

  if (isAuthenticated) {
    const defaultRoute = getDefaultRoute();
    return <Navigate to={defaultRoute} replace />;
  }

  return children;
};

// Main App Component
const App = () => {
  const { isAuthenticated, user, loading } = useAuth();
  const { logSecurityEvent } = useSecurity();
  const { darkMode, maintenanceMode, systemStatus } = useSettings();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [networkStatus, setNetworkStatus] = useState({
    online: navigator.onLine,
    lastChecked: new Date()
  });

  // Track page views and security events
  useEffect(() => {
    if (!loading && location.pathname) {
      // Log page view for analytics
      if (window.gtag) {
        window.gtag('config', 'GA_MEASUREMENT_ID', {
          page_title: document.title,
          page_location: window.location.href,
          user_id: user?.id
        });
      }

      // Log security event for sensitive pages
      const sensitivePages = [
        '/admin', '/doctor/patients', '/patient/records', 
        '/pharmacy/validate', '/emergency'
      ];
      
      if (sensitivePages.some(page => location.pathname.startsWith(page))) {
        logSecurityEvent('PAGE_ACCESS', `Accessed sensitive page: ${location.pathname}`);
      }
    }
  }, [location.pathname, loading, user, logSecurityEvent]);

  // Network status monitoring
  useEffect(() => {
    const handleOnline = () => {
      setNetworkStatus({ online: true, lastChecked: new Date() });
      logSecurityEvent('NETWORK_STATUS', 'Application is online');
    };

    const handleOffline = () => {
      setNetworkStatus({ online: false, lastChecked: new Date() });
      logSecurityEvent('NETWORK_STATUS', 'Application is offline', 'WARNING');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [logSecurityEvent]);

  // System health check
  useEffect(() => {
    const checkSystemHealth = async () => {
      try {
        // In a real app, this would call your health check API
        const healthStatus = await fetch('/api/health').then(res => res.json());
        
        if (healthStatus.status !== 'healthy') {
          logSecurityEvent('SYSTEM_HEALTH', `System health issue: ${healthStatus.status}`, 'WARNING');
        }
      } catch (error) {
        logSecurityEvent('SYSTEM_HEALTH', 'Failed to check system health', 'ERROR');
      }
    };

    // Check health every 5 minutes
    const interval = setInterval(checkSystemHealth, 5 * 60 * 1000);
    checkSystemHealth(); // Initial check

    return () => clearInterval(interval);
  }, [logSecurityEvent]);

  // Show maintenance page if system is in maintenance mode
  if (maintenanceMode && !location.pathname.includes('/maintenance')) {
    return <MaintenancePage />;
  }

  // Show server error page if system status is critical
  if (systemStatus === 'critical') {
    return <ServerError />;
  }

  return (
    <Box sx={{ 
      minHeight: '100vh',
      backgroundColor: theme.palette.background.default,
      transition: 'all 0.3s ease'
    }}>
      {/* Network Status Indicator */}
      <NetworkStatus isOnline={networkStatus.online} />
      
      {/* Emergency Access Overlay */}
      <EmergencyAccess />

      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <PublicRoute>
              <Home />
            </PublicRoute>
          } />
          
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/help" element={<Help />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />

          {/* Public Login - Patient/Public Users */}
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />

          {/* Patient Routes */}
          <Route path="/patient/login" element={
            <PublicRoute>
              <PatientLogin />
            </PublicRoute>
          } />
          
          <Route path="/patient/signup" element={
            <PublicRoute>
              <PatientSignup />
            </PublicRoute>
          } />

          <Route path="/patient/dashboard" element={
            <ProtectedRoute requiredRole="patient">
              <Layout>
                <PatientDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/patient/book-appointment" element={
            <ProtectedRoute requiredRole="patient" requiredPermissions={['book_appointments']}>
              <Layout>
                <BookAppointment />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/patient/profile" element={
            <ProtectedRoute requiredRole="patient">
              <Layout>
                <PatientProfile />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Doctor Routes */}
          <Route path="/doctor/login" element={
            <PublicRoute>
              <DoctorLogin />
            </PublicRoute>
          } />

          <Route path="/doctor/dashboard" element={
            <ProtectedRoute requiredRole="doctor">
              <Layout>
                <DoctorDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/doctor/appointments" element={
            <ProtectedRoute requiredRole="doctor" requiredPermissions={['manage_appointments']}>
              <Layout>
                <ViewAppointments />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/doctor/prescriptions" element={
            <ProtectedRoute requiredRole="doctor" requiredPermissions={['create_prescriptions']}>
              <Layout>
                <UploadPrescription />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/doctor/profile" element={
            <ProtectedRoute requiredRole="doctor">
              <Layout>
                <DoctorProfile />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Pharmacy Routes */}
          <Route path="/pharmacy/login" element={
            <PublicRoute>
              <PharmacyLogin />
            </PublicRoute>
          } />

          <Route path="/pharmacy/dashboard" element={
            <ProtectedRoute requiredRole="pharmacy">
              <Layout>
                <PharmacyDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/pharmacy/validate" element={
            <ProtectedRoute requiredRole="pharmacy" requiredPermissions={['validate_prescriptions']}>
              <Layout>
                <ValidatePrescription />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/pharmacy/stock" element={
            <ProtectedRoute requiredRole="pharmacy" requiredPermissions={['manage_inventory']}>
              <Layout>
                <ManageStock />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin/login" element={
            <PublicRoute>
              <AdminLogin />
            </PublicRoute>
          } />

          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRole="admin">
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/admin/approve-users" element={
            <ProtectedRoute requiredRole="admin" requiredPermissions={['user_management']}>
              <Layout>
                <ApproveUsers />
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/admin/reports" element={
            <ProtectedRoute requiredRole="admin" requiredPermissions={['report_generation']}>
              <Layout>
                <ViewReports />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Emergency Routes */}
          <Route path="/emergency" element={
            <ProtectedRoute requiredPermissions={['emergency_access']}>
              <Layout>
                <EmergencyAccess />
              </Layout>
            </ProtectedRoute>
          } />

          {/* Error Routes */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/server-error" element={<ServerError />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          
          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {/* Global Keyboard Shortcuts */}
      <GlobalShortcuts />
    </Box>
  );
};

// Global keyboard shortcuts component
const GlobalShortcuts = () => {
  const { logout } = useAuth();
  const { toggleTheme } = useSettings();

  useEffect(() => {
    const handleKeyPress = (event) => {
      // Ctrl/Cmd + K for search
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        // Trigger search functionality
        console.log('Search triggered');
      }

      // Ctrl/Cmd + D for dark mode toggle
      if ((event.ctrlKey || event.metaKey) && event.key === 'd') {
        event.preventDefault();
        toggleTheme();
      }

      // Escape for emergency cancel
      if (event.key === 'Escape') {
        // Close modals or cancel actions
        console.log('Escape pressed');
      }

      // Ctrl/Cmd + L for logout
      if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
        event.preventDefault();
        if (window.confirm('Are you sure you want to logout?')) {
          logout();
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [logout, toggleTheme]);

  return null;
};

export default App;