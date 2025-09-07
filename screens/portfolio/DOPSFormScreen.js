// screens/DOPSFormScreen.js
import React, { useState, memo, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Switch, Alert } from 'react-native';
import Screen from '../../components/ui/Screen';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';
import BaseCard from '../../components/ui/Card';
import Chip from '../../components/ui/Chip';

const Section = ({ title }) => <Text style={styles.section}>{title}</Text>;
// Use shared Card with local spacing
const Card = ({ children, style }) => <BaseCard style={[styles.card, style]}>{children}</BaseCard>;
const Label = ({ children, style: s }) => <Text style={[styles.label, s]}>{children}</Text>;
const Small = ({ children }) => <Text style={styles.small}>{children}</Text>;

const TextBox = memo(function TextBox({ value, onChangeText, placeholder, multiline = true, minHeight = 100 }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={PALETTE.muted}
      style={[styles.input, multiline && styles.inputMultiline, { minHeight }]}
      multiline={multiline}
      textAlignVertical={multiline ? 'top' : 'auto'}
      autoCorrect={false}
      autoCapitalize="sentences"
    />
  );
});

// Domain scale per template
const DOMAIN_SCALE = [
  { key: 'DS', label: 'Under direct supervision/assistance' },
  { key: 'LS', label: 'With limited supervision/assistance' },
  { key: 'CU', label: 'Competent unsupervised + complications' },
  { key: 'NA', label: 'Not applicable' },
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

const DomainRow = memo(function DomainRow({ title, value, onChange }) {
  return (
    <Card>
      <Label>{title}</Label>
      <View style={styles.pillsRow}>
        {DOMAIN_SCALE.map(opt => (
          <Pill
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

// Overall independent practice scale
const OVERALL_SCALE = [
  { key: 'UNABLE', label: 'Unable to perform procedure' },
  { key: 'DIR',    label: 'Able under direct supervision' },
  { key: 'LAB',    label: 'Trained & competent in skills lab' }, // not equal to clinical competence
  { key: 'LIM',    label: 'Able with limited supervision' },
  { key: 'UNSUP',  label: 'Competent unsupervised + complications' },
];

const RadioRow = memo(function RadioRow({ title, value, onChange }) {
  return (
    <Card>
      <Label>{title}</Label>
      <View style={styles.pillsRow}>
        {OVERALL_SCALE.map(opt => (
          <Pill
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

export default function DOPSFormScreen() {
  // Trainee
  const [tName, setTName] = useState('');
  const [tGmc, setTGmc] = useState('');
  const [tYear, setTYear] = useState('');
  const [date, setDate] = useState('');

  // Assessor
  const [aName, setAName] = useState('');
  const [aEmail, setAEmail] = useState('');
  const [aReg, setAReg] = useState(''); // GMC/NMC/GDC
  const [aPosition, setAPosition] = useState('Consultant'); // free text with hint below
  const [aOther, setAOther] = useState('');

  // Context
  const [setting, setSetting] = useState(''); // A&E, ICU, In-patient, etc.
  const [procedure, setProcedure] = useState('');

  // Domains (10)
  const [dIndications, setDIndications] = useState(null);
  const [dConsent, setDConsent] = useState(null);
  const [dPreparation, setDPreparation] = useState(null);
  const [dAnalgesia, setDAnalgesia] = useState(null);
  const [dTechnical, setDTechnical] = useState(null);
  const [dAsepsis, setDAsepsis] = useState(null);
  const [dHelp, setDHelp] = useState(null);
  const [dPost, setDPost] = useState(null);
  const [dComms, setDComms] = useState(null);
  const [dProfessional, setDProfessional] = useState(null);

  // Overall independent practice + pass/fail
  const [overall, setOverall] = useState(null);
  const [passed, setPassed] = useState(true);

  // Narratives
  const [doneWell, setDoneWell] = useState('');
  const [improve, setImprove] = useState('');
  const [actions, setActions] = useState('');

  const onSubmit = useCallback(() => {
    Alert.alert('Saved (demo)', 'Submit is not connected yet.');
  }, []);

  return (
    <Screen edges={['left','right','bottom']} padded={false}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>DOPS — Direct Observation of Procedural Skills</Text>
        <Small>Summative • Routine procedure</Small>

        {/* Trainee */}
        <Section title="Trainee details" />
        <Card>
          <Label>Trainee’s name</Label>
          <TextInput
            value={tName}
            onChangeText={setTName}
            placeholder="e.g. Dr Jane Doe"
            placeholderTextColor={PALETTE.muted}
            style={styles.input}
            autoCapitalize="words"
          />
          <Label style={{ marginTop: 10 }}>Trainee’s GMC number</Label>
          <TextInput
            value={tGmc}
            onChangeText={setTGmc}
            placeholder="e.g. 7456789"
            placeholderTextColor={PALETTE.muted}
            style={styles.input}
            keyboardType="number-pad"
            autoCapitalize="none"
          />
          <Label style={{ marginTop: 10 }}>Trainee’s year</Label>
          <TextInput
            value={tYear}
            onChangeText={setTYear}
            placeholder="e.g. IMY2 / ST4"
            placeholderTextColor={PALETTE.muted}
            style={styles.input}
            autoCapitalize="characters"
          />
          <Label style={{ marginTop: 10 }}>Date of assessment</Label>
          <TextInput
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={PALETTE.muted}
            style={styles.input}
          />
        </Card>

        {/* Assessor */}
        <Section title="Assessor" />
        <Card>
          <Label>Assessor’s name</Label>
          <TextInput value={aName} onChangeText={setAName} placeholder="e.g. Dr A Smith" placeholderTextColor={PALETTE.muted} style={styles.input} autoCapitalize="words" />
          <Label style={{ marginTop: 10 }}>Assessor’s email</Label>
          <TextInput value={aEmail} onChangeText={setAEmail} placeholder="name@nhs.net" placeholderTextColor={PALETTE.muted} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
          <Label style={{ marginTop: 10 }}>Assessor’s registration number</Label>
          <TextInput value={aReg} onChangeText={setAReg} placeholder="e.g. GMC 1234567 / NMC / GDC" placeholderTextColor={PALETTE.muted} style={styles.input} autoCapitalize="characters" />
          <Label style={{ marginTop: 10 }}>Assessor’s position</Label>
          <TextInput value={aPosition} onChangeText={setAPosition} placeholder="Consultant / SAS / SpR / SHO / GP / Nurse / Other" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Small>If “Other”, please specify:</Small>
          <TextInput value={aOther} onChangeText={setAOther} placeholder="Enter role if Other" placeholderTextColor={PALETTE.muted} style={styles.input} />
        </Card>

        {/* Context */}
        <Section title="Context" />
        <Card>
          <Label>Clinical setting</Label>
          <TextInput value={setting} onChangeText={setSetting} placeholder="e.g. A&E, ICU, In-Patient" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop: 10 }}>Procedure</Label>
          <TextInput value={procedure} onChangeText={setProcedure} placeholder="e.g. Ascitic drain / Central line / ABG" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Small style={{ marginTop: 6 }}>Type of assessment: Summative • Type of procedure: Routine</Small>
        </Card>

        {/* Domain ratings */}
        <Section title="Performance domains" />
        <DomainRow title="Understands indications/anatomy/technique" value={dIndications} onChange={setDIndications} />
        <DomainRow title="Obtains informed consent" value={dConsent} onChange={setDConsent} />
        <DomainRow title="Appropriate preparation pre-procedure" value={dPreparation} onChange={setDPreparation} />
        <DomainRow title="Appropriate analgesia or safe sedation" value={dAnalgesia} onChange={setDAnalgesia} />
        <DomainRow title="Technical ability" value={dTechnical} onChange={setDTechnical} />
        <DomainRow title="Aseptic technique" value={dAsepsis} onChange={setDAsepsis} />
        <DomainRow title="Seeks help where appropriate" value={dHelp} onChange={setDHelp} />
        <DomainRow title="Post-procedure management" value={dPost} onChange={setDPost} />
        <DomainRow title="Communication skills" value={dComms} onChange={setDComms} />
        <DomainRow title="Consideration of patient / professionalism" value={dProfessional} onChange={setDProfessional} />

        {/* Overall independent practice */}
        <Section title="Overall level of independent practice" />
        <RadioRow title="Based on this observation, rate the level shown" value={overall} onChange={setOverall} />

        {/* Narratives */}
        <Section title="Feedback" />
        <Card>
          <Label>Which aspects were done well?</Label>
          <TextBox value={doneWell} onChangeText={setDoneWell} placeholder="Free text..." minHeight={80} />
        </Card>
        <Card>
          <Label>Suggested areas for improvement</Label>
          <TextBox value={improve} onChangeText={setImprove} placeholder="Free text..." minHeight={80} />
        </Card>
        <Card>
          <Label>Agreed action</Label>
          <TextBox value={actions} onChangeText={setActions} placeholder="Free text..." minHeight={80} />
        </Card>

        {/* Pass / Fail */}
        <Section title="Outcome" />
        <Card>
          <Label>Pass/Fail (summative)</Label>
          <View style={styles.switchRow}>
            <Switch
              value={passed}
              onValueChange={setPassed}
              trackColor={{ false: PALETTE.border, true: PALETTE.teal2 }}
              thumbColor="#fff"
            />
            <Text style={styles.small}>{passed ? 'Passed' : 'Failed'}</Text>
          </View>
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
  container: { padding: 20, backgroundColor: 'transparent' }, // no top padding needed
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

  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },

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
