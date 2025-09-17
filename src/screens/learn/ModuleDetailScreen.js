import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ModuleDetailStyles } from '../../styles/screens/ModuleDetailStyles';

const ModuleDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { module } = route.params;
  const [currentLesson, setCurrentLesson] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Debug log to check if module is received
  useEffect(() => {
    console.log('Module received:', module);
  }, [module]);

  const lessons = [
    {
      title: 'Introduction',
      content: 'This module will teach you the fundamentals of earthquake safety.',
      duration: '5 min',
    },
    {
      title: 'Before an Earthquake',
      content: 'Learn how to prepare your home and create an emergency plan.',
      duration: '10 min',
    },
    {
      title: 'During an Earthquake',
      content: 'Discover the best practices to stay safe during an earthquake.',
      duration: '8 min',
    },
    {
      title: 'After an Earthquake',
      content: 'Understand what to do once the shaking stops and how to assess damage.',
      duration: '7 min',
    },
    {
      title: 'Quiz',
      content: 'Test your knowledge with a short quiz.',
      duration: '5 min',
      isQuiz: true,
    },
  ];

  const startLesson = (lessonIndex) => {
    if (lessons[lessonIndex].isQuiz) {
      navigation.navigate('Quiz', { moduleId: module.id });
    } else {
      // For regular lessons, we would show the content
      // For now, we'll just mark it as completed
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        if (lessonIndex < lessons.length - 1) {
          setCurrentLesson(lessonIndex + 1);
        }
      }, 1000);
    }
  };

  return (
    <ScrollView style={ModuleDetailStyles.container}>
      <View style={ModuleDetailStyles.header}>
        <Text style={ModuleDetailStyles.moduleIcon}>{module?.icon || '📚'}</Text>
        <Text style={ModuleDetailStyles.moduleTitle}>{module?.title || 'Module'}</Text>
        <Text style={ModuleDetailStyles.moduleDescription}>{module?.description || 'Description'}</Text>
        <View style={ModuleDetailStyles.progressContainer}>
          <View style={ModuleDetailStyles.progressBar}>
            <View 
              style={[
                ModuleDetailStyles.progressFill, 
                { width: `${(currentLesson / lessons.length) * 100}%` }
              ]} 
            />
          </View>
          <Text style={ModuleDetailStyles.progressText}>
            {Math.round((currentLesson / lessons.length) * 100)}% Complete
          </Text>
        </View>
      </View>

      <View style={ModuleDetailStyles.lessonsContainer}>
        <Text style={ModuleDetailStyles.lessonsTitle}>Lessons</Text>
        {lessons.map((lesson, index) => (
          <TouchableOpacity
            key={index}
            style={[
              ModuleDetailStyles.lessonCard,
              index === currentLesson && ModuleDetailStyles.currentLesson,
              index < currentLesson && ModuleDetailStyles.completedLesson,
            ]}
            onPress={() => startLesson(index)}
            disabled={index > currentLesson}
          >
            <View style={ModuleDetailStyles.lessonInfo}>
              <Text style={ModuleDetailStyles.lessonTitle}>{lesson.title}</Text>
              <Text style={ModuleDetailStyles.lessonContent}>{lesson.content}</Text>
              <Text style={ModuleDetailStyles.lessonDuration}>{lesson.duration}</Text>
            </View>
            <View style={ModuleDetailStyles.lessonStatus}>
              {index < currentLesson && (
                <Text style={ModuleDetailStyles.completedText}>✓</Text>
              )}
              {index === currentLesson && isLoading && (
                <ActivityIndicator size="small" color="#3498db" />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default ModuleDetailScreen;