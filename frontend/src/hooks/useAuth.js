import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

// Main authentication hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

// Hook for checking specific permissions
export const usePermissions = () => {
  const { hasPermission, hasAnyPermission, hasAllPermissions, permissions } = useAuth();
  
  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    permissions
  };
};

// Hook for user profile management
export const useUserProfile = () => {
  const { user, updateUserProfile, loading, error } = useAuth();
  
  const updateProfile = async (profileData) => {
    return await updateUserProfile(profileData);
  };
  
  const isProfileComplete = () => {
    if (!user) return false;
    
    const requiredFields = {
      patient: ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth'],
      doctor: ['firstName', 'lastName', 'email', 'phone', 'specialization', 'qualifications'],
      pharmacy: ['pharmacyName', 'email', 'phone', 'licenseNumber', 'address'],
      admin: ['firstName', 'lastName', 'email']
    };
    
    const fields = requiredFields[user.role] || [];
    return fields.every(field => user[field]);
  };
  
  const getProfileCompletion = () => {
    if (!user) return 0;
    
    const requiredFields = {
      patient: ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender', 'bloodGroup'],
      doctor: ['firstName', 'lastName', 'email', 'phone', 'specialization', 'qualifications', 'experience', 'bio'],
      pharmacy: ['pharmacyName', 'email', 'phone', 'licenseNumber', 'address', 'workingHours'],
      admin: ['firstName', 'lastName', 'email', 'phone']
    };
    
    const fields = requiredFields[user.role] || [];
    const completedFields = fields.filter(field => user[field]).length;
    
    return Math.round((completedFields / fields.length) * 100);
  };
  
  return {
    user,
    updateProfile,
    loading,
    error,
    isProfileComplete,
    getProfileCompletion
  };
};

// Hook for authentication status and role checking
export const useAuthStatus = () => {
  const { isAuthenticated, user, loading } = useAuth();
  
  const isPatient = user?.role === 'patient';
  const isDoctor = user?.role === 'doctor';
  const isPharmacy = user?.role === 'pharmacy';
  const isAdmin = user?.role === 'admin';
  
  const getWelcomeMessage = () => {
    if (!user) return '';
    
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour < 12) greeting = 'Good Morning';
    else if (hour < 18) greeting = 'Good Afternoon';
    else greeting = 'Good Evening';
    
    return `${greeting}, ${user.firstName || user.name || 'User'}!`;
  };
  
  const getUserDisplayName = () => {
    if (!user) return 'Guest';
    
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    }
    
    return user.name || user.email || 'User';
  };
  
  const getRoleDisplayName = () => {
    const roleNames = {
      patient: 'Patient',
      doctor: 'Doctor',
      pharmacy: 'Pharmacist',
      admin: 'Administrator'
    };
    
    return roleNames[user?.role] || 'User';
  };
  
  return {
    isAuthenticated,
    isPatient,
    isDoctor,
    isPharmacy,
    isAdmin,
    userRole: user?.role,
    loading,
    getWelcomeMessage,
    getUserDisplayName,
    getRoleDisplayName
  };
};

// Hook for session management
export const useSession = () => {
  const { 
    sessions, 
    getActiveSessions, 
    terminateSession, 
    terminateAllOtherSessions,
    token 
  } = useAuth();
  
  const getSessionCount = () => sessions.length;
  
  const getCurrentSession = () => {
    return sessions.find(session => session.isCurrent) || null;
  };
  
  const getOtherSessions = () => {
    return sessions.filter(session => !session.isCurrent);
  };
  
  const isSessionExpiringSoon = () => {
    if (!token) return false;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp * 1000; // Convert to milliseconds
      const now = Date.now();
      const timeUntilExpiry = exp - now;
      
      // Warn if token expires in less than 5 minutes
      return timeUntilExpiry < 5 * 60 * 1000;
    } catch {
      return false;
    }
  };
  
  const getTimeUntilExpiry = () => {
    if (!token) return 0;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp * 1000;
      const now = Date.now();
      
      return Math.max(0, exp - now);
    } catch {
      return 0;
    }
  };
  
  return {
    sessions,
    getActiveSessions,
    terminateSession,
    terminateAllOtherSessions,
    getSessionCount,
    getCurrentSession,
    getOtherSessions,
    isSessionExpiringSoon,
    getTimeUntilExpiry
  };
};

// Hook for security and monitoring
export const useSecurity = () => {
  const { securityLog, logSecurityEvent, clearError } = useAuth();
  
  const getRecentSecurityEvents = (limit = 10) => {
    return securityLog.slice(0, limit);
  };
  
  const getSecurityEventsByType = (eventType) => {
    return securityLog.filter(event => event.eventType === eventType);
  };
  
  const getSecurityEventsBySeverity = (severity) => {
    return securityLog.filter(event => event.severity === severity);
  };
  
  const hasCriticalSecurityEvents = () => {
    return securityLog.some(event => event.severity === 'CRITICAL');
  };
  
  const logUserAction = (action, details = {}) => {
    logSecurityEvent('USER_ACTION', `${action}: ${JSON.stringify(details)}`, 'INFO');
  };
  
  const logDataAccess = (resourceType, resourceId, action) => {
    logSecurityEvent('DATA_ACCESS', `Accessed ${resourceType} ${resourceId} - ${action}`, 'INFO');
  };
  
  const logErrorEvent = (error, context = '') => {
    logSecurityEvent('ERROR', `${context}: ${error.message}`, 'ERROR');
  };
  
  return {
    securityLog,
    logSecurityEvent,
    logUserAction,
    logDataAccess,
    logErrorEvent,
    clearError,
    getRecentSecurityEvents,
    getSecurityEventsByType,
    getSecurityEventsBySeverity,
    hasCriticalSecurityEvents
  };
};

// Hook for authentication operations
export const useAuthOperations = () => {
  const { 
    login, 
    loginWith2FA, 
    logout, 
    register, 
    changePassword, 
    requestPasswordReset, 
    resetPassword,
    refreshToken 
  } = useAuth();
  
  const loginWithRetry = async (credentials, maxRetries = 3) => {
    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const result = await login(credentials.email, credentials.password, credentials.role);
        return result;
      } catch (error) {
        lastError = error;
        
        if (attempt === maxRetries) {
          throw lastError;
        }
        
        // Wait before retry (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
      }
    }
    
    throw lastError;
  };
  
  const logoutWithConfirmation = async (message = 'Are you sure you want to logout?') => {
    if (window.confirm(message)) {
      await logout('user_confirmed');
      return true;
    }
    return false;
  };
  
  const logoutWithRedirect = async (redirectPath = '/login', message = 'Session ended') => {
    await logout('auto_redirect');
    // In a real app, you might use react-router for navigation
    window.location.href = redirectPath;
  };
  
  const validatePasswordStrength = (password) => {
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    
    const score = Object.values(checks).filter(Boolean).length;
    const strength = score >= 4 ? 'strong' : score >= 3 ? 'medium' : 'weak';
    
    return {
      checks,
      score,
      strength,
      isValid: score >= 3 // At least 3 out of 5 checks
    };
  };
  
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  
  return {
    login,
    loginWith2FA,
    loginWithRetry,
    logout,
    logoutWithConfirmation,
    logoutWithRedirect,
    register,
    changePassword,
    requestPasswordReset,
    resetPassword,
    refreshToken,
    validatePasswordStrength,
    validateEmail
  };
};

// Hook for role-specific functionality
export const useRoleFeatures = () => {
  const { user, isPatient, isDoctor, isPharmacy, isAdmin } = useAuth();
  
  const getRoleFeatures = () => {
    const features = {
      patient: {
        dashboard: '/patient/dashboard',
        primaryAction: 'Book Appointment',
        quickActions: [
          { label: 'Find Doctors', path: '/doctors', icon: '👨‍⚕️' },
          { label: 'My Prescriptions', path: '/patient/prescriptions', icon: '💊' },
          { label: 'Health Records', path: '/patient/records', icon: '📋' }
        ],
        analytics: ['Appointments', 'Prescriptions', 'Health Metrics']
      },
      doctor: {
        dashboard: '/doctor/dashboard',
        primaryAction: 'View Appointments',
        quickActions: [
          { label: 'Today Schedule', path: '/doctor/appointments/today', icon: '📅' },
          { label: 'Patients', path: '/doctor/patients', icon: '👥' },
          { label: 'E-Prescribe', path: '/doctor/prescriptions/create', icon: '🖊️' }
        ],
        analytics: ['Appointments', 'Patients', 'Revenue']
      },
      pharmacy: {
        dashboard: '/pharmacy/dashboard',
        primaryAction: 'Validate Prescriptions',
        quickActions: [
          { label: 'Pending Rx', path: '/pharmacy/validate/pending', icon: '✅' },
          { label: 'Inventory', path: '/pharmacy/inventory', icon: '📦' },
          { label: 'Orders', path: '/pharmacy/orders', icon: '🛒' }
        ],
        analytics: ['Prescriptions', 'Inventory', 'Sales']
      },
      admin: {
        dashboard: '/admin/dashboard',
        primaryAction: 'System Monitoring',
        quickActions: [
          { label: 'User Management', path: '/admin/users', icon: '👥' },
          { label: 'System Health', path: '/admin/monitoring', icon: '📊' },
          { label: 'Security', path: '/admin/security', icon: '🛡️' }
        ],
        analytics: ['Users', 'System Health', 'Security']
      }
    };
    
    return features[user?.role] || features.patient;
  };
  
  const canAccessFeature = (feature) => {
    const rolePermissions = {
      patient: ['book_appointments', 'view_records', 'video_consultation'],
      doctor: ['manage_appointments', 'create_prescriptions', 'video_consultation'],
      pharmacy: ['validate_prescriptions', 'manage_inventory', 'process_orders'],
      admin: ['user_management', 'system_monitoring', 'security_management']
    };
    
    return rolePermissions[user?.role]?.includes(feature) || false;
  };
  
  const getDefaultRoute = () => {
    const routes = {
      patient: '/patient/dashboard',
      doctor: '/doctor/dashboard',
      pharmacy: '/pharmacy/dashboard',
      admin: '/admin/dashboard'
    };
    
    return routes[user?.role] || '/';
  };
  
  return {
    getRoleFeatures,
    canAccessFeature,
    getDefaultRoute,
    isPatient,
    isDoctor,
    isPharmacy,
    isAdmin
  };
};

// Hook for authentication state monitoring
export const useAuthMonitor = () => {
  const { isAuthenticated, user, token, loading } = useAuth();
  
  const getAuthState = () => {
    return {
      isAuthenticated,
      userRole: user?.role,
      userId: user?.id,
      hasToken: !!token,
      isLoading: loading,
      timestamp: new Date().toISOString()
    };
  };
  
  const isTokenValid = () => {
    if (!token) return false;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp * 1000;
      return Date.now() < exp;
    } catch {
      return false;
    }
  };
  
  const getTokenExpiry = () => {
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return new Date(payload.exp * 1000);
    } catch {
      return null;
    }
  };
  
  return {
    getAuthState,
    isTokenValid,
    getTokenExpiry
  };
};

// Export all hooks for convenient import
export default {
  useAuth,
  usePermissions,
  useUserProfile,
  useAuthStatus,
  useSession,
  useSecurity,
  useAuthOperations,
  useRoleFeatures,
  useAuthMonitor
};