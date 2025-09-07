// screens/MiniCEXFormScreen.js
import React, { useState, memo, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Alert } from 'react-native';
import Screen from '../../components/ui/Screen';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';
import Chip from '../../components/ui/Chip';
import BaseCard from '../../components/ui/Card';

const Section = ({ title }) => <Text style={styles.section}>{title}</Text>;
// Use shared Card; keep spacing locally
const Card = ({ children, style }) => <BaseCard style={[styles.card, style]}>{children}</BaseCard>;
const Label = ({ children, style: s }) => <Text style={[styles.label, s]}>{children}</Text>;
const Small = ({ children }) => <Text style={styles.small}>{children}</Text>;

const TextBox = memo(function TextBox({ value, onChangeText, placeholder, minHeight = 100 }) {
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

// Overall competence levels (4 options per template)
const OVERALL_LEVELS = [
  { key: 'BELOW_FP', label: 'Below Foundation completion' },
  { key: 'FP_CT',    label: 'At end Foundation / early Core' },
  { key: 'CT_HT',    label: 'At end Core / early Higher' },
  { key: 'HT',       label: 'During Higher Training' },
];

const Pill = memo(function Pill({ selected, label, onPress }) {
  return (
    <Chip
      label={label}
      active={selected}
      onPress={onPress}
      style={styles.pill}
      textStyle={styles.pillText}
      activeStyle={{ backgroundColor: PALETTE.teal2, borderColor: PALETTE.teal2 }}
      activeTextStyle={{ color: '#0B1220' }}
    />
  );
});

export default function MiniCEXFormScreen() {
  // Trainee
  const [tName, setTName] = useState('');
  const [tGmc, setTGmc] = useState('');
  const [date, setDate] = useState('');

  // Assessor
  const [aName, setAName] = useState('');
  const [aEmail, setAEmail] = useState('');
  const [aReg, setAReg] = useState('');

  // Context
  const [setting, setSetting] = useState('');
  const [casesSummary, setCasesSummary] = useState('');

  // Domains (free-text feedback required)
  const [dConsultComms, setDConsultComms] = useState('');
  const [dExamination, setDExamination] = useState('');
  const [dJudgement, setDJudgement] = useState('');
  const [dOrganisation, setDOrganisation] = useState('');

  // Overall comments + rating
  const [overallComment, setOverallComment] = useState('');
  const [well, setWell] = useState('');
  const [improve, setImprove] = useState('');
  const [overallLevel, setOverallLevel] = useState(null);
  const [actionPlan, setActionPlan] = useState('');

  const onSubmit = useCallback(() => {
    Alert.alert('Saved (demo)', 'Submit is not connected yet.');
  }, []);

  return (
    <Screen edges={['left','right','bottom']} padded={false}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>mini-CEX — Mini Clinical Evaluation Exercise</Text>
        <Small>Supervised Learning Event • Core Medical Training</Small>

        {/* Trainee */}
        <Section title="Trainee details" />
        <Card>
          <Label>Trainee’s name</Label>
          <TextInput value={tName} onChangeText={setTName} placeholder="e.g. Dr Jane Doe" placeholderTextColor={PALETTE.muted} style={styles.input} autoCapitalize="words" />
          <Label style={{ marginTop: 10 }}>Trainee’s GMC number</Label>
          <TextInput value={tGmc} onChangeText={setTGmc} placeholder="e.g. 7456789" placeholderTextColor={PALETTE.muted} style={styles.input} keyboardType="number-pad" autoCapitalize="none" />
          <Label style={{ marginTop: 10 }}>Date of assessment</Label>
          <TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor={PALETTE.muted} style={styles.input} />
        </Card>

        {/* Assessor */}
        <Section title="Assessor" />
        <Card>
          <Label>Assessor’s name</Label>
          <TextInput value={aName} onChangeText={setAName} placeholder="e.g. Dr A Smith" placeholderTextColor={PALETTE.muted} style={styles.input} autoCapitalize="words" />
          <Label style={{ marginTop: 10 }}>Assessor’s email</Label>
          <TextInput value={aEmail} onChangeText={setAEmail} placeholder="name@nhs.net" placeholderTextColor={PALETTE.muted} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
          <Label style={{ marginTop: 10 }}>Assessor’s registration (GMC/NMC/GDC)</Label>
          <TextInput value={aReg} onChangeText={setAReg} placeholder="e.g. GMC 1234567" placeholderTextColor={PALETTE.muted} style={styles.input} autoCapitalize="characters" />
        </Card>

        {/* Context */}
        <Section title="Context" />
        <Card>
          <Label>Setting for the SLE</Label>
          <Small>e.g. acute admission, ward round, night shift</Small>
          <TextInput value={setting} onChangeText={setSetting} placeholder="Enter setting…" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop: 10 }}>Brief summary of case(s)</Label>
          <TextBox value={casesSummary} onChangeText={setCasesSummary} placeholder="Outline the patient(s) observed…" minHeight={80} />
        </Card>

        {/* Domains */}
        <Section title="Feedback by domain" />
        <Card>
          <Label>Consultation & communication skills</Label>
          <TextBox value={dConsultComms} onChangeText={setDConsultComms} placeholder="What went well and what to improve…" />
        </Card>
        <Card>
          <Label>Physical examination</Label>
          <TextBox value={dExamination} onChangeText={setDExamination} placeholder="What went well and what to improve…" />
        </Card>
        <Card>
          <Label>Clinical judgement</Label>
          <TextBox value={dJudgement} onChangeText={setDJudgement} placeholder="What went well and what to improve…" />
        </Card>
        <Card>
          <Label>Organisation / efficiency</Label>
          <TextBox value={dOrganisation} onChangeText={setDOrganisation} placeholder="What went well and what to improve…" />
        </Card>

        {/* Overall comments */}
        <Section title="Overall feedback" />
        <Card>
          <Label>Overall performance comment</Label>
          <TextBox value={overallComment} onChangeText={setOverallComment} placeholder="Free text…" minHeight={80} />
        </Card>
        <Card>
          <Label>What was done well</Label>
          <TextBox value={well} onChangeText={setWell} placeholder="Free text…" minHeight={80} />
        </Card>
        <Card>
          <Label>Suggested areas for development</Label>
          <TextBox value={improve} onChangeText={setImprove} placeholder="Free text…" minHeight={80} />
        </Card>

        {/* Overall competence rating */}
        <Section title="Overall competence level" />
        <Card>
          <Label>Based on this observation, rate the overall competence shown</Label>
          <View style={styles.pillsRow}>
            {OVERALL_LEVELS.map(opt => (
              <Pill
                key={opt.key}
                label={opt.label}
                selected={overallLevel === opt.key}
                onPress={() => setOverallLevel(opt.key)}
              />
            ))}
          </View>
        </Card>

        {/* Action plan */}
        <Section title="Agreed action plan" />
        <Card>
          <TextBox value={actionPlan} onChangeText={setActionPlan} placeholder="Actions, timelines, follow-up…" minHeight={80} />
        </Card>

        {/* Submit */}
        <Pressable style={styles.submit} onPress={onSubmit}>
          <Ionicons name="save-outline" size={18} color="#0B1220" />
          <Text style={styles.submitText}>Submit (inactive)</Text>
        </Pressable>

        <View style={{ height: 24 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: 'transparent' },
  title: { fontSize: 20, fontWeight: '800', color: PALETTE.text, marginBottom: 6 },
  section: { marginTop: 18, marginBottom: 8, fontSize: 14, fontWeight: '800', color: PALETTE.text },
  small: { color: PALETTE.muted, fontSize: 12, marginBottom: 8 },

  card: { marginBottom: 10 },
  label: { color: PALETTE.text, fontWeight: '700', marginBottom: 6 },

  input: {
    backgroundColor: PALETTE.card,
    color: PALETTE.text,
    borderWidth: 1,
    borderColor: PALETTE.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  inputMultiline: { minHeight: 100 },

  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: PALETTE.border,
    backgroundColor: PALETTE.card,
  },
  pillText: { color: PALETTE.text, fontWeight: '700', fontSize: 12 },

  submit: {
    marginTop: 16,
    alignSelf: 'stretch',
    backgroundColor: '#A7F3D0',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  submitText: { fontWeight: '800', color: '#0B1220' },
});
