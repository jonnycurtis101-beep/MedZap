import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function QuizNavButton({ label, icon, onPress, disabled, style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        disabled && styles.btnDisabled,
        pressed && styles.btnPressed,
        style,
      ]}
      accessibilityRole="button"
    >
      <View style={styles.inner}>
        <Text style={styles.text}>{label}</Text>
        <Ionicons name={icon} size={16} color="#000" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPressed: { backgroundColor: '#F3F4F6' },
  btnDisabled: { opacity: 0.5 },
  inner: { flexDirection: 'column', alignItems: 'center', gap: 4 },
  text: { color: '#000000', fontWeight: '700' },
});

