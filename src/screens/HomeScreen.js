import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { COLORS } from '../constants/colors';

const ACTIVITIES = [
  { id: 'sounds',   emoji: '🎵', label: 'Animal\nSounds', color: COLORS.pink },
  { id: 'matching', emoji: '🃏', label: 'Match\nGame',    color: COLORS.lavender },
  { id: 'counting', emoji: '⭐', label: 'Count\nAnimals', color: COLORS.mint },
  { id: 'coloring', emoji: '🎨', label: 'Color\nTime',    color: COLORS.peach },
];

export default function HomeScreen({ onNavigate }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Animal Friends</Text>
      <Text style={styles.subtitle}>What do you want to do?</Text>
      <View style={styles.grid}>
        {ACTIVITIES.map((activity) => (
          <TouchableOpacity
            key={activity.id}
            style={[styles.card, { backgroundColor: activity.color }]}
            onPress={() => onNavigate(activity.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.cardEmoji}>{activity.emoji}</Text>
            <Text style={styles.cardLabel}>{activity.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textLight,
    marginBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  card: {
    width: 148,
    height: 148,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  cardEmoji: {
    fontSize: 50,
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 22,
  },
});
