import { StyleSheet } from 'react-native';

export const AuthStyles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  registerContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
  },
  roleContainer: {
    marginBottom: 20,
  },
  roleLabel: {
    fontSize: 16,
    marginBottom: 10,
    color: '#2c3e50',
  },
  roleButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  roleButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 5,
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: '#3498db',
  },
  roleButtonText: {
    color: '#7f8c8d',
    fontWeight: '500',
  },
  roleButtonTextActive: {
    color: 'white',
  },
  // Add to the existing AuthStyles
institutionalIdContainer: {
  flex: 1,
  justifyContent: 'center',
  padding: 20,
  backgroundColor: '#f8f9fa',
},
infoText: {
  fontSize: 14,
  color: '#7f8c8d',
  marginBottom: 20,
  textAlign: 'center',
  lineHeight: 20,
},
});