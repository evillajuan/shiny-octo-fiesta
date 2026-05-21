import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, Alert,
} from 'react-native';
import { COLORS } from '../constants/colors';
import { ANIMALS } from '../constants/animals';
import BackButton from '../components/BackButton';

const GAME_ANIMALS = ANIMALS.slice(0, 4);

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function makeCards() {
  return shuffle(
    GAME_ANIMALS.flatMap((a) => [
      { ...a, uid: `${a.id}-a` },
      { ...a, uid: `${a.id}-b` },
    ])
  );
}

export default function MatchingGameScreen({ onBack }) {
  const [cards, setCards] = useState(makeCards);
  const [matched, setMatched] = useState(new Set());
  const [flipped, setFlipped] = useState([]);
  const [locked, setLocked] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [uidA, uidB] = flipped;
    const cardA = cards.find((c) => c.uid === uidA);
    const cardB = cards.find((c) => c.uid === uidB);
    setMoves((m) => m + 1);
    setLocked(true);

    if (cardA.id === cardB.id) {
      setTimeout(() => {
        setMatched((prev) => new Set([...prev, uidA, uidB]));
        setFlipped([]);
        setLocked(false);
      }, 500);
    } else {
      setTimeout(() => {
        setFlipped([]);
        setLocked(false);
      }, 900);
    }
  }, [flipped]);

  useEffect(() => {
    if (matched.size > 0 && matched.size === cards.length) {
      setTimeout(() => {
        Alert.alert(
          'Amazing!',
          `You matched all the animals!\n${moves} tries total.`,
          [{ text: 'Play Again', onPress: resetGame }]
        );
      }, 400);
    }
  }, [matched]);

  const resetGame = () => {
    setCards(makeCards());
    setMatched(new Set());
    setFlipped([]);
    setLocked(false);
    setMoves(0);
  };

  const handlePress = (card) => {
    if (locked || matched.has(card.uid) || flipped.includes(card.uid)) return;
    if (flipped.length >= 2) return;
    setFlipped((prev) => [...prev, card.uid]);
  };

  const isVisible = (card) => flipped.includes(card.uid) || matched.has(card.uid);
  const isMatched = (card) => matched.has(card.uid);

  return (
    <SafeAreaView style={styles.container}>
      <BackButton onPress={onBack} />
      <Text style={styles.title}>Match the Animals</Text>
      <Text style={styles.subtitle}>Find the pairs!</Text>
      <View style={styles.grid}>
        {cards.map((card) => {
          const visible = isVisible(card);
          const done = isMatched(card);
          return (
            <TouchableOpacity
              key={card.uid}
              style={[
                styles.card,
                visible ? { backgroundColor: card.color } : styles.cardHidden,
                done && styles.cardMatched,
              ]}
              onPress={() => handlePress(card)}
              disabled={visible || locked}
              activeOpacity={0.8}
            >
              <Text style={styles.cardEmoji}>
                {visible ? card.emoji : '?'}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={styles.movesText}>Tries: {moves}</Text>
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
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 14,
  },
  card: {
    width: 90,
    height: 90,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHidden: {
    backgroundColor: COLORS.lavender,
  },
  cardMatched: {
    opacity: 0.45,
  },
  cardEmoji: {
    fontSize: 40,
  },
  movesText: {
    fontSize: 18,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: 24,
    fontWeight: '600',
  },
});
