import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Context
const SettingsContext = createContext();

// Custom hook to use settings context
export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

// Settings Provider Component
export const SettingsProvider = ({ children, onThemeToggle }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [systemStatus, setSystemStatus] = useState('normal'); // normal, warning, critical

  // Load settings from localStorage on initial render
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('mediconnect_darkMode');
    const savedLanguage = localStorage.getItem('mediconnect_language');
    const savedNotifications = localStorage.getItem('mediconnect_notifications');
    
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
      if (onThemeToggle) {
        onThemeToggle(JSON.parse(savedDarkMode));
      }
    }
    
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
    
    if (savedNotifications !== null) {
      setNotifications(JSON.parse(savedNotifications));
    }
  }, [onThemeToggle]);

  // Save settings to localStorage when they change
  useEffect(() => {
    localStorage.setItem('mediconnect_darkMode', JSON.stringify(darkMode));
    localStorage.setItem('mediconnect_language', language);
    localStorage.setItem('mediconnect_notifications', JSON.stringify(notifications));
  }, [darkMode, language, notifications]);

  const toggleTheme = () => {
    setDarkMode(prev => {
      const newMode = !prev;
      if (onThemeToggle) {
        onThemeToggle(newMode);
      }
      return newMode;
    });
  };

  const updateLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const toggleNotifications = () => {
    setNotifications(prev => !prev);
  };

  const enableMaintenanceMode = () => {
    setMaintenanceMode(true);
    setSystemStatus('warning');
  };

  const disableMaintenanceMode = () => {
    setMaintenanceMode(false);
    setSystemStatus('normal');
  };

  const setSystemStatusCritical = () => {
    setSystemStatus('critical');
  };

  const value = {
    // State
    darkMode,
    language,
    notifications,
    maintenanceMode,
    systemStatus,
    
    // Methods
    toggleTheme,
    updateLanguage,
    toggleNotifications,
    enableMaintenanceMode,
    disableMaintenanceMode,
    setSystemStatusCritical,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export default SettingsContext;