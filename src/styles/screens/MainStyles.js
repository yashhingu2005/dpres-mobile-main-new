import { StyleSheet } from 'react-native';

export const MainStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 15,
  },
  header: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 2,
    position: 'relative',
  },
  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  role: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  alertBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#e74c3c',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  alertBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  statusNormal: {
    color: '#27ae60',
  },
  statusEmergency: {
    color: '#e74c3c',
  },
  emergencyCard: {
    backgroundColor: '#ffe6e6',
    borderLeftWidth: 4,
    borderLeftColor: '#e74c3c',
  },
  emergencyButton: {
    backgroundColor: '#e74c3c',
  },
  sosButton: {
    backgroundColor: '#e74c3c',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  sosButtonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  sosButtonSubtext: {
    color: 'white',
    fontSize: 14,
    opacity: 0.9,
  },
  quickActionButton: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  quickActionText: {
    fontSize: 16,
    color: '#2c3e50',
  },
  alertItem: {
    marginBottom: 15,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  alertUnread: {
    color: '#e74c3c',
  },
  alertMessage: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  alertTime: {
    fontSize: 12,
    color: '#95a5a6',
    fontStyle: 'italic',
  },
  alertDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 10,
  },
  viewAllText: {
    color: '#3498db',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '500',
  },
});