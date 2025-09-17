import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { useAppState } from '../../hooks/useAppState';
import { CommonStyles } from '../../styles/CommonStyles';
import { AdminStyles } from '../../styles/screens/AdminStyles';
import { useNavigation } from '@react-navigation/native';

const UserLocationMap = () => {
  const navigation = useNavigation();
  
  const handleViewMap = () => {
    navigation.navigate('Map');
  };

  return (
    <View style={AdminStyles.mapSection}>
      <View style={AdminStyles.mapHeader}>
        <Text style={AdminStyles.sectionTitle}>User Locations</Text>
        <TouchableOpacity onPress={handleViewMap}>
          <Text style={AdminStyles.viewMapText}>View Full Map</Text>
        </TouchableOpacity>
      </View>
      
      <View style={AdminStyles.mapPlaceholder}>
        <Text style={AdminStyles.mapIcon}>🗺️</Text>
        <Text style={AdminStyles.mapTitle}>Live User Locations</Text>
        <Text style={AdminStyles.mapDescription}>
          Active users: 189 | In emergency zones: 23
        </Text>
        
        <View style={AdminStyles.mapLegend}>
          <View style={AdminStyles.legendItem}>
            <View style={[AdminStyles.legendColor, { backgroundColor: '#2ecc71' }]} />
            <Text style={AdminStyles.legendText}>Safe</Text>
          </View>
          <View style={AdminStyles.legendItem}>
            <View style={[AdminStyles.legendColor, { backgroundColor: '#f39c12' }]} />
            <Text style={AdminStyles.legendText}>Warning</Text>
          </View>
          <View style={AdminStyles.legendItem}>
            <View style={[AdminStyles.legendColor, { backgroundColor: '#e74c3c' }]} />
            <Text style={AdminStyles.legendText}>Danger</Text>
          </View>
        </View>
        
        <View style={AdminStyles.userClusters}>
          <View style={AdminStyles.cluster}>
            <Text style={AdminStyles.clusterCount}>42</Text>
            <Text style={AdminStyles.clusterLabel}>Main Campus</Text>
          </View>
          <View style={AdminStyles.cluster}>
            <Text style={AdminStyles.clusterCount}>18</Text>
            <Text style={AdminStyles.clusterLabel}>North Dorms</Text>
          </View>
          <View style={AdminStyles.cluster}>
            <Text style={AdminStyles.clusterCount}>7</Text>
            <Text style={AdminStyles.clusterLabel}>Science Building</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const AdminDashboardScreen = () => {
  const { user, isDisasterMode, toggleDisasterMode, emergencyAlerts, addEmergencyAlert } = useAppState();
  const [isLoading, setIsLoading] = useState(false);
  const [globalAlertMessage, setGlobalAlertMessage] = useState('');
  const [alertPriority, setAlertPriority] = useState('medium');

  const handleDisasterModeToggle = async () => {
    const result = await toggleDisasterMode();
    if (result.success) {
      Alert.alert(
        result.mode ? 'Disaster Mode Activated' : 'Disaster Mode Deactivated',
        result.mode 
          ? 'Emergency protocols are now in effect for all users.' 
          : 'Emergency protocols have been lifted.'
      );
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleSendGlobalAlert = async () => {
    if (!globalAlertMessage.trim()) {
      Alert.alert('Error', 'Please enter an alert message');
      return;
    }

    setIsLoading(true);
    
    try {
      const result = await addEmergencyAlert(
        `GLOBAL ALERT: ${alertPriority.toUpperCase()}`,
        globalAlertMessage,
        alertPriority
      );
      
      if (result.success) {
        Alert.alert('Success', 'Global alert sent to all users');
        setGlobalAlertMessage('');
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to send global alert');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestNotification = () => {
    addEmergencyAlert(
      'TEST NOTIFICATION',
      'This is a test notification sent from the admin dashboard.',
      'low'
    );
    Alert.alert('Test Sent', 'Test notification has been sent.');
  };

  const handleViewUserReports = () => {
    Alert.alert('User Reports', 'This would show user activity and progress reports.');
  };

  const handleEmergencyProtocols = () => {
    Alert.alert('Emergency Protocols', 'This would allow editing emergency protocols.');
  };

  const handleEvacuationRoutes = () => {
    Alert.alert('Evacuation Routes', 'This would show and edit evacuation routes.');
  };

  const statistics = {
    totalUsers: 247,
    activeToday: 189,
    completedTraining: 156,
    emergencyModeActivations: 3,
    usersInSafeZones: 166,
    usersInWarningZones: 18,
    usersInDangerZones: 5,
  };

  return (
    <ScrollView style={AdminStyles.container}>
      <View style={AdminStyles.header}>
        <Text style={AdminStyles.title}>Admin Dashboard</Text>
        <Text style={AdminStyles.subtitle}>
          Manage emergency protocols and monitor user activity
        </Text>
      </View>

      {/* Statistics Overview */}
      <View style={AdminStyles.section}>
        <Text style={AdminStyles.sectionTitle}>System Overview</Text>
        
        <View style={AdminStyles.statsGrid}>
          <View style={AdminStyles.statCard}>
            <Text style={AdminStyles.statNumber}>{statistics.totalUsers}</Text>
            <Text style={AdminStyles.statLabel}>Total Users</Text>
          </View>
          
          <View style={AdminStyles.statCard}>
            <Text style={AdminStyles.statNumber}>{statistics.activeToday}</Text>
            <Text style={AdminStyles.statLabel}>Active Today</Text>
          </View>
          
          <View style={AdminStyles.statCard}>
            <Text style={AdminStyles.statNumber}>{statistics.completedTraining}</Text>
            <Text style={AdminStyles.statLabel}>Completed Training</Text>
          </View>
          
          <View style={AdminStyles.statCard}>
            <Text style={AdminStyles.statNumber}>{statistics.emergencyModeActivations}</Text>
            <Text style={AdminStyles.statLabel}>Emergency Activations</Text>
          </View>
          
          <View style={AdminStyles.statCard}>
            <Text style={[AdminStyles.statNumber, { color: '#2ecc71' }]}>
              {statistics.usersInSafeZones}
            </Text>
            <Text style={AdminStyles.statLabel}>In Safe Zones</Text>
          </View>
          
          <View style={AdminStyles.statCard}>
            <Text style={[AdminStyles.statNumber, { color: '#f39c12' }]}>
              {statistics.usersInWarningZones}
            </Text>
            <Text style={AdminStyles.statLabel}>In Warning Zones</Text>
          </View>
          
          <View style={AdminStyles.statCard}>
            <Text style={[AdminStyles.statNumber, { color: '#e74c3c' }]}>
              {statistics.usersInDangerZones}
            </Text>
            <Text style={AdminStyles.statLabel}>In Danger Zones</Text>
          </View>
        </View>
      </View>

      <UserLocationMap />

      {/* Disaster Mode Control */}
      <View style={AdminStyles.section}>
        <Text style={AdminStyles.sectionTitle}>Emergency Management</Text>
        
        <View style={AdminStyles.controlRow}>
          <View style={AdminStyles.controlInfo}>
            <Text style={AdminStyles.controlLabel}>Disaster Mode</Text>
            <Text style={AdminStyles.controlDescription}>
              {isDisasterMode 
                ? 'Active - All users see emergency interface' 
                : 'Inactive - Normal app operation'
              }
            </Text>
          </View>
          <Switch
            value={isDisasterMode}
            onValueChange={handleDisasterModeToggle}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isDisasterMode ? '#e74c3c' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Global Alert System */}
      <View style={AdminStyles.section}>
        <Text style={AdminStyles.sectionTitle}>Send Global Alert</Text>
        
        <View style={AdminStyles.alertForm}>
          <Text style={AdminStyles.inputLabel}>Alert Message</Text>
          <TextInput
            style={AdminStyles.messageInput}
            value={globalAlertMessage}
            onChangeText={setGlobalAlertMessage}
            placeholder="Enter emergency alert message..."
            multiline
            numberOfLines={4}
          />
          
          <Text style={AdminStyles.inputLabel}>Priority Level</Text>
          <View style={AdminStyles.priorityButtons}>
            <TouchableOpacity
              style={[
                AdminStyles.priorityButton,
                alertPriority === 'low' && AdminStyles.priorityButtonLowActive
              ]}
              onPress={() => setAlertPriority('low')}
            >
              <Text style={[
                AdminStyles.priorityButtonText,
                alertPriority === 'low' && AdminStyles.priorityButtonTextActive
              ]}>
                Low
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                AdminStyles.priorityButton,
                alertPriority === 'medium' && AdminStyles.priorityButtonMediumActive
              ]}
              onPress={() => setAlertPriority('medium')}
            >
              <Text style={[
                AdminStyles.priorityButtonText,
                alertPriority === 'medium' && AdminStyles.priorityButtonTextActive
              ]}>
                Medium
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                AdminStyles.priorityButton,
                alertPriority === 'high' && AdminStyles.priorityButtonHighActive
              ]}
              onPress={() => setAlertPriority('high')}
            >
              <Text style={[
                AdminStyles.priorityButtonText,
                alertPriority === 'high' && AdminStyles.priorityButtonTextActive
              ]}>
                High
              </Text>
            </TouchableOpacity>
          </View>
          
          {isLoading ? (
            <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 20 }} />
          ) : (
            <TouchableOpacity 
              style={AdminStyles.sendButton}
              onPress={handleSendGlobalAlert}
            >
              <Text style={AdminStyles.sendButtonText}>Send Global Alert</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Admin Tools */}
      <View style={AdminStyles.section}>
        <Text style={AdminStyles.sectionTitle}>Administrative Tools</Text>
        
        <TouchableOpacity 
          style={AdminStyles.toolButton}
          onPress={handleTestNotification}
        >
          <Text style={AdminStyles.toolButtonText}>Send Test Notification</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={AdminStyles.toolButton}
          onPress={handleViewUserReports}
        >
          <Text style={AdminStyles.toolButtonText}>View User Reports</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={AdminStyles.toolButton}
          onPress={handleEmergencyProtocols}
        >
          <Text style={AdminStyles.toolButtonText}>Manage Emergency Protocols</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={AdminStyles.toolButton}
          onPress={handleEvacuationRoutes}
        >
          <Text style={AdminStyles.toolButtonText}>Manage Evacuation Routes</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Alerts */}
      <View style={AdminStyles.section}>
        <Text style={AdminStyles.sectionTitle}>Recent Emergency Alerts</Text>
        
        {emergencyAlerts.slice(0, 5).map((alert) => (
          <View key={alert.id} style={AdminStyles.alertItem}>
            <Text style={AdminStyles.alertTitle}>{alert.title}</Text>
            <Text style={AdminStyles.alertMessage}>{alert.message}</Text>
            <Text style={AdminStyles.alertTime}>
              {new Date(alert.timestamp).toLocaleString()}
            </Text>
          </View>
        ))}
        
        {emergencyAlerts.length === 0 && (
          <Text style={AdminStyles.noAlertsText}>No emergency alerts sent yet</Text>
        )}
      </View>
    </ScrollView>
  );
};

export default AdminDashboardScreen;