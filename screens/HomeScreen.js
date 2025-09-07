// /screens/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../theme/colors';

// Reusable components
import AppButton from '../components/ui/AppButton';
import Stat from '../components/ui/Stat';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import Screen from '../components/ui/Screen';

export default function HomeScreen({ navigation }) {
  const streakDays = 5;
  const syllabusCovered = 42;

  return (
    <Screen>
      {/* Centered hero section */}
      <View style={styles.hero}>
        <Text style={styles.greeting}>Welcome Jonny 👋</Text>
        <Text style={styles.subtitle}>What do you want to do today?</Text>

        <View style={styles.quickRow}>
          <AppButton
            variant="primary"
            icon="flash"
            label="Quick Quiz"
            style={styles.quickActionBtn}
            labelStyle={{ textAlign: 'center' }}
            onPress={() =>
              navigation.navigate('MCQs', {
                screen: 'MCQQuiz',
                params: {
                  numQuestions: 5,
                  difficulty: 'Medium',
                  pool: 'all',
                  topics: [],
                  customOnly: false,
                },
              })
            }
          />
          <AppButton
            variant="secondary"
            icon="book-outline"
            label="Resume Topic"
            style={styles.quickActionBtn}
            labelStyle={{ textAlign: 'center' }}
            onPress={() => navigation.navigate('Textbook')}
          />
        </View>
      </View>

      {/* Grid of shortcuts */}
      <View style={styles.grid}>
        <AppButton
          variant="shortcut"
          icon="calculator-outline"
          label="Calculators"
          onPress={() => navigation.getParent()?.navigate('Calculators')}
        />
        <AppButton
          variant="shortcut"
          icon="bookmark"
          label="Bookmarks"
          iconColor="#E11D48"
          onPress={() => navigation.getParent()?.navigate('Bookmarks')}
        />
        <AppButton
          variant="shortcut"
          icon="repeat-outline"
          label="Daily Review"
          iconColor="#10B981"
          onPress={() => navigation.navigate('MCQs', { mode: 'review' })}
        />
        <AppButton
          variant="shortcut"
          icon="albums"
          label="Flashcards"
          iconColor="#EAB308"
          onPress={() => navigation.navigate('MCQs', { mode: 'flashcards' })}
        />
      </View>

      {/* Progress card */}
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Your progress</Text>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Syllabus covered</Text>
          <Text style={styles.progressValue}>{syllabusCovered}%</Text>
        </View>
        <ProgressBar value={syllabusCovered} />

        <View style={styles.progressStats}>
          <Stat icon="flame" label="Streak" value={`${streakDays} days`} />
          <Stat icon="star" label="Last score" value="78%" />
          <Stat icon="timer" label="Today" value="12 mins" />
        </View>
      </Card>

      {/* Tip card */}
      <Card style={styles.tipCard}>
        <Ionicons name="bulb-outline" size={18} color={PALETTE.text} />
        <Text style={styles.tipText}>
          Tip: Flag tricky MCQs to auto-review them tomorrow.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Hero
  hero: {
    alignItems: 'center',
    marginTop: 12,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    color: PALETTE.text,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 4,
    color: PALETTE.muted,
    fontSize: 14,
    textAlign: 'center',
  },

  quickRow: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    paddingHorizontal: 16,
  },

  quickActionBtn: {
    flex: 1,
    maxWidth: '44%',
    alignSelf: 'center',
    justifyContent: 'center',
  },

  // Grid of shortcuts
  grid: {
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },

  // Card
  card: { marginTop: 18 },
  cardTitle: { fontWeight: '800', color: PALETTE.text, marginBottom: 10 },

  // Progress
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: { color: PALETTE.muted },
  progressValue: { fontWeight: '800', color: PALETTE.text },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },

  // Tip
  tipCard: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    justifyContent: 'center',
  },
  tipText: { color: PALETTE.text, flexShrink: 1, textAlign: 'center' },
});
