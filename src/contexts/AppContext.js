import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [isDisasterMode, setIsDisasterMode] = useState(false);
  const [emergencyAlerts, setEmergencyAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load app state from storage on mount
  useEffect(() => {
    loadAppState();
  }, []);

  const loadAppState = async () => {
    try {
      const savedDisasterMode = await AsyncStorage.getItem('disasterMode');
      const savedAlerts = await AsyncStorage.getItem('emergencyAlerts');

      if (savedDisasterMode !== null) {
        setIsDisasterMode(JSON.parse(savedDisasterMode));
      }

      if (savedAlerts !== null) {
        setEmergencyAlerts(JSON.parse(savedAlerts));
      }
    } catch (error) {
      console.error('Error loading app state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDisasterMode = async () => {
    try {
      const newMode = !isDisasterMode;
      setIsDisasterMode(newMode);
      await AsyncStorage.setItem('disasterMode', JSON.stringify(newMode));
      
      // Add an alert when disaster mode is toggled
      if (newMode) {
        addEmergencyAlert('DISASTER MODE ACTIVATED', 'Emergency protocols are now in effect.');
      } else {
        addEmergencyAlert('DISASTER MODE DEACTIVATED', 'Emergency protocols have been lifted.');
      }
      
      return { success: true, mode: newMode };
    } catch (error) {
      console.error('Error toggling disaster mode:', error);
      return { success: false, error: 'Failed to toggle disaster mode' };
    }
  };

  // ✅ Updated addEmergencyAlert function
  const addEmergencyAlert = async (title, message, priority = 'medium') => {
    try {
      const newAlert = {
        id: Date.now().toString(),
        title,
        message,
        priority,
        timestamp: new Date().toISOString(),
        read: false,
      };
      
      const updatedAlerts = [newAlert, ...emergencyAlerts].slice(0, 20);
      setEmergencyAlerts(updatedAlerts);
      await AsyncStorage.setItem('emergencyAlerts', JSON.stringify(updatedAlerts));
      
      // If it's a high priority alert, activate disaster mode
      if (priority === 'high' && !isDisasterMode) {
        await toggleDisasterMode();
      }
      
      return { success: true, alert: newAlert };
    } catch (error) {
      console.error('Error adding emergency alert:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to add emergency alert' 
      };
    }
  };

  const markAlertAsRead = async (alertId) => {
    try {
      const updatedAlerts = emergencyAlerts.map(alert => 
        alert.id === alertId ? { ...alert, read: true } : alert
      );
      
      setEmergencyAlerts(updatedAlerts);
      await AsyncStorage.setItem('emergencyAlerts', JSON.stringify(updatedAlerts));
      
      return { success: true };
    } catch (error) {
      console.error('Error marking alert as read:', error);
      return { success: false, error: 'Failed to mark alert as read' };
    }
  };

  const clearAllAlerts = async () => {
    try {
      setEmergencyAlerts([]);
      await AsyncStorage.removeItem('emergencyAlerts');
      
      return { success: true };
    } catch (error) {
      console.error('Error clearing alerts:', error);
      return { success: false, error: 'Failed to clear alerts' };
    }
  };

  const getUnreadAlertCount = () => {
    return emergencyAlerts.filter(alert => !alert.read).length;
  };

  // ✅ Added sendSOS function
  const sendSOS = async () => {
    try {
      const newAlert = {
        id: Date.now().toString(),
        title: 'SOS ACTIVATED',
        message: 'User has activated the emergency SOS signal. Help is needed.',
        timestamp: new Date().toISOString(),
        read: false,
      };

      const updatedAlerts = [newAlert, ...emergencyAlerts].slice(0, 20);
      setEmergencyAlerts(updatedAlerts);
      await AsyncStorage.setItem('emergencyAlerts', JSON.stringify(updatedAlerts));

      return { success: true, alert: newAlert };
    } catch (error) {
      console.error('Error sending SOS:', error);
      return { success: false, error: 'Failed to send SOS' };
    }
  };

  const value = {
    isDisasterMode,
    emergencyAlerts,
    isLoading,
    toggleDisasterMode,
    addEmergencyAlert, // ✅ updated one
    markAlertAsRead,
    clearAllAlerts,
    getUnreadAlertCount,
    sendSOS, // ✅ Added here
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
