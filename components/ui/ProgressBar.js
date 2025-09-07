import React from 'react';
import { View, StyleSheet } from 'react-native';
import { PALETTE } from '../../theme/colors';

export default function ProgressBar({ value = 0, color = PALETTE.mint, trackColor = PALETTE.border, height = 10, style }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <View style={[styles.track, { backgroundColor: trackColor, height, borderRadius: height / 2 }, style]}>
      <View style={[styles.fill, { width: `${clamped}%`, backgroundColor: color, height, borderRadius: height / 2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    overflow: 'hidden',
  },
  fill: {},
});

