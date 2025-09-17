import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { CommonStyles } from '../../styles/CommonStyles';
import { AuthStyles } from '../../styles/screens/AuthStyles';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }
  
    const result = await login(email, password);
    if (!result.success) {
      Alert.alert('Login Failed', result.error);
    }
    // Navigation is now handled by AppNavigator based on auth state
  };
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={AuthStyles.loginContainer}
    >
      <View style={CommonStyles.header}>
        <Text style={CommonStyles.title}>DPRES</Text>
        <Text style={CommonStyles.subtitle}>Disaster Preparedness & Response</Text>
      </View>

      <View>
        <TextInput
          style={CommonStyles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={CommonStyles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        {isLoading ? (
          <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 20 }} />
        ) : (
          <TouchableOpacity style={CommonStyles.button} onPress={handleLogin}>
            <Text style={CommonStyles.buttonText}>Login</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={CommonStyles.footer}>
        <Text style={CommonStyles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={CommonStyles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;