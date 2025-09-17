import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAppState } from '../../hooks/useAppState';
import { CommonStyles } from '../../styles/CommonStyles';
import { MainStyles } from '../../styles/screens/MainStyles';

const HomeScreen = () => {
  const { user, isDisasterMode, toggleDisasterMode, isAdmin, emergencyAlerts, getUnreadAlertCount } = useAppState();
  const unreadAlertCount = getUnreadAlertCount();

  const handleDisasterModeToggle = async () => {
    if (!isAdmin) {
      Alert.alert('Access Denied', 'Only administrators can toggle disaster mode.');
      return;
    }

    const result = await toggleDisasterMode();
    if (result.success) {
      Alert.alert(
        result.mode ? 'Disaster Mode Activated' : 'Disaster Mode Deactivated',
        result.mode 
          ? 'Emergency protocols are now in effect.' 
          : 'Emergency protocols have been lifted.'
      );
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleSOS = () => {
    Alert.alert(
      'EMERGENCY SOS',
      'This will broadcast an emergency alert to nearby devices and emergency services. Are you sure?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'SEND SOS',
          onPress: () => {
            // SOS functionality will be implemented in the next steps
            Alert.alert('SOS Sent', 'Emergency services have been notified.');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleEmergencyProtocols = () => {
    Alert.alert('Emergency Protocols', 'Viewing emergency protocols...');
  };

  const handleEvacuationRoutes = () => {
    Alert.alert('Evacuation Routes', 'Viewing evacuation routes...');
  };

  const handleEmergencyContacts = () => {
    Alert.alert('Emergency Contacts', 'Viewing emergency contacts...');
  };

  return (
    <ScrollView style={MainStyles.container}>
      <View style={MainStyles.header}>
        <Text style={MainStyles.welcome}>Welcome back, {user?.name}!</Text>
        <Text style={MainStyles.role}>Role: {user?.role}</Text>
        
        {unreadAlertCount > 0 && (
          <View style={MainStyles.alertBadge}>
            <Text style={MainStyles.alertBadgeText}>
              {unreadAlertCount} unread alert{unreadAlertCount !== 1 ? 's' : ''}
            </Text>
          </View>
        )}
      </View>

      {/* Emergency Status Card */}
      <View style={[
        CommonStyles.card, 
        isDisasterMode && MainStyles.emergencyCard
      ]}>
        <Text style={CommonStyles.cardTitle}>Emergency Status</Text>
        <Text style={[
          MainStyles.statusText,
          isDisasterMode ? MainStyles.statusEmergency : MainStyles.statusNormal
        ]}>
          {isDisasterMode ? '🚨 DISASTER MODE ACTIVE 🚨' : '✅ All systems normal'}
        </Text>
        <Text style={CommonStyles.cardText}>
          {isDisasterMode 
            ? 'Emergency protocols are in effect. Follow all safety instructions.' 
            : 'No active emergencies in your area.'
          }
        </Text>
        
        {isAdmin && (
          <TouchableOpacity 
            style={[
              CommonStyles.button,
              isDisasterMode && MainStyles.emergencyButton
            ]}
            onPress={handleDisasterModeToggle}
          >
            <Text style={CommonStyles.buttonText}>
              {isDisasterMode ? 'Deactivate Disaster Mode' : 'Activate Disaster Mode'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* SOS Emergency Button */}
      <TouchableOpacity 
        style={MainStyles.sosButton}
        onPress={handleSOS}
      >
        <Text style={MainStyles.sosButtonText}>SOS EMERGENCY</Text>
        <Text style={MainStyles.sosButtonSubtext}>Press in case of emergency</Text>
      </TouchableOpacity>

      {/* Quick Actions Card */}
      <View style={CommonStyles.card}>
        <Text style={CommonStyles.cardTitle}>Quick Actions</Text>
        
        <TouchableOpacity 
          style={MainStyles.quickActionButton}
          onPress={handleEmergencyProtocols}
        >
          <Text style={MainStyles.quickActionText}>📋 Check Emergency Protocols</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={MainStyles.quickActionButton}
          onPress={handleEvacuationRoutes}
        >
          <Text style={MainStyles.quickActionText}>🗺️ Review Evacuation Routes</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={MainStyles.quickActionButton}
          onPress={handleEmergencyContacts}
        >
          <Text style={MainStyles.quickActionText}>📞 Update Emergency Contacts</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Emergency Alerts */}
      {emergencyAlerts.length > 0 && (
        <View style={CommonStyles.card}>
          <Text style={CommonStyles.cardTitle}>
            Recent Alerts ({emergencyAlerts.length})
          </Text>
          {emergencyAlerts.slice(0, 3).map((alert, index) => (
            <View key={alert.id} style={MainStyles.alertItem}>
              <Text style={[
                MainStyles.alertTitle,
                !alert.read && MainStyles.alertUnread
              ]}>
                {alert.title}
              </Text>
              <Text style={MainStyles.alertMessage}>{alert.message}</Text>
              <Text style={MainStyles.alertTime}>
                {new Date(alert.timestamp).toLocaleString()}
              </Text>
              {index < Math.min(2, emergencyAlerts.length - 1) && (
                <View style={MainStyles.alertDivider} />
              )}
            </View>
          ))}
          {emergencyAlerts.length > 3 && (
            <Text style={MainStyles.viewAllText}>
              View all {emergencyAlerts.length} alerts
            </Text>
          )}
        </View>
      )}

      {/* Recent Activity Card */}
      <View style={CommonStyles.card}>
        <Text style={CommonStyles.cardTitle}>Recent Activity</Text>
        <Text style={CommonStyles.cardText}>
          • Completed "Earthquake Safety" module
        </Text>
        <Text style={CommonStyles.cardText}>
          • Updated profile information
        </Text>
        <Text style={CommonStyles.cardText}>
          • Completed emergency preparedness quiz
        </Text>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;