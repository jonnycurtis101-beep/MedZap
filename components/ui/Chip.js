import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { PALETTE } from '../../theme/colors';

export default function Chip({
  label,
  active,
  onPress,
  style,
  textStyle,
  activeStyle,
  activeTextStyle,
}) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, style, active && (activeStyle || styles.chipActive)]}>
      <Text style={[styles.chipText, textStyle, active && (activeTextStyle || styles.chipTextActive)]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: PALETTE.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: PALETTE.card,
  },
  chipActive: { backgroundColor: '#EEF2FF', borderColor: '#C7D2FE' },
  chipText: { color: PALETTE.text, fontWeight: '700', fontSize: 12 },
  chipTextActive: { color: '#3730A3' },
});
