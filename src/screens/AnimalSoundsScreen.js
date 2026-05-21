import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, FlatList,
} from 'react-native';
import * as Speech from 'expo-speech';
import { ANIMALS } from '../constants/animals';
import { COLORS } from '../constants/colors';
import BackButton from '../components/BackButton';

export default function AnimalSoundsScreen({ onBack }) {
  const [activeId, setActiveId] = useState(null);

  const speak = (animal) => {
    Speech.stop();
    setActiveId(animal.id);
    Speech.speak(`${animal.name}! The ${animal.name} says ${animal.sound}!`, {
      rate: 0.75,
      pitch: 1.2,
      onDone: () => setActiveId(null),
      onError: () => setActiveId(null),
    });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: item.color },
        activeId === item.id && styles.cardActive,
      ]}
      onPress={() => speak(item)}
      activeOpacity={0.75}
    >
      <Text style={styles.emoji}>{item.emoji}</Text>
      <Text style={styles.name}>{item.name}</Text>
      {activeId === item.id && (
        <Text style={styles.soundLabel}>{item.sound}!</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <BackButton onPress={onBack} />
      <Text style={styles.title}>Animal Sounds</Text>
      <Text style={styles.subtitle}>Tap an animal to hear it!</Text>
      <FlatList
        data={ANIMALS}
        numColumns={3}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: 12,
  },
  grid: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    margin: 7,
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  cardActive: {
    transform: [{ scale: 0.93 }],
  },
  emoji: {
    fontSize: 38,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 4,
  },
  soundLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    fontStyle: 'italic',
    marginTop: 2,
  },
});
