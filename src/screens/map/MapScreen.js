import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import * as Location from 'expo-location';
import { CommonStyles } from '../../styles/CommonStyles';
import { MapStyles } from '../../styles/screens/MapStyles';

const MapScreen = () => {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setErrorMsg('Permission to access location was denied');
          setIsLoading(false);
          return;
        }

        // Simulate getting location with a timeout
        setTimeout(() => {
          setLocation({
            coords: {
              latitude: 37.7749,
              longitude: -122.4194,
              accuracy: 10,
            },
          });
          setIsLoading(false);
        }, 1500);
      } catch (error) {
        setErrorMsg('Error getting location: ' + error.message);
        setIsLoading(false);
      }
    })();
  }, []);

  const mockEmergencyLocations = [
    {
      id: '1',
      title: 'Emergency Shelter',
      type: 'shelter',
      distance: '0.5 km',
      description: 'Designated emergency shelter with basic supplies',
    },
    {
      id: '2',
      title: 'Medical Center',
      type: 'medical',
      distance: '1.2 km',
      description: '24/7 emergency medical services',
    },
    {
      id: '3',
      title: 'Police Station',
      type: 'police',
      distance: '0.8 km',
      description: 'Local police department',
    },
    {
      id: '4',
      title: 'Fire Station',
      type: 'fire',
      distance: '1.5 km',
      description: 'Fire and rescue services',
    },
  ];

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

  const getLocationIcon = (type) => {
    switch (type) {
      case 'shelter':
        return '🏠';
      case 'medical':
        return '🏥';
      case 'police':
        return '👮';
      case 'fire':
        return '🚒';
      default:
        return '📍';
    }
  };

  if (isLoading) {
    return (
      <View style={MapStyles.container}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={MapStyles.loadingText}>Loading location data...</Text>
      </View>
    );
  }

  if (errorMsg) {
    return (
      <View style={MapStyles.container}>
        <Text style={MapStyles.errorText}>{errorMsg}</Text>
        <TouchableOpacity 
          style={CommonStyles.button}
          onPress={() => setIsLoading(true)}
        >
          <Text style={CommonStyles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={MapStyles.container}>
      <View style={MapStyles.header}>
        <Text style={MapStyles.title}>Emergency Map</Text>
        <Text style={MapStyles.subtitle}>
          Nearby emergency resources and your location
        </Text>
      </View>

      <View style={MapStyles.mapPlaceholder}>
        <Text style={MapStyles.mapPlaceholderText}>🗺️</Text>
        <Text style={MapStyles.mapPlaceholderTitle}>Map View</Text>
        <Text style={MapStyles.mapPlaceholderDescription}>
          Interactive map will be available in the next update
        </Text>
        <Text style={MapStyles.coordinates}>
          Your approximate location: {location.coords.latitude.toFixed(4)}, {location.coords.longitude.toFixed(4)}
        </Text>
      </View>

      <View style={MapStyles.section}>
        <Text style={MapStyles.sectionTitle}>Nearby Emergency Resources</Text>
        
        {mockEmergencyLocations.map((place) => (
          <View key={place.id} style={MapStyles.locationCard}>
            <Text style={MapStyles.locationIcon}>{getLocationIcon(place.type)}</Text>
            <View style={MapStyles.locationInfo}>
              <Text style={MapStyles.locationTitle}>{place.title}</Text>
              <Text style={MapStyles.locationDescription}>{place.description}</Text>
              <Text style={MapStyles.locationDistance}>{place.distance} away</Text>
            </View>
            <TouchableOpacity style={MapStyles.directionsButton}>
              <Text style={MapStyles.directionsButtonText}>Directions</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={MapStyles.section}>
        <Text style={MapStyles.sectionTitle}>Emergency Exits</Text>

        {emergencyExits.map((exit) => (
          <View key={exit.id} style={MapStyles.locationCard}>
            <Text style={MapStyles.locationIcon}>{exit.icon}</Text>
            <View style={MapStyles.locationInfo}>
              <Text style={MapStyles.locationTitle}>{exit.title}</Text>
              <Text style={MapStyles.locationDescription}>{exit.description}</Text>
              <Text style={MapStyles.locationDistance}>{exit.location}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={MapStyles.section}>
        <Text style={MapStyles.sectionTitle}>Emergency Protocols</Text>

        <TouchableOpacity style={MapStyles.protocolButton}>
          <Text style={MapStyles.protocolText}>View Evacuation Routes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={MapStyles.protocolButton}>
          <Text style={MapStyles.protocolText}>Safe Zones Nearby</Text>
        </TouchableOpacity>

        <TouchableOpacity style={MapStyles.protocolButton}>
          <Text style={MapStyles.protocolText}>Emergency Meeting Points</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default MapScreen;