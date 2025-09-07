import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, TextInput, Switch } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/ui/Screen';
import Card from '../../components/ui/Card';
import Chip from '../../components/ui/Chip';
import { QUIZ_BANK, getQuestionsFor } from '../../data/quizzes';
import { PALETTE } from '../../theme/colors';
import { SPECIALTIES } from '../../content/specialties';

// Derive list from shared textbook specialties; value is canonical key
const TOPICS = SPECIALTIES.map(s => ({ name: s.name, value: s.key || s.name }));

const DIFF = ['Easy','Medium','Difficult'];

export default function MCQSetupScreen({ navigation }) {
  const [count, setCount] = React.useState(20);
  const [diffIdx, setDiffIdx] = React.useState(1);
  const [pool, setPool] = React.useState('new');
  const [selected, setSelected] = React.useState(new Set());
  const [aiText, setAiText] = React.useState('');
  const [aiFile, setAiFile] = React.useState(null);
  const [customOnly, setCustomOnly] = React.useState(false);
  const [useDifficulty, setUseDifficulty] = React.useState(true);

  // Difficulty mapping for filtering
  const difficultyLabel = DIFF[diffIdx];
  const diffLevel = React.useMemo(() => useDifficulty ? ({ Easy: 1, Medium: 2, Difficult: 3 })[difficultyLabel] : undefined, [difficultyLabel, useDifficulty]);

  // Dynamically compute how many questions are available based on selection
  const maxAvailable = React.useMemo(() => {
    if (customOnly) return 100; // AI-only count is unknown; allow generous cap
    const specialties = selected.size ? Array.from(selected) : Object.keys(QUIZ_BANK);
    let total = 0;
    for (const s of specialties) {
      const list = getQuestionsFor(s) || [];
      total += typeof diffLevel === 'number' ? list.filter((q) => q.difficulty === diffLevel).length : list.length;
    }
    return Math.max(1, total);
  }, [selected, diffLevel, customOnly]);

  // Clamp current count to available range when dependencies change
  React.useEffect(() => {
    setCount((prev) => {
      const next = Math.max(1, Math.min(prev, maxAvailable));
      return next;
    });
  }, [maxAvailable]);

  const toggleTopic = (t) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(t) ? next.delete(t) : next.add(t);
      return next;
    });
  };

  const begin = () => {
    navigation.navigate('MCQQuiz', {
      numQuestions: count,
      difficulty: useDifficulty ? DIFF[diffIdx] : undefined,
      topics: customOnly ? [] : Array.from(selected),
      pool: customOnly ? 'custom' : pool,
      aiText: aiText?.trim() || undefined,
      aiFile: aiFile || undefined,
      customOnly,
    });
  };

  const pickFile = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: [
          'text/plain',
          'application/pdf',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'application/msword',
        ],
        multiple: false,
        copyToCacheDirectory: true,
      });
      if (res.type === 'cancel') return;
      // Normalize shape across SDK versions
      const file = Array.isArray(res) ? res[0] : res;
      setAiFile({ name: file.name, size: file.size, mimeType: file.mimeType, uri: file.uri });
    } catch (e) {
      console.warn('Document pick failed', e);
    }
  };

  return (
    // Exclude top and bottom to avoid gaps under header/tab bar
    <Screen edges={['left','right']} padded={false}>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, backgroundColor: 'transparent' }}
      >
        {/* Number of questions */}
        <Card style={styles.block}>
          <View style={styles.rowBetween}>
            <Text style={styles.blockTitle}>How many questions?</Text>
            <Text style={styles.value}>{count}</Text>
          </View>
          <Slider
            value={count}
            onValueChange={setCount}
            minimumValue={1}
            maximumValue={maxAvailable}
            step={1}
            minimumTrackTintColor={PALETTE.teal2}
            maximumTrackTintColor={COLORS.border}
            thumbTintColor={PALETTE.teal2}
          />
          <View style={styles.sliderLabels}>
            <Text style={styles.muted}>1</Text>
            <Text style={styles.muted}>{maxAvailable}</Text>
          </View>
        </Card>

        {/* Select difficulty */}
        <Card style={styles.block}>
          <View style={styles.rowBetween}>
            <Text style={styles.blockTitle}>Select difficulty</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={[styles.muted, { marginRight: 4 }]}>{useDifficulty ? difficultyLabel : 'Off'}</Text>
              <Switch
                value={useDifficulty}
                onValueChange={setUseDifficulty}
                trackColor={{ false: '#D1D5DB', true: '#99F6E4' }}
                thumbColor={useDifficulty ? PALETTE.teal2 : '#F4F4F5'}
              />
            </View>
          </View>
          <Slider
            value={diffIdx}
            onValueChange={v => setDiffIdx(Math.round(v))}
            minimumValue={0}
            maximumValue={2}
            step={1}
            disabled={!useDifficulty}
            minimumTrackTintColor={PALETTE.teal2}
            maximumTrackTintColor={COLORS.border}
            thumbTintColor={PALETTE.teal2}
          />
          <View style={styles.sliderLabels}>
            <Text style={[styles.muted, !useDifficulty && { opacity: 0.5 }]}>Easy</Text>
            <Text style={[styles.muted, !useDifficulty && { opacity: 0.5 }]}>Medium</Text>
            <Text style={[styles.muted, !useDifficulty && { opacity: 0.5 }]}>Difficult</Text>
          </View>
        </Card>

        {/* Pool */}
        <Card style={styles.block}>
          <Text style={styles.blockTitle}>Question pool</Text>
          <View style={styles.chipsRow}>
            <Chip label="New"        active={pool==='new'}       onPress={() => setPool('new')} />
            <Chip label="Incorrect"  active={pool==='incorrect'} onPress={() => setPool('incorrect')} />
            <Chip label="All"        active={pool==='all'}       onPress={() => setPool('all')} />
          </View>
        </Card>

        {/* Topics */}
        <Card style={styles.block}>
          <View style={styles.rowBetween}>
            <Text style={styles.blockTitle}>Focus topics (optional)</Text>
            <Pressable onPress={() => setSelected(new Set())}>
              <Text style={styles.clear}>Clear</Text>
            </Pressable>
          </View>
          <View style={styles.topicWrap}>
            {TOPICS.map(t => (
              <Chip
                key={t.value}
                label={t.name}
                active={selected.has(t.value)}
                onPress={() => toggleTopic(t.value)}
                style={styles.topic}
                textStyle={styles.topicText}
              />
            ))}
          </View>
        </Card>

        {/* AI quiz */}
        <Card style={styles.block}>
          <View style={styles.rowBetween}>
            <Text style={styles.blockTitle}>AI quiz</Text>
          </View>
          <View style={[styles.rowBetween, { marginBottom: 8 }]}>
            <Text style={{ color: COLORS.text, fontWeight: '700' }}>Custom only</Text>
            <Switch
              value={customOnly}
              onValueChange={setCustomOnly}
              trackColor={{ false: '#D1D5DB', true: '#99F6E4' }}
              thumbColor={customOnly ? PALETTE.teal2 : '#F4F4F5'}
            />
          </View>
          <View style={styles.actionRow}>
            <Pressable onPress={pickFile} style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.9 }]}>
              <Ionicons name="document-text-outline" size={18} color={COLORS.text} />
              <Text style={styles.actionText}>Upload file</Text>
            </Pressable>
          </View>
          {aiFile && (
            <Text style={styles.aiStatus}>
              Selected file: {aiFile.name} {aiFile.size ? `(${Math.round(aiFile.size/1024)} KB)` : ''}
            </Text>
          )}
          <Text style={[styles.muted, { marginTop: 10 }]}>Or paste text below</Text>
          <TextInput
            placeholder="Paste notes, guidelines, or lecture text here"
            placeholderTextColor={COLORS.textMuted}
            multiline
            value={aiText}
            onChangeText={setAiText}
            style={styles.textArea}
          />
          {!!aiText?.length && (
            <Text style={styles.aiStatus}>{aiText.length} characters pasted</Text>
          )}
        </Card>

        {/* Begin */}
        <Pressable onPress={begin} style={({ pressed }) => [styles.beginBtn, pressed && { opacity: 0.9 }]}>
          <Ionicons name="play" size={18} color="#fff" />
          <Text style={styles.beginText}>Begin Quiz</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

// Using shared Chip component

const COLORS = {
  primary: '#4F46E5',
  text: '#0F172A',
  textMuted: '#64748B',
  card: '#FFFFFF',
  border: '#E2E8F0',
};

const styles = StyleSheet.create({
  // No extra top/bottom spacing so content hugs header/tab bar
  container: { paddingTop: 16, paddingHorizontal: 20, paddingBottom: 20, backgroundColor: 'transparent' },

  block: { marginBottom: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  blockTitle: { fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  value: { fontWeight: '800', color: COLORS.text },

  sliderLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  muted: { color: COLORS.textMuted, fontSize: 12 },

  chipsRow: { flexDirection: 'row', gap: 8 },
  topicWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  topic: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: COLORS.card },
  topicText: { color: COLORS.text, fontWeight: '600', fontSize: 12 },

  beginBtn: { marginTop: 6, backgroundColor: PALETTE.teal2, borderRadius: 14, paddingVertical: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8, width: '80%', alignSelf: 'center' },
  beginText: { color: '#fff', fontWeight: '800' },

  clear: { color: '#2563EB', fontWeight: '700' },
  actionRow: { flexDirection: 'row', gap: 8 },
  actionBtn: { backgroundColor: '#F3F4F6', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: COLORS.border, flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionText: { color: COLORS.text, fontWeight: '700' },
  textArea: { marginTop: 8, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.card, borderRadius: 12, padding: 12, minHeight: 120, color: COLORS.text, textAlignVertical: 'top' },
  aiStatus: { marginTop: 8, color: COLORS.textMuted, fontSize: 12 },
});
