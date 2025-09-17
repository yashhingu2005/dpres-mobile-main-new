import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { QuizStyles } from '../../styles/screens/QuizStyles';

const QuizScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { moduleId } = route.params || { moduleId: 'default' };
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Mock quiz questions
  const questions = [
    {
      question: 'What is the first thing you should do during an earthquake?',
      options: [
        'Run outside',
        'Hide under a sturdy table',
        'Stand in a doorway',
        'Continue what you\'re doing'
      ],
      correctAnswer: 1,
    },
    {
      question: 'Where is the safest place to be during an earthquake?',
      options: [
        'Near windows',
        'In the basement',
        'Under sturdy furniture',
        'In the kitchen'
      ],
      correctAnswer: 2,
    },
    {
      question: 'What should you do if you\'re in bed during an earthquake?',
      options: [
        'Run to another room',
        'Stay in bed and cover your head with a pillow',
        'Stand in a doorway',
        'Go outside immediately'
      ],
      correctAnswer: 1,
    },
  ];

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    
    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    
    // Move to next question after a delay
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        // Quiz completed
        const percentage = Math.round((score / questions.length) * 100);
        Alert.alert(
          'Quiz Completed!',
          `You scored ${score}/${questions.length} (${percentage}%)`,
          [
            {
              text: 'Finish',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      }
    }, 1000);
  };

  return (
    <ScrollView style={QuizStyles.container}>
      <View style={QuizStyles.header}>
        <Text style={QuizStyles.progress}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
        <Text style={QuizStyles.score}>Score: {score}</Text>
      </View>

      <View style={QuizStyles.questionContainer}>
        <Text style={QuizStyles.question}>
          {questions[currentQuestion].question}
        </Text>
        
        {questions[currentQuestion].options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              QuizStyles.option,
              selectedAnswer === index && 
                (index === questions[currentQuestion].correctAnswer 
                  ? QuizStyles.correctOption 
                  : QuizStyles.incorrectOption),
            ]}
            onPress={() => handleAnswerSelect(index)}
            disabled={selectedAnswer !== null}
          >
            <Text style={QuizStyles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default QuizScreen;