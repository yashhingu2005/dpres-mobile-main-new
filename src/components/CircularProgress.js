import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CircularProgress = ({ size = 100, strokeWidth = 10, progress = 0, color = '#3498db', textColor = '#2c3e50' }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[styles.outerCircle, { width: size, height: size, borderRadius: size / 2 }]}>
        <View
          style={[
            styles.progressCircle,
            {
              width: size - strokeWidth,
              height: size - strokeWidth,
              borderRadius: (size - strokeWidth) / 2,
              borderWidth: strokeWidth,
              borderColor: color,
              borderLeftColor: 'transparent',
              borderBottomColor: 'transparent',
              transform: [{ rotate: '-45deg' }],
            },
          ]}
        />
        <View
          style={[
            styles.innerCircle,
            {
              width: size - strokeWidth * 2,
              height: size - strokeWidth * 2,
              borderRadius: (size - strokeWidth * 2) / 2,
            },
          ]}
        >
          <Text style={[styles.progressText, { color: textColor, fontSize: size * 0.2 }]}>
            {progress}%
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
  },
  progressCircle: {
    position: 'absolute',
  },
  innerCircle: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontWeight: 'bold',
  },
});

export default CircularProgress;