import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LearnStyles } from '../../styles/screens/LearnStyles';
import { learningModules, userProgress } from '../../utils/mockData';

const LearnScreen = () => {
  const navigation = useNavigation();
  const [modules, setModules] = useState(learningModules);
  const [progress, setProgress] = useState(userProgress);

  const startModule = (module) => {
    console.log('Starting module:', module.title); // Debug log
    navigation.navigate('ModuleDetail', { module });
  };

  const renderModuleItem = ({ item }) => (
    <TouchableOpacity 
      style={[LearnStyles.moduleCard, { borderLeftColor: item.color }]}
      onPress={() => startModule(item)}
    >
      <View style={LearnStyles.moduleHeader}>
        <Text style={LearnStyles.moduleIcon}>{item.icon}</Text>
        <View style={LearnStyles.moduleInfo}>
          <Text style={LearnStyles.moduleTitle}>{item.title}</Text>
          <Text style={LearnStyles.moduleLevel}>{item.level}</Text>
        </View>
      </View>
      
      <Text style={LearnStyles.moduleDescription}>{item.description}</Text>
      
      <View style={LearnStyles.progressContainer}>
        <View style={LearnStyles.progressBar}>
          <View 
            style={[
              LearnStyles.progressFill, 
              { width: `${item.progress}%`, backgroundColor: item.color }
            ]} 
          />
        </View>
        <Text style={LearnStyles.progressText}>
          {item.completedLessons}/{item.totalLessons} lessons
        </Text>
      </View>
      
      <TouchableOpacity 
        style={[LearnStyles.startButton, { backgroundColor: item.color }]}
        onPress={() => startModule(item)}
      >
        <Text style={LearnStyles.startButtonText}>
          {item.progress > 0 ? 'Continue' : 'Start'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={LearnStyles.container}>
      <View style={LearnStyles.header}>
        <Text style={LearnStyles.title}>Learning Center</Text>
        <Text style={LearnStyles.subtitle}>
          Build your emergency preparedness skills
        </Text>
        
        <View style={LearnStyles.profileCard}>
          <View style={LearnStyles.profileStats}>
            <View style={LearnStyles.statItem}>
              <Text style={LearnStyles.statNumber}>{progress.completedModules}</Text>
              <Text style={LearnStyles.statLabel}>Modules</Text>
            </View>
            <View style={LearnStyles.statItem}>
              <Text style={LearnStyles.statNumber}>{progress.completedLessons}</Text>
              <Text style={LearnStyles.statLabel}>Lessons</Text>
            </View>
            <View style={LearnStyles.statItem}>
              <Text style={LearnStyles.statNumber}>Lvl {progress.level}</Text>
              <Text style={LearnStyles.statLabel}>Level</Text>
            </View>
          </View>
        </View>
      </View>

      <FlatList
        data={modules}
        renderItem={renderModuleItem}
        keyExtractor={item => item.id}
        contentContainerStyle={LearnStyles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default LearnScreen;