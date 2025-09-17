import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { CommonStyles } from '../../styles/CommonStyles';
import { AuthStyles } from '../../styles/screens/AuthStyles';

const InstitutionalIdScreen = ({ navigation }) => {
  const [institutionalId, setInstitutionalId] = useState('');
  const { submitInstitutionalId, isLoading } = useAuth();

  const handleSubmit = async () => {
    if (!institutionalId) {
      Alert.alert('Error', 'Please enter your Institutional ID');
      return;
    }
  
    const result = await submitInstitutionalId(institutionalId);
    if (!result.success) {
      Alert.alert('Error', result.error);
    }
    // Navigation is now handled by AppNavigator based on auth state
  };

  return (
    <View style={AuthStyles.institutionalIdContainer}>
      <View style={CommonStyles.header}>
        <Text style={CommonStyles.title}>Complete Your Profile</Text>
        <Text style={CommonStyles.subtitle}>
          One more step to access DPRES
        </Text>
      </View>

      <View>
        <Text style={AuthStyles.infoText}>
          Your Institutional ID helps us verify your identity and connect you with your educational institution's emergency protocols.
        </Text>
        
        <TextInput
          style={CommonStyles.input}
          placeholder="Enter Institutional ID"
          value={institutionalId}
          onChangeText={setInstitutionalId}
          autoCapitalize="none"
        />
        
        {isLoading ? (
          <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 20 }} />
        ) : (
          <TouchableOpacity style={CommonStyles.button} onPress={handleSubmit}>
            <Text style={CommonStyles.buttonText}>Continue to DPRES</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default InstitutionalIdScreen;