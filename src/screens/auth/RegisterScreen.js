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
  ScrollView,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { CommonStyles } from '../../styles/CommonStyles';
import { AuthStyles } from '../../styles/screens/AuthStyles';

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const { register, isLoading } = useAuth();
  
const handleRegister = async () => {
  if (!email || !password || !confirmPassword) {
    Alert.alert('Error', 'Please fill in all fields');
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert('Error', 'Passwords do not match');
    return;
  }

  const result = await register(email, password, role);
  if (!result.success) {
    Alert.alert('Registration Failed', result.error);
  }
  // Navigation is now handled by AppNavigator based on auth state
};

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={AuthStyles.registerContainer}
    >
      <ScrollView contentContainerStyle={AuthStyles.scrollContent}>
        <View style={CommonStyles.header}>
          <Text style={CommonStyles.title}>Create Account</Text>
          <Text style={CommonStyles.subtitle}>Join DPRES to get started</Text>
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
          <TextInput
            style={CommonStyles.input}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          <View style={AuthStyles.roleContainer}>
            <Text style={AuthStyles.roleLabel}>I am a:</Text>
            <View style={AuthStyles.roleButtons}>
              <TouchableOpacity
                style={[
                  AuthStyles.roleButton,
                  role === 'student' && AuthStyles.roleButtonActive
                ]}
                onPress={() => setRole('student')}
              >
                <Text style={[
                  AuthStyles.roleButtonText,
                  role === 'student' && AuthStyles.roleButtonTextActive
                ]}>
                  Student
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  AuthStyles.roleButton,
                  role === 'teacher' && AuthStyles.roleButtonActive
                ]}
                onPress={() => setRole('teacher')}
              >
                <Text style={[
                  AuthStyles.roleButtonText,
                  role === 'teacher' && AuthStyles.roleButtonTextActive
                ]}>
                  Teacher
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {isLoading ? (
            <ActivityIndicator size="large" color="#3498db" style={{ marginTop: 20 }} />
          ) : (
            <TouchableOpacity style={CommonStyles.button} onPress={handleRegister}>
              <Text style={CommonStyles.buttonText}>Create Account</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={CommonStyles.footer}>
          <Text style={CommonStyles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={CommonStyles.link}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;