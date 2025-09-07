import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE, mix } from '../../theme/colors';   // fixed path

const CHIP_BG = mix(PALETTE.teal2, '#FFFFFF', 0.86);
const CHIP_FG = PALETTE.teal2;

export default function Stat({ icon, label, value }) {
  return (
    <View style={styles.stat}>
      <View style={styles.statChip}>
        <Ionicons name={`${icon}-outline`} size={14} color={CHIP_FG} />
        <Text style={styles.statChipText}>{label}</Text>
      </View>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { alignItems: 'center', gap: 6 },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CHIP_BG,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statChipText: { color: CHIP_FG, fontSize: 12, fontWeight: '700' },
  statValue: { color: PALETTE.text, fontWeight: '800', textAlign: 'center' },
});
