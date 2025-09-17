import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../contexts/AuthContext';
import { useAppState } from '../../hooks/useAppState';
import { ProfileStyles } from '../../styles/screens/ProfileStyles';
import { CommonStyles } from '../../styles/CommonStyles';
import { userProgress, institutionalProgress } from '../../utils/mockData';
import CircularProgress from '../../components/CircularProgress';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { user, logout } = useAuth();
  const { toggleDisasterMode } = useAppState();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [emergencyAlertsEnabled, setEmergencyAlertsEnabled] = React.useState(true);

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: async () => {
            await logout();
          },
          style: 'destructive',
        },
      ]
    );
  };

  const toggleNotifications = () => {
    setNotificationsEnabled(previousState => !previousState);
  };

  const toggleEmergencyAlerts = () => {
    setEmergencyAlertsEnabled(previousState => !previousState);
  };

  const renderBadgeItem = ({ item }) => (
    <View style={[
      ProfileStyles.badgeItem,
      !item.earned && ProfileStyles.badgeItemLocked
    ]}>
      <Text style={ProfileStyles.badgeIcon}>{item.icon}</Text>
      <Text style={ProfileStyles.badgeName}>{item.name}</Text>
      {!item.earned && <Text style={ProfileStyles.badgeLocked}>Locked</Text>}
    </View>
  );

  return (
    <ScrollView style={ProfileStyles.container}>
      <View style={ProfileStyles.header}>
        <View style={ProfileStyles.avatar}>
          <Text style={ProfileStyles.avatarText}>
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </Text>
        </View>
        <Text style={ProfileStyles.userName}>{user?.name}</Text>
        <Text style={ProfileStyles.userEmail}>{user?.email}</Text>
        <View style={ProfileStyles.roleBadge}>
          <Text style={ProfileStyles.roleText}>
            {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
          </Text>
        </View>
      </View>

      <View style={ProfileStyles.section}>
        <Text style={ProfileStyles.sectionTitle}>Personal Progress</Text>
        
        <View style={ProfileStyles.progressContainer}>
          <View style={ProfileStyles.progressItem}>
            <CircularProgress 
              size={80} 
              progress={Math.round((userProgress.completedModules / userProgress.totalModules) * 100)} 
              color="#3498db" 
            />
            <Text style={ProfileStyles.progressLabel}>Modules</Text>
            <Text style={ProfileStyles.progressValue}>
              {userProgress.completedModules}/{userProgress.totalModules}
            </Text>
          </View>
          
          <View style={ProfileStyles.progressItem}>
            <CircularProgress 
              size={80} 
              progress={Math.round((userProgress.completedLessons / userProgress.totalLessons) * 100)} 
              color="#2ecc71" 
            />
            <Text style={ProfileStyles.progressLabel}>Lessons</Text>
            <Text style={ProfileStyles.progressValue}>
              {userProgress.completedLessons}/{userProgress.totalLessons}
            </Text>
          </View>
          
          <View style={ProfileStyles.progressItem}>
            <View style={ProfileStyles.levelBadge}>
              <Text style={ProfileStyles.levelText}>Level {userProgress.level}</Text>
            </View>
            <Text style={ProfileStyles.progressLabel}>XP</Text>
            <Text style={ProfileStyles.progressValue}>{userProgress.xp}</Text>
          </View>
        </View>
      </View>

      <View style={ProfileStyles.section}>
        <Text style={ProfileStyles.sectionTitle}>Institutional Progress</Text>
        
        <View style={ProfileStyles.institutionalProgress}>
          <CircularProgress 
            size={120} 
            progress={institutionalProgress.averageProgress} 
            color="#9b59b6" 
            textColor="#2c3e50"
          />
          <View style={ProfileStyles.institutionalStats}>
            <View style={ProfileStyles.statRow}>
              <Text style={ProfileStyles.statLabel}>Total Students:</Text>
              <Text style={ProfileStyles.statValue}>{institutionalProgress.totalStudents}</Text>
            </View>
            <View style={ProfileStyles.statRow}>
              <Text style={ProfileStyles.statLabel}>Active Students:</Text>
              <Text style={ProfileStyles.statValue}>{institutionalProgress.activeStudents}</Text>
            </View>
            <View style={ProfileStyles.statRow}>
              <Text style={ProfileStyles.statLabel}>Avg. Modules Completed:</Text>
              <Text style={ProfileStyles.statValue}>{institutionalProgress.modulesCompleted}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={ProfileStyles.section}>
        <Text style={ProfileStyles.sectionTitle}>Badges & Achievements</Text>
        
        <FlatList
          data={userProgress.badges}
          renderItem={renderBadgeItem}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={ProfileStyles.badgesList}
        />
      </View>

      <View style={ProfileStyles.section}>
        <Text style={ProfileStyles.sectionTitle}>Account Information</Text>
        
        <View style={ProfileStyles.infoCard}>
          <Text style={ProfileStyles.infoLabel}>User ID</Text>
          <Text style={ProfileStyles.infoValue}>{user?.id}</Text>
        </View>
        
        <View style={ProfileStyles.infoCard}>
          <Text style={ProfileStyles.infoLabel}>Institutional ID</Text>
          <Text style={ProfileStyles.infoValue}>{user?.institutionalId || 'Not set'}</Text>
        </View>
        
        <View style={ProfileStyles.infoCard}>
          <Text style={ProfileStyles.infoLabel}>Account Created</Text>
          <Text style={ProfileStyles.infoValue}>
            {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
          </Text>
        </View>
      </View>

      <View style={ProfileStyles.section}>
        <Text style={ProfileStyles.sectionTitle}>Notification Settings</Text>
        
        <View style={ProfileStyles.settingCard}>
          <View style={ProfileStyles.settingInfo}>
            <Text style={ProfileStyles.settingLabel}>Push Notifications</Text>
            <Text style={ProfileStyles.settingDescription}>
              Receive general app notifications
            </Text>
          </View>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={notificationsEnabled ? '#3498db' : '#f4f3f4'}
            onValueChange={toggleNotifications}
            value={notificationsEnabled}
          />
        </View>
        
        <View style={ProfileStyles.settingCard}>
          <View style={ProfileStyles.settingInfo}>
            <Text style={ProfileStyles.settingLabel}>Emergency Alerts</Text>
            <Text style={ProfileStyles.settingDescription}>
              Receive critical emergency alerts
            </Text>
          </View>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={emergencyAlertsEnabled ? '#e74c3c' : '#f4f3f4'}
            onValueChange={toggleEmergencyAlerts}
            value={emergencyAlertsEnabled}
          />
        </View>
      </View>

      <TouchableOpacity
        style={[CommonStyles.button, { backgroundColor: '#e74c3c', marginBottom: 10 }]}
        onPress={async () => {
          try {
            await toggleDisasterMode();
          } catch (error) {
            console.error('Failed to start emergency mode:', error);
          }
        }}
      >
        <Text style={CommonStyles.buttonText}>🚨 START EMERGENCY MODE</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[CommonStyles.button, ProfileStyles.logoutButton]}
        onPress={handleLogout}
      >
        <Text style={CommonStyles.buttonText}>Logout</Text>
      </TouchableOpacity>

      <Text style={ProfileStyles.footerText}>
        DPRES v1.0.0 • Disaster Preparedness & Response Education System
      </Text>
    </ScrollView>
  );
};

export default ProfileScreen;