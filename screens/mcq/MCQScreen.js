import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
 
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';

export default function MCQScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MCQs</Text>
      <Text style={styles.sub}>Start a quick quiz or browse categories.</Text>
      <Pressable
        onPress={() => navigation.navigate('MCQSetup')}
        style={({ pressed }) => [styles.primaryButton, pressed && { opacity: 0.9 }]}
      >
        <Ionicons name="flash" size={18} color="#fff" />
        <Text style={styles.primaryText}>Start Questions</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'transparent', // ← let the gradient show through
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 26, fontWeight: '800', color: PALETTE.text },
  sub: { marginTop: 8, color: PALETTE.muted, fontSize: 14 },
  primaryButton: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: PALETTE.teal2,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
  },
  primaryText: { color: '#fff', fontWeight: '700' },
});
