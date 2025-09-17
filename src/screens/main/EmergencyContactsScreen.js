import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { CommonStyles } from '../../styles/CommonStyles';
import { EmergencyContactsStyles } from '../../styles/screens/EmergencyContactsStyles';

const EmergencyContactsScreen = () => {
  const [contacts, setContacts] = useState([
    {
      id: '1',
      name: 'Emergency Services',
      phone: '112', // ✅ India’s all-in-one emergency helpline
      type: 'emergency',
      isEmergency: true,
    },
    {
      id: '2',
      name: 'Police',
      phone: '100', // ✅ Police
      type: 'security',
    },
    {
      id: '3',
      name: 'Ambulance',
      phone: '108', // ✅ Medical emergency
      type: 'medical',
    },
  ]);

  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    type: 'personal',
  });

  const [isAdding, setIsAdding] = useState(false);

  const handleAddContact = () => {
    if (!newContact.name.trim() || !newContact.phone.trim()) {
      Alert.alert('Error', 'Please enter both name and phone number');
      return;
    }

    const contact = {
      id: Date.now().toString(),
      name: newContact.name,
      phone: newContact.phone,
      type: newContact.type,
    };

    setContacts([...contacts, contact]);
    setNewContact({ name: '', phone: '', type: 'personal' });
    setIsAdding(false);
    Alert.alert('Success', 'Emergency contact added');
  };

  const handleDeleteContact = (id) => {
    Alert.alert(
      'Delete Contact',
      'Are you sure you want to delete this emergency contact?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: () => {
            setContacts(contacts.filter(contact => contact.id !== id));
            Alert.alert('Deleted', 'Contact has been removed');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleCallContact = (phone) => {
    Alert.alert(
      'Call Contact',
      `Would you like to call ${phone}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Call',
          onPress: () => {
            // In a real app, this would use Linking to make a phone call
            Alert.alert('Calling', `Would call ${phone} in a real app`);
          },
        },
      ]
    );
  };

  const getContactIcon = (type) => {
    switch (type) {
      case 'emergency':
        return '🚨';
      case 'security':
        return '👮';
      case 'medical':
        return '🏥';
      case 'family':
        return '👪';
      default:
        return '👤';
    }
  };

  const getContactTypeLabel = (type) => {
    switch (type) {
      case 'emergency':
        return 'Emergency Services';
      case 'security':
        return 'Police';
      case 'medical':
        return 'Ambulance';
      case 'family':
        return 'Family';
      case 'personal':
        return 'Personal';
      default:
        return 'Contact';
    }
  };

  return (
    <ScrollView style={EmergencyContactsStyles.container}>
      <View style={EmergencyContactsStyles.header}>
        <Text style={EmergencyContactsStyles.title}>Emergency Contacts</Text>
        <Text style={EmergencyContactsStyles.subtitle}>
          Manage your emergency contacts for quick access during disasters
        </Text>
      </View>

      {/* Quick Actions */}
      <View style={EmergencyContactsStyles.section}>
        <Text style={EmergencyContactsStyles.sectionTitle}>Quick Actions</Text>
        
        <View style={EmergencyContactsStyles.quickActions}>
          <TouchableOpacity 
            style={EmergencyContactsStyles.quickAction}
            onPress={() => handleCallContact('112')}
          >
            <Text style={EmergencyContactsStyles.quickActionIcon}>🚨</Text>
            <Text style={EmergencyContactsStyles.quickActionText}>Call 112</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={EmergencyContactsStyles.quickAction}
            onPress={() => handleCallContact('100')}
          >
            <Text style={EmergencyContactsStyles.quickActionIcon}>👮</Text>
            <Text style={EmergencyContactsStyles.quickActionText}>Police</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={EmergencyContactsStyles.quickAction}
            onPress={() => setIsAdding(true)}
          >
            <Text style={EmergencyContactsStyles.quickActionIcon}>➕</Text>
            <Text style={EmergencyContactsStyles.quickActionText}>Add Contact</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Add Contact Form */}
      {isAdding && (
        <View style={EmergencyContactsStyles.section}>
          <Text style={EmergencyContactsStyles.sectionTitle}>Add New Contact</Text>
          
          <View style={EmergencyContactsStyles.form}>
            <TextInput
              style={EmergencyContactsStyles.input}
              placeholder="Contact Name"
              value={newContact.name}
              onChangeText={(text) => setNewContact({...newContact, name: text})}
            />
            
            <TextInput
              style={EmergencyContactsStyles.input}
              placeholder="Phone Number"
              value={newContact.phone}
              onChangeText={(text) => setNewContact({...newContact, phone: text})}
              keyboardType="phone-pad"
            />
            
            <View style={EmergencyContactsStyles.formButtons}>
              <TouchableOpacity 
                style={[CommonStyles.button, EmergencyContactsStyles.cancelButton]}
                onPress={() => setIsAdding(false)}
              >
                <Text style={CommonStyles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={CommonStyles.button}
                onPress={handleAddContact}
              >
                <Text style={CommonStyles.buttonText}>Add Contact</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Emergency Contacts List */}
      <View style={EmergencyContactsStyles.section}>
        <Text style={EmergencyContactsStyles.sectionTitle}>
          Your Emergency Contacts ({contacts.length})
        </Text>
        
        {contacts.map((contact) => (
          <View key={contact.id} style={EmergencyContactsStyles.contactCard}>
            <View style={EmergencyContactsStyles.contactInfo}>
              <Text style={EmergencyContactsStyles.contactIcon}>
                {getContactIcon(contact.type)}
              </Text>
              
              <View style={EmergencyContactsStyles.contactDetails}>
                <Text style={EmergencyContactsStyles.contactName}>
                  {contact.name}
                </Text>
                <Text style={EmergencyContactsStyles.contactPhone}>
                  {contact.phone}
                </Text>
                <Text style={EmergencyContactsStyles.contactType}>
                  {getContactTypeLabel(contact.type)}
                </Text>
              </View>
            </View>
            
            <View style={EmergencyContactsStyles.contactActions}>
              <TouchableOpacity 
                style={EmergencyContactsStyles.callButton}
                onPress={() => handleCallContact(contact.phone)}
              >
                <Text style={EmergencyContactsStyles.callButtonText}>Call</Text>
              </TouchableOpacity>
              
              {!contact.isEmergency && (
                <TouchableOpacity 
                  style={EmergencyContactsStyles.deleteButton}
                  onPress={() => handleDeleteContact(contact.id)}
                >
                  <Text style={EmergencyContactsStyles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
        
        {contacts.length === 0 && (
          <Text style={EmergencyContactsStyles.noContactsText}>
            No emergency contacts added yet
          </Text>
        )}
      </View>

      {/* Emergency Instructions */}
      <View style={EmergencyContactsStyles.section}>
        <Text style={EmergencyContactsStyles.sectionTitle}>Emergency Instructions</Text>
        
        <View style={EmergencyContactsStyles.instructionCard}>
          <Text style={EmergencyContactsStyles.instructionText}>
            • In case of emergency, call 112 (all-in-one helpline)
          </Text>
          <Text style={EmergencyContactsStyles.instructionText}>
            • For Police, call 100
          </Text>
          <Text style={EmergencyContactsStyles.instructionText}>
            • For Ambulance, call 108
          </Text>
          <Text style={EmergencyContactsStyles.instructionText}>
            • Keep your phone charged and accessible
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default EmergencyContactsScreen;
