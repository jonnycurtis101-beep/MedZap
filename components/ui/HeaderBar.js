import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';

export default function HeaderBar({ title, onBack, right, style, titleStyle }) {
  return (
    <View style={[styles.headerRow, style]}>
      <Pressable
        onPress={onBack}
        style={styles.backBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Ionicons name="arrow-back" size={24} color={PALETTE.text} />
      </Pressable>
      <Text style={[styles.headerTitle, titleStyle]}>{title}</Text>
      <View style={{ width: 24 }}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 8,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: PALETTE.text },
});

