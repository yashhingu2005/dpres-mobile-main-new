import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAppState } from '../hooks/useAppState';
import { ActivityIndicator, View, Text } from 'react-native';

// Import screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import InstitutionalIdScreen from '../screens/auth/InstitutionalIdScreen';
import MainTabNavigator from './MainTabNavigator';
import ModuleDetailScreen from '../screens/learn/ModuleDetailScreen';
import QuizScreen from '../screens/learn/QuizScreen';
import EmergencyScreen from '../screens/main/EmergencyScreen'; // Import the new EmergencyScreen

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user, isLoading, isDisasterMode } = useAppState();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2c3e50',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {!user ? (
          // User is not logged in - show auth screens
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
              options={{ title: 'DPRES Login', headerLeft: null }}
            />
            <Stack.Screen 
              name="Register" 
              component={RegisterScreen}
              options={{ title: 'Create Account' }}
            />
          </>
        ) : !user.institutionalId ? (
          // User is logged in but needs to complete profile
          <Stack.Screen 
            name="InstitutionalId" 
            component={InstitutionalIdScreen}
            options={{ 
              title: 'Complete Profile',
              headerLeft: null,
            }}
          />
        ) : isDisasterMode ? (
          // Disaster mode is active - show emergency interface
          <Stack.Screen 
            name="Emergency" 
            component={EmergencyScreen}
            options={{ 
              headerShown: false,
              gestureEnabled: false, // Prevent swiping back during emergency
            }}
          />
        ) : (
          // User is fully authenticated - show main app with tabs
          <>
            <Stack.Screen 
              name="MainApp" 
              component={MainTabNavigator}
              options={{ headerShown: false }}
            />
            <Stack.Screen 
              name="ModuleDetail" 
              component={ModuleDetailScreen}
              options={{ title: 'Module Details' }}
            />
            <Stack.Screen 
              name="Quiz" 
              component={QuizScreen}
              options={{ title: 'Quiz' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;