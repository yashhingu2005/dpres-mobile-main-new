import { StyleSheet } from 'react-native';

export const ModuleDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: 'center',
  },
  moduleIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  moduleTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  moduleDescription: {
    fontSize: 16,
    color: '#bdc3c7',
    textAlign: 'center',
    marginBottom: 20,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: '#34495e',
    borderRadius: 5,
    marginBottom: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: 5,
  },
  progressText: {
    color: 'white',
    fontWeight: '500',
  },
  lessonsContainer: {
    padding: 20,
  },
  lessonsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  lessonCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  currentLesson: {
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  completedLesson: {
    backgroundColor: '#f8fffe',
    borderLeftWidth: 4,
    borderLeftColor: '#2ecc71',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  lessonContent: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  lessonDuration: {
    fontSize: 12,
    color: '#95a5a6',
  },
  lessonStatus: {
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedText: {
    color: '#2ecc71',
    fontSize: 18,
    fontWeight: 'bold',
  },
});