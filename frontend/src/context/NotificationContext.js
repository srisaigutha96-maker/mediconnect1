import React, { createContext, useContext, useState, useCallback } from 'react';
import { useSnackbar } from 'notistack';

// Create Context
const NotificationContext = createContext();

// Custom hook to use notification context
export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

// Notification Provider Component
export const NotificationProvider = ({ children }) => {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((message, options = {}) => {
    const defaultOptions = {
      variant: 'info',
      autoHideDuration: 6000,
      anchorOrigin: {
        vertical: 'bottom',
        horizontal: 'right',
      },
      ...options,
    };

    const notificationId = enqueueSnackbar(message, defaultOptions);
    
    // Add to our local state for tracking
    const notification = {
      id: notificationId,
      message,
      ...defaultOptions,
      timestamp: new Date(),
    };
    
    setNotifications(prev => [...prev, notification]);
    
    return notificationId;
  }, [enqueueSnackbar]);

  const showSuccess = useCallback((message, options = {}) => {
    return showNotification(message, { variant: 'success', ...options });
  }, [showNotification]);

  const showError = useCallback((message, options = {}) => {
    return showNotification(message, { variant: 'error', ...options });
  }, [showNotification]);

  const showWarning = useCallback((message, options = {}) => {
    return showNotification(message, { variant: 'warning', ...options });
  }, [showNotification]);

  const showInfo = useCallback((message, options = {}) => {
    return showNotification(message, { variant: 'info', ...options });
  }, [showNotification]);

  const closeNotification = useCallback((key) => {
    closeSnackbar(key);
    setNotifications(prev => prev.filter(notification => notification.id !== key));
  }, [closeSnackbar]);

  const closeAllNotifications = useCallback(() => {
    closeSnackbar();
    setNotifications([]);
  }, [closeSnackbar]);

  const value = {
    // State
    notifications,
    
    // Methods
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    closeNotification,
    closeAllNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationContext;