// screens/ACATFormScreen.js
import React, { useState, memo, useCallback } from 'react';
import {
  View, Text, StyleSheet, TextInput, ScrollView, Pressable, Switch, Alert,
} from 'react-native';
import Screen from '../../components/ui/Screen';
import BaseCard from '../../components/ui/Card';
import Chip from '../../components/ui/Chip';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors'; // ✅ correct relative path from /screens

const Section = ({ title }) => <Text style={styles.section}>{title}</Text>;
// Use shared Card; keep spacing locally
const Card = ({ children, style }) => <BaseCard style={[styles.card, style]}>{children}</BaseCard>;
const Label = ({ children }) => <Text style={styles.label}>{children}</Text>;
const Small = ({ children }) => <Text style={styles.small}>{children}</Text>;

const TextBox = memo(function TextBox({ value, onChangeText, placeholder, multiline = true }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={PALETTE.muted}
      style={[styles.input, multiline && styles.inputMultiline]}
      multiline={multiline}
      textAlignVertical={multiline ? 'top' : 'auto'}
      autoCorrect={false}
      autoCapitalize="sentences"
    />
  );
});

const Field = ({ label, value, onChangeText, placeholder, keyboardType = 'default' }) => (
  <Card>
    <Label>{label}</Label>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={PALETTE.muted}
      style={styles.input}
      autoCorrect={false}
      autoCapitalize="none"
      keyboardType={keyboardType}
    />
  </Card>
);

// Ratings
const RATING_OPTS = [
  { key: 'UC', label: 'Unable' },
  { key: 'BE', label: 'Below' },
  { key: 'ME', label: 'Meets' },
  { key: 'AB', label: 'Above' },
];

const RatingPill = memo(function RatingPill({ selected, label, onPress }) {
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

const RatingRow = memo(function RatingRow({ title, value, onChange }) {
  return (
    <Card>
      <Label>{title}</Label>
      <View style={styles.pillsRow}>
        {RATING_OPTS.map(opt => (
          <RatingPill
            key={opt.key}
            label={opt.label}
            selected={value === opt.key}
            onPress={() => onChange(opt.key)}
          />
        ))}
      </View>
    </Card>
  );
});

export default function ACATFormScreen() {
  // Trainee
  const [tName, setTName] = useState('');
  const [tGmc, setTGmc] = useState('');
  const [tProgramme, setTProgramme] = useState('');
  const [tPost, setTPost] = useState('');
  const [date, setDate] = useState('');

  // Assessor (top)
  const [assessorName, setAssessorName] = useState('');
  const [assessorEmail, setAssessorEmail] = useState('');
  const [isConsultant, setIsConsultant] = useState(false);

  // Context
  const [assessHow, setAssessHow] = useState('');
  const [patientsSummary, setPatientsSummary] = useState('');

  // Narratives
  const [doneWell, setDoneWell] = useState('');
  const [devAreas, setDevAreas] = useState('');

  // Ratings
  const [rClinicalAssessment, setRClinicalAssessment] = useState(null);
  const [rRecords, setRRecords] = useState(null);
  const [rInvestigations, setRInvestigations] = useState(null);
  const [rCriticallyIll, setRCriticallyIll] = useState(null);
  const [rTime, setRTime] = useState(null);
  const [rTeamwork, setRTeamwork] = useState(null);
  const [rLeadership, setRLeadership] = useState(null);
  const [rHandover, setRHandover] = useState(null);
  const [rOverall, setROverall] = useState(null);

  // Trainee comments
  const [traineeComments, setTraineeComments] = useState('');

  const onSubmit = useCallback(() => {
    Alert.alert('Saved (demo)', 'Submit is not connected yet.');
  }, []);

  return (
    <Screen edges={['left','right','bottom']} padded={false}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>ACAT — Acute Care Assessment (2020)</Text>
        <Small>Use to assess performance during the acute take. Valid ACAT generally requires ≥5 patients seen.</Small>

        {/* Trainee */}
        <Section title="Trainee details" />
        <Field label="Trainee name" value={tName} onChangeText={setTName} placeholder="e.g. Dr Jane Doe" />
        <Field label="GMC number" value={tGmc} onChangeText={setTGmc} placeholder="e.g. 7456789" keyboardType="number-pad" />
        <Field label="Training programme" value={tProgramme} onChangeText={setTProgramme} placeholder="e.g. IMT2" />
        <Field label="Post / Grade" value={tPost} onChangeText={setTPost} placeholder="e.g. AMU / IMY2" />
        <Field label="Date of assessment" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />

        {/* Assessor (top) */}
        <Section title="Assessor" />
        <Field label="Assessor name" value={assessorName} onChangeText={setAssessorName} placeholder="e.g. Dr A Smith" />
        <Field label="Assessor email" value={assessorEmail} onChangeText={setAssessorEmail} placeholder="name@nhs.net" keyboardType="email-address" />
        <Card>
          <Label>Completing as a consultant?</Label>
          <View style={styles.switchRow}>
            <Switch
              value={isConsultant}
              onValueChange={setIsConsultant}
              trackColor={{ false: PALETTE.border, true: PALETTE.teal2 }}
              thumbColor="#fff"
            />
            <Text style={styles.small}>{isConsultant ? 'Yes' : 'No'}</Text>
          </View>
        </Card>

        {/* Context */}
        <Section title="Assessment context" />
        <Card>
          <Label>How was the trainee’s work assessed?</Label>
          <Small>e.g. direct observation, PTWR, downstream ward round</Small>
          <TextBox value={assessHow} onChangeText={setAssessHow} placeholder="Describe the context and your involvement..." />
        </Card>
        <Card>
          <Label>Short summary of patients seen</Label>
          <Small>At least 5 patients for a valid ACAT</Small>
          <TextBox value={patientsSummary} onChangeText={setPatientsSummary} placeholder="Key cases / issues encountered..." />
        </Card>

        {/* What went well */}
        <Section title="What went well?" />
        <Card>
          <Small>Consider: assessment, reasoning, plans, liaison, patient-centred care, deteriorating patient, resus, DNACPR/consent.</Small>
          <TextBox value={doneWell} onChangeText={setDoneWell} placeholder="Free text..." />
        </Card>

        {/* Areas for development */}
        <Section title="Areas for development" />
        <Card>
          <Small>Consider: breadth, prioritisation, reviews, documentation, communication, leadership of take, handover.</Small>
          <TextBox value={devAreas} onChangeText={setDevAreas} placeholder="Free text..." />
        </Card>

        {/* Ratings */}
        <Section title="Performance ratings" />
        <RatingRow title="Clinical assessment" value={rClinicalAssessment} onChange={setRClinicalAssessment} />
        <RatingRow title="Medical records / documentation" value={rRecords} onChange={setRRecords} />
        <RatingRow title="Use of investigations / referrals" value={rInvestigations} onChange={setRInvestigations} />
        <RatingRow title="Management of the critically ill" value={rCriticallyIll} onChange={setRCriticallyIll} />
        <RatingRow title="Time management" value={rTime} onChange={setRTime} />
        <RatingRow title="Teamworking / managing the take" value={rTeamwork} onChange={setRTeamwork} />
        <RatingRow title="Clinical leadership" value={rLeadership} onChange={setRLeadership} />
        <RatingRow title="Handover" value={rHandover} onChange={setRHandover} />
        <RatingRow title="Overall clinical judgement" value={rOverall} onChange={setROverall} />

        {/* Trainee comments */}
        <Section title="Trainee comments" />
        <Card>
          <TextBox value={traineeComments} onChangeText={setTraineeComments} placeholder="Trainee reflection/comments..." />
        </Card>

        {/* Assessor sign-off (bottom) */}
        <Section title="Assessor sign-off" />
        <Card>
          <Label>Assessor name</Label>
          <TextInput
            value={assessorName}
            onChangeText={setAssessorName}
            placeholder="e.g. Dr A Smith"
            placeholderTextColor={PALETTE.muted}
            style={styles.input}
            autoCapitalize="words"
          />
          <Label style={{ marginTop: 10 }}>Assessor email</Label>
          <TextInput
            value={assessorEmail}
            onChangeText={setAssessorEmail}
            placeholder="name@nhs.net"
            placeholderTextColor={PALETTE.muted}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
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

  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },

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
