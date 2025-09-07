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

export default function ReflectionFormScreen() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState(''); // per template categories
  const [learned, setLearned] = useState('');
  const [influence, setInfluence] = useState('');
  const [nextSteps, setNextSteps] = useState('');

  const onSubmit = useCallback(() => {
    Alert.alert('Saved (demo)', 'Submit is not connected yet.');
  }, []);

  return (
    <Screen edges={['left','right','bottom']} padded={false}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Reflection</Text>
        <Small>Do not include patient identifiable information.</Small>

        <Section title="Event/Activity" />
        <Card>
          <Label>Title & brief description</Label>
          <TextInput value={title} onChangeText={setTitle} placeholder="e.g. Ward safety incident; grand round teaching" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop:10 }}>Date(s)</Label>
          <TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor={PALETTE.muted} style={styles.input} />
          <Label style={{ marginTop:10 }}>Category</Label>
          <TextInput value={category} onChangeText={setCategory} placeholder="Keeping up to date / QI / Feedback / Significant event…" placeholderTextColor={PALETTE.muted} style={styles.input} />
        </Card>

        <Section title="What have you learned?" />
        <Card>
          <TextBox value={learned} onChangeText={setLearned} placeholder="Knowledge/skills/behaviours gained; map to GMP domains where relevant…" />
        </Card>

        <Section title="How has this influenced your practice?" />
        <Card>
          <TextBox value={influence} onChangeText={setInfluence} placeholder="Changes to behaviour, patient safety impact, team/process changes…" />
        </Card>

        <Section title="Next steps" />
        <Card>
          <TextBox value={nextSteps} onChangeText={setNextSteps} placeholder="SMART objectives; further learning; team/department changes…" />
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
