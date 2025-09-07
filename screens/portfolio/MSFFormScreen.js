import React, { useState, memo, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Alert } from 'react-native';
import Screen from '../../components/ui/Screen';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';
import BaseCard from '../../components/ui/Card';
import Chip from '../../components/ui/Chip';

const Section = ({ title }) => <Text style={styles.section}>{title}</Text>;
// Use shared Card; keep spacing locally
const Card = ({ children, style }) => <BaseCard style={[styles.card, style]}>{children}</BaseCard>;
const Label = ({ children }) => <Text style={styles.label}>{children}</Text>;
const Small = ({ children }) => <Text style={styles.small}>{children}</Text>;
const Row = ({ children }) => <View style={{ marginTop:8 }}>{children}</View>;

const SCALE = [
  'Well below expectations',
  'Below expectations',
  'Borderline',
  'Meets expectations',
  'Above expectations',
  'Well above expectations',
  'Unable to comment',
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

function ScaleRow({ title, value, onChange }) {
  return (
    <Card>
      <Label>{title}</Label>
      <View style={styles.pillsRow}>
        {SCALE.map(s => (
          <Pill key={s} label={s} selected={value === s} onPress={() => onChange(s)} />
        ))}
      </View>
      <TextInput placeholder="Comments…" placeholderTextColor={PALETTE.muted} style={[styles.input, styles.inputMultiline, { marginTop:8, minHeight:80 }]} multiline />
    </Card>
  );
}

export default function MSFFormScreen() {
  const [tName, setTName] = useState('');
  const [tGmc, setTGmc] = useState('');
  const [tYear, setTYear] = useState('');
  const [aName, setAName] = useState('');
  const [aEmail, setAEmail] = useState('');
  const [aReg, setAReg] = useState('');
  const [aPos, setAPos] = useState('');

  const [commPatients, setCommPatients] = useState('');
  const [commHCPs, setCommHCPs] = useState('');
  const [attPatients, setAttPatients] = useState('');
  const [attStaff, setAttStaff] = useState('');
  const [teamPlayer, setTeamPlayer] = useState('');
  const [reliability, setReliability] = useState('');
  const [leadership, setLeadership] = useState('');
  const [overall, setOverall] = useState('');

  const [concerns, setConcerns] = useState('');
  const [good, setGood] = useState('');
  const [focus, setFocus] = useState('');

  const onSubmit = useCallback(() => {
    Alert.alert('Saved (demo)', 'Submit is not connected yet.');
  }, []);

  return (
    <Screen edges={['left','right','bottom']} padded={false}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>MSF — Multi-Source Feedback</Text>
        <Small>To be completed by colleagues; avoid patient identifiers.</Small>

        <Section title="Details" />
        <Card>
          <Label>Trainee’s name</Label>
          <TextInput value={tName} onChangeText={setTName} placeholder="e.g. Dr Jane Doe" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop:10 }}>Trainee’s GMC</Label>
          <TextInput value={tGmc} onChangeText={setTGmc} placeholder="e.g. 7456789" placeholderTextColor={PALETTE.muted} style={styles.input} keyboardType="number-pad" />
          <Label style={{ marginTop:10 }}>Trainee’s Year</Label>
          <TextInput value={tYear} onChangeText={setTYear} placeholder="e.g. IMY2 / ST4" placeholderTextColor={PALETTE.muted} style={styles.input} />
        </Card>

        <Section title="Assessor" />
        <Card>
          <Label>Name</Label>
          <TextInput value={aName} onChangeText={setAName} placeholder="e.g. Dr A Smith" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop:10 }}>Email</Label>
          <TextInput value={aEmail} onChangeText={setAEmail} placeholder="name@nhs.net" placeholderTextColor={PALETTE.muted} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
          <Label style={{ marginTop:10 }}>Registration number</Label>
          <TextInput value={aReg} onChangeText={setAReg} placeholder="GMC / NMC / GDC" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop:10 }}>Position</Label>
          <TextInput value={aPos} onChangeText={setAPos} placeholder="Consultant / SAS / SpR / SHO / GP / Nurse / Other" placeholderTextColor={PALETTE.muted} style={styles.input} />
        </Card>

        <Section title="Ratings" />
        <ScaleRow title="Communication with patients & families" value={commPatients} onChange={setCommPatients} />
        <ScaleRow title="Communication with healthcare professionals" value={commHCPs} onChange={setCommHCPs} />
        <ScaleRow title="Attitude to patients (respect, confidentiality)" value={attPatients} onChange={setAttPatients} />
        <ScaleRow title="Attitude to staff (respect, valuing team)" value={attStaff} onChange={setAttStaff} />
        <ScaleRow title="Team player skills (supportive, responsible)" value={teamPlayer} onChange={setTeamPlayer} />
        <ScaleRow title="Reliability & punctuality" value={reliability} onChange={setReliability} />
        <ScaleRow title="Leadership (responsibility for actions/team)" value={leadership} onChange={setLeadership} />
        <ScaleRow title="Overall professional competence" value={overall} onChange={setOverall} />

        <Section title="Comments" />
        <Card>
          <Label>Honesty & Integrity — any concerns?</Label>
          <TextInput value={concerns} onChangeText={setConcerns} placeholder="Yes/No + brief details if yes…" placeholderTextColor={PALETTE.muted} style={[styles.input, styles.inputMultiline, { minHeight:80 }]} multiline />
          <Label style={{ marginTop:10 }}>Anything especially good?</Label>
          <TextInput value={good} onChangeText={setGood} placeholder="Free text…" placeholderTextColor={PALETTE.muted} style={[styles.input, styles.inputMultiline, { minHeight:80 }]} multiline />
          <Label style={{ marginTop:10 }}>Behaviours to focus on for development</Label>
          <TextInput value={focus} onChangeText={setFocus} placeholder="Free text…" placeholderTextColor={PALETTE.muted} style={[styles.input, styles.inputMultiline, { minHeight:80 }]} multiline />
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
  inputMultiline: { minHeight:100 },
  pillsRow: { flexDirection:'row', flexWrap:'wrap', gap:8, marginTop:6 },
  pill: { paddingHorizontal:10, paddingVertical:8, borderRadius:999, borderWidth:1, borderColor:PALETTE.border, backgroundColor:PALETTE.card },
  pillText: { color:PALETTE.text, fontWeight:'700', fontSize:12 },
  submit: { marginTop:16, alignSelf:'stretch', backgroundColor:'#A7F3D0', borderRadius:14, paddingVertical:12, paddingHorizontal:14, flexDirection:'row', gap:8, alignItems:'center', justifyContent:'center', borderWidth:1, borderColor:PALETTE.border },
  submitText: { fontWeight:'800', color:'#0B1220' },
});
