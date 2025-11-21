import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import { authAPI, userAPI } from '../services/api';

// Create Context
const AuthContext = createContext();

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [permissions, setPermissions] = useState(new Set());
  const [sessions, setSessions] = useState([]);
  const [securityLog, setSecurityLog] = useState([]);

  // Initialize auth state from storage
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const storedToken = localStorage.getItem('mediconnect_token');
      const storedUser = localStorage.getItem('mediconnect_user');
      const storedPermissions = localStorage.getItem('mediconnect_permissions');

      if (storedToken && storedUser) {
        // Verify token is still valid
        const decodedToken = jwtDecode(storedToken);
        const isExpired = decodedToken.exp * 1000 < Date.now();

        if (!isExpired) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          
          if (storedPermissions) {
            setPermissions(new Set(JSON.parse(storedPermissions)));
          }

          // Set authorization header for future requests
          authAPI.setAuthToken(storedToken);

          // Fetch fresh user data
          await fetchUserProfile();
        } else {
          // Token expired, logout user
          logout();
        }
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      logout(); // Clear invalid auth data
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      const userData = response.data;
      
      setUser(userData);
      localStorage.setItem('mediconnect_user', JSON.stringify(userData));

      // Update permissions based on user role
      updatePermissions(userData.role);
      
      logSecurityEvent('PROFILE_FETCHED', 'User profile updated successfully');
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      logSecurityEvent('PROFILE_FETCH_ERROR', 'Failed to fetch user profile', 'ERROR');
    }
  };

  const updatePermissions = (role) => {
    const rolePermissions = getPermissionsForRole(role);
    setPermissions(new Set(rolePermissions));
    localStorage.setItem('mediconnect_permissions', JSON.stringify(Array.from(rolePermissions)));
  };

  const getPermissionsForRole = (role) => {
    const permissionsMap = {
      patient: [
        'view_appointments',
        'book_appointments',
        'view_prescriptions',
        'upload_prescriptions',
        'view_medical_records',
        'emergency_access',
        'video_consultation'
      ],
      doctor: [
        'view_appointments',
        'manage_appointments',
        'create_prescriptions',
        'view_patient_records',
        'video_consultation',
        'manage_availability',
        'emergency_access'
      ],
      pharmacy: [
        'validate_prescriptions',
        'manage_inventory',
        'process_orders',
        'view_patient_prescriptions',
        'manage_stock',
        'emergency_dispensing'
      ],
      admin: [
        'user_management',
        'system_monitoring',
        'security_management',
        'report_generation',
        'system_configuration',
        'backup_management',
        'audit_logs_access'
      ]
    };

    return permissionsMap[role] || [];
  };

  const login = async (email, password, role) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.login({ email, password, role });
      const { token: authToken, user: userData, requires2FA } = response.data;

      if (requires2FA) {
        return { requires2FA: true };
      }

      // Store auth data
      localStorage.setItem('mediconnect_token', authToken);
      localStorage.setItem('mediconnect_user', JSON.stringify(userData));

      setToken(authToken);
      setUser(userData);
      updatePermissions(userData.role);

      // Set authorization header
      authAPI.setAuthToken(authToken);

      // Log security event
      logSecurityEvent('LOGIN_SUCCESS', `User ${email} logged in successfully`);

      // Track login analytics
      trackLoginAnalytics(userData);

      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setError(errorMessage);
      
      logSecurityEvent('LOGIN_FAILED', `Failed login attempt for ${email}`, 'ERROR');
      
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loginWith2FA = async (email, password, role, verificationCode) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.loginWith2FA({
        email,
        password,
        role,
        verificationCode
      });

      const { token: authToken, user: userData } = response.data;

      // Store auth data
      localStorage.setItem('mediconnect_token', authToken);
      localStorage.setItem('mediconnect_user', JSON.stringify(userData));

      setToken(authToken);
      setUser(userData);
      updatePermissions(userData.role);

      // Set authorization header
      authAPI.setAuthToken(authToken);

      logSecurityEvent('LOGIN_2FA_SUCCESS', `User ${email} completed 2FA login`);

      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || '2FA verification failed';
      setError(errorMessage);
      
      logSecurityEvent('LOGIN_2FA_FAILED', `2FA failed for ${email}`, 'ERROR');
      
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (reason = 'user_initiated') => {
    try {
      // Call logout API if token exists
      if (token) {
        await authAPI.logout();
      }

      // Clear local storage
      localStorage.removeItem('mediconnect_token');
      localStorage.removeItem('mediconnect_user');
      localStorage.removeItem('mediconnect_permissions');

      // Clear state
      setUser(null);
      setToken(null);
      setPermissions(new Set());

      // Clear authorization header
      authAPI.setAuthToken(null);

      logSecurityEvent('LOGOUT', `User logged out: ${reason}`);

    } catch (error) {
      console.error('Logout error:', error);
      // Force clear even if API call fails
      localStorage.removeItem('mediconnect_token');
      localStorage.removeItem('mediconnect_user');
      localStorage.removeItem('mediconnect_permissions');
      setUser(null);
      setToken(null);
      setPermissions(new Set());
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.register(userData);
      
      logSecurityEvent('REGISTRATION', `New user registered: ${userData.email}`);

      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      setError(errorMessage);
      
      logSecurityEvent('REGISTRATION_FAILED', `Registration failed for ${userData.email}`, 'ERROR');
      
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshToken = async () => {
    try {
      const response = await authAPI.refreshToken();
      const { token: newToken } = response.data;

      localStorage.setItem('mediconnect_token', newToken);
      setToken(newToken);
      authAPI.setAuthToken(newToken);

      logSecurityEvent('TOKEN_REFRESHED', 'Authentication token refreshed');

      return newToken;
    } catch (error) {
      console.error('Token refresh failed:', error);
      logSecurityEvent('TOKEN_REFRESH_FAILED', 'Failed to refresh token', 'ERROR');
      logout('token_refresh_failed');
      throw error;
    }
  };

  const hasPermission = (permission) => {
    return permissions.has(permission);
  };

  const hasAnyPermission = (requiredPermissions) => {
    return requiredPermissions.some(permission => permissions.has(permission));
  };

  const hasAllPermissions = (requiredPermissions) => {
    return requiredPermissions.every(permission => permissions.has(permission));
  };

  const updateUserProfile = async (profileData) => {
    try {
      const response = await userAPI.updateProfile(profileData);
      const updatedUser = { ...user, ...response.data };
      
      setUser(updatedUser);
      localStorage.setItem('mediconnect_user', JSON.stringify(updatedUser));

      logSecurityEvent('PROFILE_UPDATED', 'User profile updated');

      return updatedUser;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Profile update failed';
      setError(errorMessage);
      throw error;
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      await authAPI.changePassword({ currentPassword, newPassword });
      
      logSecurityEvent('PASSWORD_CHANGED', 'User changed password');
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Password change failed';
      setError(errorMessage);
      
      logSecurityEvent('PASSWORD_CHANGE_FAILED', 'Failed password change attempt', 'ERROR');
      
      throw error;
    }
  };

  const requestPasswordReset = async (email) => {
    try {
      await authAPI.requestPasswordReset({ email });
      
      logSecurityEvent('PASSWORD_RESET_REQUESTED', `Password reset requested for ${email}`);
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Password reset request failed';
      setError(errorMessage);
      throw error;
    }
  };

  const resetPassword = async (token, newPassword) => {
    try {
      await authAPI.resetPassword({ token, newPassword });
      
      logSecurityEvent('PASSWORD_RESET', 'Password reset successfully');
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Password reset failed';
      setError(errorMessage);
      throw error;
    }
  };

  const getActiveSessions = async () => {
    try {
      const response = await authAPI.getActiveSessions();
      setSessions(response.data);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
      return [];
    }
  };

  const terminateSession = async (sessionId) => {
    try {
      await authAPI.terminateSession(sessionId);
      setSessions(prev => prev.filter(session => session.id !== sessionId));
      
      logSecurityEvent('SESSION_TERMINATED', `Terminated session: ${sessionId}`);
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to terminate session';
      setError(errorMessage);
      throw error;
    }
  };

  const terminateAllOtherSessions = async () => {
    try {
      await authAPI.terminateAllOtherSessions();
      await getActiveSessions(); // Refresh sessions list
      
      logSecurityEvent('ALL_SESSIONS_TERMINATED', 'Terminated all other sessions');
      
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to terminate sessions';
      setError(errorMessage);
      throw error;
    }
  };

  const logSecurityEvent = (eventType, description, severity = 'INFO') => {
    const event = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      eventType,
      description,
      severity,
      userId: user?.id,
      userEmail: user?.email,
      ipAddress: 'client-ip' // In real app, get from request
    };

    setSecurityLog(prev => [event, ...prev.slice(0, 99)]); // Keep last 100 events

    // In production, also send to backend
    if (user) {
      authAPI.logSecurityEvent(event).catch(console.error);
    }
  };

  const generateId = () => {
    return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
  };

  const trackLoginAnalytics = (userData) => {
    // Track login for analytics
    if (window.gtag) {
      window.gtag('event', 'login', {
        user_id: userData.id,
        user_role: userData.role,
        login_method: 'email'
      });
    }
  };

  const clearError = () => {
    setError(null);
  };

  // Auto-logout on token expiration
  useEffect(() => {
    if (!token) return;

    const decodedToken = jwtDecode(token);
    const expiresIn = decodedToken.exp * 1000 - Date.now();
    
    if (expiresIn <= 0) {
      logout('token_expired');
      return;
    }

    const timeout = setTimeout(() => {
      logout('token_expired');
    }, expiresIn);

    return () => clearTimeout(timeout);
  }, [token]);

  // Periodic token refresh
  useEffect(() => {
    if (!token) return;

    const interval = setInterval(async () => {
      try {
        const decodedToken = jwtDecode(token);
        const timeUntilExpiry = decodedToken.exp * 1000 - Date.now();
        
        // Refresh token if it expires in less than 5 minutes
        if (timeUntilExpiry < 5 * 60 * 1000) {
          await refreshToken();
        }
      } catch (error) {
        console.error('Token refresh check failed:', error);
      }
    }, 60 * 1000); // Check every minute

    return () => clearInterval(interval);
  }, [token]);

  const value = {
    // State
    user,
    token,
    loading,
    error,
    permissions: Array.from(permissions),
    sessions,
    securityLog,

    // Authentication methods
    login,
    loginWith2FA,
    logout,
    register,
    refreshToken,

    // Permission methods
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,

    // User management
    updateUserProfile,
    changePassword,
    requestPasswordReset,
    resetPassword,

    // Session management
    getActiveSessions,
    terminateSession,
    terminateAllOtherSessions,

    // Security
    logSecurityEvent,
    clearError,

    // Utility
    isAuthenticated: !!user && !!token,
    isAdmin: user?.role === 'admin',
    isDoctor: user?.role === 'doctor',
    isPatient: user?.role === 'patient',
    isPharmacy: user?.role === 'pharmacy'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Higher Order Component for protecting routes
export const withAuth = (Component) => {
  return function ProtectedComponent(props) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
      return (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh' 
        }}>
          <div>Loading...</div>
        </div>
      );
    }

    if (!isAuthenticated) {
      // Redirect to login or show access denied
      window.location.href = '/login';
      return null;
    }

    return <Component {...props} />;
  };
};

// Higher Order Component for role-based protection
export const withRole = (requiredRole) => (Component) => {
  return function RoleProtectedComponent(props) {
    const { user, isAuthenticated, loading } = useAuth();

    if (loading) {
      return (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh' 
        }}>
          <div>Loading...</div>
        </div>
      );
    }

    if (!isAuthenticated || user?.role !== requiredRole) {
      // Redirect to unauthorized page
      window.location.href = '/unauthorized';
      return null;
    }

    return <Component {...props} />;
  };
};

// Higher Order Component for permission-based protection
export const withPermission = (requiredPermission) => (Component) => {
  return function PermissionProtectedComponent(props) {
    const { hasPermission, isAuthenticated, loading } = useAuth();

    if (loading) {
      return (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh' 
        }}>
          <div>Loading...</div>
        </div>
      );
    }

    if (!isAuthenticated || !hasPermission(requiredPermission)) {
      // Redirect to unauthorized page
      window.location.href = '/unauthorized';
      return null;
    }

    return <Component {...props} />;
  };
};

export default AuthContext;