import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
// header is provided by native stack
import Screen from '../../components/ui/Screen';
import Card from '../../components/ui/Card';
import { QUIZ_BANK, getQuestionsFor } from '../../data/quizzes';
import { useSpaced } from '../../hooks/useSpaced';
import { makeCard } from '../../lib/spaced';
import { PALETTE, mix } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import QuizSubmitButton from '../../components/ui/QuizSubmitButton';
import QuizNavButton from '../../components/ui/QuizNavButton';

export default function MCQQuizScreen({ route, navigation }) {
  const { numQuestions, difficulty, topics, pool, aiText, aiFile, customOnly } = route.params || {};

  const difficultyMap = { Easy: 1, Medium: 2, Difficult: 3 };
  const diffLevel = difficultyMap[difficulty] ?? undefined;

  const samples = React.useMemo(() => {
    if (customOnly) {
      // Placeholder: create the requested number of AI stub questions
      const n = Math.max(1, numQuestions || 5);
      return Array.from({ length: n }, (_, i) => ({
        id: `ai-stub-${i + 1}`,
        vignette: 'Custom AI content will appear here based on your upload/paste.',
        question: 'Example: What is the key takeaway from the provided material?',
        options: ['Point A', 'Point B', 'Point C', 'Point D', 'Point E'],
        answerIndex: 0,
        difficulty: 1,
        explanation: 'This is a placeholder. Once AI generation is wired up, you\'ll see tailored questions with explanations referencing the uploaded text.',
        topicRef: { specialty: 'Custom', slug: 'tbd' },
      }));
    }

    const selected = (topics && topics.length) ? topics : Object.keys(QUIZ_BANK);
    let all = [];
    selected.forEach(s => { all = all.concat(getQuestionsFor(s)); });
    let filtered = typeof diffLevel === 'number' ? all.filter(q => q.difficulty === diffLevel) : all;
    if (filtered.length === 0) filtered = all; // fallback if no matches for chosen difficulty
    const n = Math.max(1, Math.min(numQuestions || 5, filtered.length));
    return filtered.slice(0, n);
  }, [topics, numQuestions, difficulty, diffLevel, customOnly]);

  const [index, setIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState([]);
  const [showSummary, setShowSummary] = React.useState(false);

  // Spaced repetition integration
  const { loading: srsLoading, cards, addCards, gradeCard } = useSpaced();

  // Ensure current quiz questions exist as spaced-repetition cards
  React.useEffect(() => {
    if (srsLoading || !samples.length) return;
    const have = new Set(cards.map(c => c.id));
    const toAdd = samples
      .filter(q => !have.has(q.id))
      .map(q => makeCard({
        id: q.id,
        front: `${q.vignette}\n\n${q.question}`,
        back: `Correct: ${String.fromCharCode(65 + q.answerIndex)}. ${q.options[q.answerIndex]}\n\n${q.explanation}`,
        meta: { topicRef: q.topicRef, difficulty: q.difficulty },
      }));
    if (toAdd.length) {
      addCards(toAdd);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srsLoading, samples]);

  React.useEffect(() => {
    // Initialize answer sheet when samples change
    setAnswers(samples.map(() => ({ selected: null, revealed: false, isCorrect: false })));
    setIndex(0);
    setShowSummary(false);
  }, [samples]);

  const current = samples[index];
  const currentAns = answers[index] || { selected: null, revealed: false, isCorrect: false };

  const selectOption = (optIdx) => {
    if (currentAns.revealed) return; // lock after submit
    setAnswers(prev => {
      const next = [...prev];
      next[index] = { ...next[index], selected: optIdx };
      return next;
    });
  };

  const submit = async () => {
    if (currentAns.revealed || currentAns.selected == null) return;
    const isCorrect = currentAns.selected === current.answerIndex;
    setAnswers(prev => {
      const next = [...prev];
      next[index] = { ...next[index], revealed: true, isCorrect };
      return next;
    });
    // Grade into spaced-repetition store (5 if correct, 2 if wrong)
    try {
      // Ensure card exists; if not, add quickly
      if (!cards.some(c => c.id === current.id)) {
        await addCards([makeCard({
          id: current.id,
          front: `${current.vignette}\n\n${current.question}`,
          back: `Correct: ${String.fromCharCode(65 + current.answerIndex)}. ${current.options[current.answerIndex]}\n\n${current.explanation}`,
          meta: { topicRef: current.topicRef, difficulty: current.difficulty },
        })]);
      }
      await gradeCard(current.id, isCorrect ? 5 : 2);
    } catch (e) {
      // Non-fatal
      console.warn('Spaced grade failed', e);
    }
  };

  const prevQ = () => setIndex(i => Math.max(0, i - 1));
  const nextQ = () => setIndex(i => Math.min(samples.length - 1, i + 1));

  const correctCount = answers.filter(a => a.revealed && a.isCorrect).length;
  const answeredCount = answers.filter(a => a.revealed).length;

  return (
    <Screen edges={['left','right']} padded={false}>
      {!showSummary ? (
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <View style={styles.scoreBox}>
                <Text style={styles.scoreText}>Score: {correctCount}/{samples.length} ({Math.round(samples.length ? (correctCount / samples.length) * 100 : 0)}%)</Text>
              </View>
            </View>
            <View style={styles.headerRight}>
              <Pressable onPress={() => setShowSummary(true)} style={({ pressed }) => [styles.endSmallBtn, pressed && { opacity: 0.9 }]}>
                <Text style={styles.endSmallText}>End Quiz</Text>
              </Pressable>
            </View>
          </View>
          {false && (
            <>
          <Text style={styles.meta}>Question {index + 1} of {samples.length}</Text>
          <Text style={styles.meta}>Answered: {answeredCount} • Correct: {correctCount}</Text>
          <Text style={styles.meta}>Difficulty: {difficulty} • Pool: {pool}</Text>
          <Text style={styles.meta}>Topics: {topics?.length ? topics.join(', ') : 'All'}</Text>
          {customOnly && <Text style={styles.meta}>Custom only: Yes (placeholder)</Text>}
          {(aiText || aiFile) && (
            <Text style={styles.meta}>AI source: {aiFile ? `File: ${aiFile.name}` : `Pasted text: ${aiText.length} chars`}</Text>
          )}
            </>
          )}

          <Card style={[{ marginTop: 12 }, styles.questionCard]}>
            <ScrollView
              nestedScrollEnabled
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 6 }}
              style={{ height: 568 }}
            >
              <Text style={styles.qIndex}>Question {index + 1}</Text>
              <Text style={styles.vignette}>{current?.vignette}</Text>
              <Text style={styles.question}>{current?.question}</Text>
              <View style={{ marginTop: 8 }}>
                {current?.options.map((opt, i) => {
                  const isSelected = currentAns.selected === i;
                  const isCorrectOpt = i === current.answerIndex;
                  const revealed = currentAns.revealed;
                  const textStyle = [
                    styles.option,
                    isSelected && styles.optionSelected,
                    revealed && isCorrectOpt && styles.optionCorrect,
                    revealed && isSelected && !isCorrectOpt && styles.optionWrong,
                  ];
                  const radioStyle = [
                    styles.radio,
                    isSelected && styles.radioOn,
                    revealed && isSelected && !isCorrectOpt && styles.radioWrong,
                    revealed && isCorrectOpt && styles.radioCorrect,
                  ];
                  return (
                    <Pressable key={i} onPress={() => selectOption(i)} disabled={revealed} style={({ pressed }) => [styles.optionRow, isSelected && styles.optionRowSelected, pressed && !revealed && { opacity: 0.9 }]}>
                      <View style={radioStyle} />
                      <Text style={[styles.optionText, ...textStyle]}>{String.fromCharCode(65 + i)}. {opt}</Text>
                    </Pressable>
                  );
                })}
              </View>
              {currentAns.revealed && (
                <>
                  <Text style={styles.explainerLabel}>Explanation</Text>
                  <Text style={styles.explainer}>{current?.explanation}</Text>
                </>
              )}
            </ScrollView>
          </Card>

          <View style={styles.actions}>
            <QuizNavButton
              label="Back"
              icon="arrow-back"
              disabled={index === 0}
              onPress={prevQ}
              style={styles.navBtnSlot}
            />
            <QuizSubmitButton
              label="Submit"
              onPress={submit}
              disabled={currentAns.selected == null || currentAns.revealed}
              style={styles.submitBtn}
            />
            <QuizNavButton
              label="Next"
              icon="arrow-forward"
              disabled={index === samples.length - 1}
              onPress={nextQ}
              style={styles.navBtnSlot}
            />
          </View>

          
        </ScrollView>
      ) : (
        <View style={styles.container}>
          <Text style={styles.title}>Summary</Text>
          <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false} nestedScrollEnabled>
          <Card style={{ marginTop: 12 }}>
            <Text style={styles.meta}>Total: {samples.length}</Text>
            <Text style={styles.meta}>Answered: {answeredCount}</Text>
            <Text style={styles.meta}>Correct: {correctCount}</Text>
            <Text style={styles.meta}>Incorrect: {answeredCount - correctCount}</Text>
          </Card>

          {samples.map((q, i) => {
            const a = answers[i] || {};
            return (
              <Card key={q.id || i} style={{ marginTop: 12 }}>
                <Text style={styles.qIndex}>Q{i + 1} {a?.isCorrect ? '✔️' : '❌'}</Text>
                <Text style={styles.vignette}>{q.vignette}</Text>
                <Text style={styles.question}>{q.question}</Text>
                {typeof a.selected === 'number' && (
                  <Text style={a.isCorrect ? styles.optionCorrect : styles.optionWrong}>
                    Your answer: {String.fromCharCode(65 + a.selected)}
                  </Text>
                )}
                <Text style={styles.optionCorrect}>Correct: {String.fromCharCode(65 + q.answerIndex)}</Text>
              </Card>
            );
          })}

          <Pressable onPress={() => navigation.navigate('MCQSetup')} style={({ pressed }) => [styles.startBtn, pressed && { opacity: 0.9 }]}>
            <Text style={styles.startText}>Start New Quiz</Text>
          </Pressable>
          </ScrollView>
        </View>
      )}
    </Screen>
  );
}

const COLORS = {
  text: '#0F172A',
};

const styles = StyleSheet.create({
  // header handled by HeaderBar
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 6,
    color: COLORS.text,
  },
  meta: { color: '#6B7280', marginBottom: 2 },
  qIndex: { color: '#6B7280', fontWeight: '700', marginBottom: 6 },
  vignette: { color: COLORS.text, marginBottom: 6, fontSize: 16, lineHeight: 22 },
  question: { color: COLORS.text, fontWeight: '700', fontSize: 16 },
  optionRow: { paddingVertical: 10 },
  option: { color: COLORS.text, fontSize: 16 },
  optionText: { flex: 1, flexShrink: 1 },
  optionSelected: { color: COLORS.text, fontWeight: '800' },
  optionCorrect: { color: '#047857', fontWeight: '800' },
  optionWrong: { color: '#B91C1C', fontWeight: '800' },
  explainerLabel: { marginTop: 10, fontWeight: '800', color: COLORS.text },
  explainer: { color: COLORS.text, marginTop: 4, fontSize: 16, lineHeight: 22 },
  actions: { flexDirection: 'row', gap: 20, marginTop: 16, alignItems: 'center', justifyContent: 'space-between' },
  navBtnSlot: { flexBasis: '24%', flexGrow: 0, flexShrink: 0 },
  submitBtn: { flexBasis: '40%', flexGrow: 0, flexShrink: 0, backgroundColor: PALETTE.teal2, borderRadius: 14, height: 56, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  submitBtnDisabled: { opacity: 0.5 },
  submitText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  endBtn: { marginTop: 12, backgroundColor: '#DB2777', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  endText: { color: '#fff', fontWeight: '800' },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLeft: { alignItems: 'flex-start', justifyContent: 'center' },
  headerRight: { alignItems: 'flex-end' },
  scoreText: { color: '#0B1220', fontWeight: '800', fontSize: 18 },
  endSmallBtn: { marginTop: 6, backgroundColor: '#E11D48', borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12, alignItems: 'center' },
  endSmallText: { color: '#fff', fontWeight: '800' },
  scoreBox: { minHeight: 36, justifyContent: 'center' },
  optionRow: { paddingVertical: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 10, borderRadius: 10, paddingHorizontal: 10 },
  optionRowSelected: { backgroundColor: mix(PALETTE.teal2, '#FFFFFF', 0.86) },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#CBD5E1', marginTop: 2 },
  radioOn: { backgroundColor: PALETTE.teal2, borderColor: PALETTE.teal2 },
  radioCorrect: { backgroundColor: '#047857', borderColor: '#047857' },
  radioWrong: { backgroundColor: '#B91C1C', borderColor: '#B91C1C' },
  startBtn: { marginTop: 12, backgroundColor: PALETTE.teal2, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  startText: { color: '#fff', fontWeight: '800' },
  beginBtn: { marginTop: 6, width:150, backgroundColor: PALETTE.teal2, borderRadius: 14, paddingVertical: 12, height: 56, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8 },
  questionCard: { height: 600 },
});
