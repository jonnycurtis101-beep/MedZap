import React, { useState, memo, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Alert } from 'react-native';
import Screen from '../../components/ui/Screen';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';
import BaseCard from '../../components/ui/Card';

const Section = ({ title }) => <Text style={styles.section}>{title}</Text>;
// Use shared Card; keep spacing locally
const Card = ({ children, style }) => <BaseCard style={[styles.card, style]}>{children}</BaseCard>;
const Label = ({ children }) => <Text style={styles.label}>{children}</Text>;
const Small = ({ children }) => <Text style={styles.small}>{children}</Text>;

const TextBox = memo(function TextBox({ value, onChangeText, placeholder, minHeight = 120 }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={PALETTE.muted}
      style={[styles.input, styles.inputMultiline, { minHeight }]}
      multiline
      textAlignVertical="top"
      autoCorrect={false}
      autoCapitalize="sentences"
    />
  );
});

export default function InterestingCaseFormScreen() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [presentation, setPresentation] = useState('');
  const [exam, setExam] = useState('');
  const [investigations, setInvestigations] = useState('');
  const [differentials, setDifferentials] = useState('');
  const [management, setManagement] = useState('');
  const [outcome, setOutcome] = useState('');
  const [learningPoints, setLearningPoints] = useState('');
  const [reflection, setReflection] = useState('');
  const [references, setReferences] = useState('');

  const onSubmit = useCallback(() => {
    Alert.alert('Saved (demo)', 'Submit is not connected yet.');
  }, []);

  return (
    <Screen edges={['left','right','bottom']} padded={false}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Interesting Case</Text>
        <Small>De-identify completely. No dates of birth, NHS numbers, postcodes, or unique identifiers.</Small>

        <Section title="Basics" />
        <Card>
          <Label>Title</Label>
          <TextInput value={title} onChangeText={setTitle} placeholder="e.g. Recurrent pancreatitis in a young adult" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop:10 }}>Date of encounter</Label>
          <TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop:10 }}>Setting</Label>
          <TextInput value={location} onChangeText={setLocation} placeholder="e.g. AMU / Outpatients / Endoscopy" placeholderTextColor={PALETTE.muted} style={styles.input} />
        </Card>

        <Section title="Clinical summary" />
        <Card>
          <Label>Presenting complaint & history</Label>
          <TextBox value={presentation} onChangeText={setPresentation} placeholder="Key symptoms, timeline, red flags…" />
        </Card>
        <Card>
          <Label>Examination</Label>
          <TextBox value={exam} onChangeText={setExam} placeholder="Pertinent positives/negatives…" />
        </Card>
        <Card>
          <Label>Investigations</Label>
          <TextBox value={investigations} onChangeText={setInvestigations} placeholder="Bloods, imaging, endoscopy, other tests…" />
        </Card>
        <Card>
          <Label>Differential diagnoses</Label>
          <TextBox value={differentials} onChangeText={setDifferentials} placeholder="Ranked list with brief justification…" />
        </Card>
        <Card>
          <Label>Management plan</Label>
          <TextBox value={management} onChangeText={setManagement} placeholder="Immediate actions, MDT, longer-term plan…" />
        </Card>
        <Card>
          <Label>Outcome / Follow-up</Label>
          <TextBox value={outcome} onChangeText={setOutcome} placeholder="Clinical course, discharge plan, learning…" />
        </Card>

        <Section title="Learning & reflection" />
        <Card>
          <Label>Key learning points</Label>
          <TextBox value={learningPoints} onChangeText={setLearningPoints} placeholder="Bullet-like, high-yield points…" />
        </Card>
        <Card>
          <Label>Reflection</Label>
          <TextBox value={reflection} onChangeText={setReflection} placeholder="What would you do differently? Systems/practice changes?" />
        </Card>
        <Card>
          <Label>References / guidelines</Label>
          <TextBox value={references} onChangeText={setReferences} placeholder="Cite key guidelines/evidence used…" />
        </Card>

        <Pressable style={styles.submit} onPress={onSubmit}>
          <Ionicons name="save-outline" size={18} color="#0B1220" />
          <Text style={styles.submitText}>Submit (inactive)</Text>
        </Pressable>
        <View style={{ height:24 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { padding:20, backgroundColor:'transparent' },
  title: { fontSize:20, fontWeight:'800', color:PALETTE.text, marginBottom:6 },
  section: { marginTop:18, marginBottom:8, fontSize:14, fontWeight:'800', color:PALETTE.text },
  small: { color:PALETTE.muted, fontSize:12, marginBottom:8 },
  card: { marginBottom:10 },
  label: { color:PALETTE.text, fontWeight:'700', marginBottom:6 },
  input: { backgroundColor:PALETTE.card, color:PALETTE.text, borderWidth:1, borderColor:PALETTE.border, borderRadius:10, paddingHorizontal:10, paddingVertical:10 },
  inputMultiline: { minHeight:120 },
  submit: { marginTop:16, alignSelf:'stretch', backgroundColor:'#A7F3D0', borderRadius:14, paddingVertical:12, paddingHorizontal:14, flexDirection:'row', gap:8, alignItems:'center', justifyContent:'center', borderWidth:1, borderColor:PALETTE.border },
  submitText: { fontWeight:'800', color:'#0B1220' },
});
