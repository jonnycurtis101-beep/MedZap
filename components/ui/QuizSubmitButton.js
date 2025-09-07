import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';

export default function QuizSubmitButton({
  label = 'Submit',
  onPress,
  disabled,
  style,
  icon, // optional Ionicons name
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        style,
        pressed && { opacity: 0.9 },
        disabled && styles.disabled,
      ]}
      accessibilityRole="button"
    >
      {icon && <Ionicons name={icon} size={18} color="#fff" style={{ marginRight: 8 }} />}
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: PALETTE.teal2,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: { color: '#fff', fontWeight: '800' },
  disabled: { opacity: 0.5 },
});

