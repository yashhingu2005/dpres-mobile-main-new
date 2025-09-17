import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Vibration,
  Animated,
  Easing,
  PanResponder,
} from 'react-native';
import { useAppState } from '../../hooks/useAppState';
import { useNavigation } from '@react-navigation/native';
import { EmergencyStyles } from '../../styles/screens/EmergencyStyles';

const EmergencyScreen = () => {
  const navigation = useNavigation();
  const {
    user,
    emergencyAlerts,
    addEmergencyAlert,
    isDisasterMode,
    toggleDisasterMode,
    isAdmin
  } = useAppState();

  const [exitPressCount, setExitPressCount] = useState(0);
  const [broadcastAnim] = useState(new Animated.Value(0));
  const [compassRotation] = useState(new Animated.Value(0));
  const [compassDirection, setCompassDirection] = useState(0);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        const newRotation = gestureState.dx / 2;
        compassRotation.setValue(newRotation);
        setCompassDirection(newRotation);
      },
      onPanResponderRelease: () => {
        // Snap to nearest 45 degrees
        const currentRotation = compassDirection;
        const snappedRotation = Math.round(currentRotation / 45) * 45;
        Animated.spring(compassRotation, {
          toValue: snappedRotation,
          useNativeDriver: true,
        }).start();
        setCompassDirection(snappedRotation);
      },
    })
  );

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(broadcastAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(broadcastAnim, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [broadcastAnim]);

  const handleSOS = () => {
    Alert.alert(
      'EMERGENCY SOS',
      'This would broadcast your location and emergency alert to authorities and nearby devices.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'SIMULATE SOS',
          onPress: () => {
            Alert.alert('SOS Simulated', 'Emergency signal would be broadcast. Help is on the way.');
            addEmergencyAlert(
              'SOS SIMULATED', 
              'User activated emergency SOS signal (simulation).'
            );
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleImSafe = () => {
    Alert.alert(
      'I\'m Safe',
      'This would notify your emergency contacts that you are safe.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'CONFIRM SAFE',
          onPress: () => {
            Alert.alert('Safety Confirmed', 'Your contacts would be notified.');
            addEmergencyAlert('Safety Confirmed', 'User confirmed they are safe (simulation).');
          },
        },
      ]
    );
  };

  const handleEmergencyTitlePress = () => {
    // Increment press count and vibrate for feedback
    setExitPressCount(prev => prev + 1);
    Vibration.vibrate(50);
    
    // If pressed 3 times, show exit option
    if (exitPressCount + 1 >= 3) {
      setExitPressCount(0);
      showExitOption();
    }
    
    // Reset counter after 2 seconds
    setTimeout(() => setExitPressCount(0), 2000);
  };

  const showExitOption = () => {
    if (!isAdmin) {
      Alert.alert(
        'Exit Emergency Mode',
        'This is a development feature. Exit emergency mode?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'EXIT',
            onPress: async () => {
              const result = await toggleDisasterMode();
              if (result.success) {
                Alert.alert('Emergency Mode Exited', 'Returning to normal app mode.');
              }
            },
          },
        ]
      );
    }
  };

  const broadcastOpacity = broadcastAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 1],
  });

  const emergencyExits = [
    {
      id: 'exit1',
      title: 'Main Entrance Exit',
      location: 'Ground Floor - North Wing',
      description: 'Primary exit with automatic doors',
      icon: '🚪',
    },
    {
      id: 'exit2',
      title: 'Rear Emergency Exit',
      location: 'Ground Floor - South Wing',
      description: 'Emergency exit with alarm system',
      icon: '🚨',
    },
    {
      id: 'exit3',
      title: 'Stairwell Exit A',
      location: 'All Floors - East Wing',
      description: 'Stairwell leading to ground level',
      icon: '🪜',
    },
    {
      id: 'exit4',
      title: 'Stairwell Exit B',
      location: 'All Floors - West Wing',
      description: 'Secondary stairwell exit',
      icon: '🪜',
    },
    {
      id: 'exit5',
      title: 'Roof Access Exit',
      location: 'Top Floor - Center',
      description: 'Helicopter landing zone access',
      icon: '🚁',
    },
  ];

  return (
    <ScrollView style={EmergencyStyles.container}>
      <View style={EmergencyStyles.header}>
        <TouchableOpacity onLongPress={showExitOption} onPress={handleEmergencyTitlePress}>
          <Text style={EmergencyStyles.emergencyTitle}>🚨 EMERGENCY MODE</Text>
          <Text style={EmergencyStyles.emergencySubtitle}>
            Follow emergency protocols and stay safe
            {!isAdmin && '\n(Long press title for exit option)'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Disclaimer Notification */}
      <Animated.View style={[EmergencyStyles.disclaimerContainer, { opacity: broadcastOpacity }]}>
        <Text style={EmergencyStyles.disclaimerText}>
          The Bluetooth of this device will remain ON and broadcast a rescue signal.
        </Text>
      </Animated.View>

      {/* Emergency Actions */}
      <View style={EmergencyStyles.actionsContainer}>
        <TouchableOpacity 
          style={EmergencyStyles.sosButton}
          onPress={handleSOS}
        >
          <Text style={EmergencyStyles.sosButtonText}>SOS EMERGENCY</Text>
          <Text style={EmergencyStyles.sosButtonSubtext}>
            Alert authorities and nearby devices
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={EmergencyStyles.safeButton}
          onPress={handleImSafe}
        >
          <Text style={EmergencyStyles.safeButtonText}>I'M SAFE</Text>
          <Text style={EmergencyStyles.safeButtonSubtext}>
            Notify your emergency contacts
          </Text>
        </TouchableOpacity>
      </View>

      {/* Emergency Protocols */}
      <View style={EmergencyStyles.section}>
        <Text style={EmergencyStyles.sectionTitle}>Emergency Protocols</Text>
        
        <TouchableOpacity
          style={EmergencyStyles.protocolButton}
          onPress={() => {
            Alert.alert(
              'Emergency Procedures',
              '1. Stay calm and assess the situation\n2. Follow evacuation instructions\n3. Help others if safe to do so\n4. Move to designated safe areas\n5. Contact emergency services if needed\n6. Follow instructions from authorities',
              [{ text: 'OK' }]
            );
          }}
        >
          <Text style={EmergencyStyles.protocolText}>📋 View Emergency Procedures</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={EmergencyStyles.protocolButton}
          onPress={() => {
            Alert.alert(
              'Emergency Exits',
              'Main Entrance: Ground Floor North\nRear Exit: Ground Floor South\nStairwell A: All Floors East\nStairwell B: All Floors West\nRoof Access: Top Floor Center\n\nFollow marked exit signs!',
              [{ text: 'OK' }]
            );
          }}
        >
          <Text style={EmergencyStyles.protocolText}>🗺️ Evacuation Routes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={EmergencyStyles.protocolButton}
          onPress={() => {
            Alert.alert(
              'Nearest Medical Facilities',
              'Medical Center: 1.2 km away\nEmergency Hospital: 2.5 km away\nClinic: 0.8 km away\nCall 108 for ambulance services',
              [{ text: 'OK' }]
            );
          }}
        >
          <Text style={EmergencyStyles.protocolText}>🏥 Nearest Medical Facilities</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={EmergencyStyles.protocolButton}
          onPress={() => {
            Alert.alert(
              'Emergency Contacts',
              'Police: 100\nAmbulance: 108\nFire: 101\nAll Emergency: 112\n\nKeep these numbers handy!',
              [{ text: 'OK' }]
            );
          }}
        >
          <Text style={EmergencyStyles.protocolText}>🆘 Emergency Contacts</Text>
        </TouchableOpacity>
      </View>

      {/* Emergency Exits Map */}
      <View style={EmergencyStyles.section}>
        <Text style={EmergencyStyles.sectionTitle}>Emergency Exits & Map</Text>

        <View style={EmergencyStyles.mapContainer}>
          <Text style={EmergencyStyles.mapPlaceholderText}>🏢</Text>
          <Text style={EmergencyStyles.mapPlaceholderTitle}>Institution Layout</Text>
          <Text style={EmergencyStyles.mapPlaceholderDescription}>
            Static map showing emergency exits and safe routes
          </Text>

          {/* Compass */}
          <View style={EmergencyStyles.compassContainer}>
            <Animated.View
              style={[
                EmergencyStyles.compass,
                {
                  transform: [{ rotate: compassRotation.interpolate({
                    inputRange: [-180, 180],
                    outputRange: ['-180deg', '180deg'],
                  }) }],
                },
              ]}
              {...panResponder.current.panHandlers}
            >
              <Text style={EmergencyStyles.compassText}>🧭</Text>
            </Animated.View>
            <Text style={EmergencyStyles.compassDirection}>
              Direction: {compassDirection.toFixed(0)}°
            </Text>
          </View>
        </View>

        {emergencyExits.map((exit) => (
          <View key={exit.id} style={EmergencyStyles.exitItem}>
            <Text style={EmergencyStyles.exitIcon}>{exit.icon}</Text>
            <View style={EmergencyStyles.exitInfo}>
              <Text style={EmergencyStyles.exitTitle}>{exit.title}</Text>
              <Text style={EmergencyStyles.exitDescription}>{exit.description}</Text>
              <Text style={EmergencyStyles.exitLocation}>{exit.location}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Emergency Alerts */}
      {emergencyAlerts.length > 0 && (
        <View style={EmergencyStyles.section}>
          <Text style={EmergencyStyles.sectionTitle}>Emergency Alerts</Text>
          {emergencyAlerts.slice(0, 3).map((alert) => (
            <View key={alert.id} style={EmergencyStyles.alertItem}>
              <Text style={EmergencyStyles.alertTitle}>{alert.title}</Text>
              <Text style={EmergencyStyles.alertMessage}>{alert.message}</Text>
              <Text style={EmergencyStyles.alertTime}>
                {new Date(alert.timestamp).toLocaleTimeString()}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Safety Instructions */}
      <View style={EmergencyStyles.section}>
        <Text style={EmergencyStyles.sectionTitle}>Safety Instructions</Text>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>1</Text>
          <Text style={EmergencyStyles.instructionText}>
            Stay calm and follow official instructions
          </Text>
        </View>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>2</Text>
          <Text style={EmergencyStyles.instructionText}>
            Move to a safe location if necessary
          </Text>
        </View>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>3</Text>
          <Text style={EmergencyStyles.instructionText}>
            Keep your phone charged and with you
          </Text>
        </View>
        <View style={EmergencyStyles.instructionItem}>
          <Text style={EmergencyStyles.instructionNumber}>4</Text>
          <Text style={EmergencyStyles.instructionText}>
            Listen for updates from authorities
          </Text>
        </View>
      </View>

      {/* Developer Note */}
      {!isAdmin && (
        <View style={EmergencyStyles.section}>
          <Text style={EmergencyStyles.developerNote}>
            💡 Developer Note: Long press the emergency title to exit emergency mode during testing.
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default EmergencyScreen;
