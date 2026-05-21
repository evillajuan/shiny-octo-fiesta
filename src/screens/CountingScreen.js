import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView,
} from 'react-native';
import * as Speech from 'expo-speech';
import { ANIMALS } from '../constants/animals';
import { COLORS } from '../constants/colors';
import BackButton from '../components/BackButton';

const MAX = 10;
const DISPLAY_ANIMALS = ANIMALS.slice(0, 6);

export default function CountingScreen({ onBack }) {
  const [count, setCount] = useState(0);

  const addAnimal = () => {
    if (count >= MAX) return;
    const next = count + 1;
    setCount(next);
    Speech.stop();
    Speech.speak(String(next), { rate: 0.7, pitch: 1.15 });
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <BackButton onPress={onBack} />
      <Text style={styles.title}>Count Animals</Text>
      <View style={styles.countBubble}>
        <Text style={styles.countNumber}>{count}</Text>
      </View>
      <ScrollView
        contentContainerStyle={styles.animalArea}
        showsVerticalScrollIndicator={false}
      >
        {Array.from({ length: count }).map((_, i) => {
          const animal = DISPLAY_ANIMALS[i % DISPLAY_ANIMALS.length];
          return (
            <View
              key={i}
              style={[styles.animalBubble, { backgroundColor: animal.color }]}
            >
              <Text style={styles.animalEmoji}>{animal.emoji}</Text>
            </View>
          );
        })}
      </ScrollView>
      <View style={styles.buttons}>
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: COLORS.mint },
            count >= MAX && styles.buttonDisabled,
          ]}
          onPress={addAnimal}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>+ Add Animal</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: COLORS.rose }]}
          onPress={reset}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Start Over</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  countBubble: {
    alignSelf: 'center',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  countNumber: {
    fontSize: 56,
    fontWeight: 'bold',
    color: COLORS.text,
    lineHeight: 64,
  },
  animalArea: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    minHeight: 160,
  },
  animalBubble: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 6,
  },
  animalEmoji: {
    fontSize: 30,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    padding: 16,
    paddingBottom: 28,
  },
  button: {
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
});
