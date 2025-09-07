import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';   // fixed path

export default function AppButton({ variant = 'primary', icon, label, onPress, style, iconColor: iconColorProp, labelStyle }) {
  const basePressable = ({ pressed }) => [
    styles.btnBase,
    variant === 'primary' && styles.btnPrimary,
    variant === 'secondary' && styles.btnSecondary,
    variant === 'shortcut' && styles.btnShortcut,
    pressed && styles.pressed,
    style,
  ];

  const textStyle =
    variant === 'primary'
      ? styles.btnPrimaryText
      : variant === 'secondary'
      ? styles.btnSecondaryText
      : styles.shortcutLabel;

  const iconColor = iconColorProp ?? (variant === 'primary' ? '#fff' : PALETTE.text);

  return (
    <Pressable onPress={onPress} style={basePressable}>
      {icon && (
        <Ionicons
          name={icon}
          size={variant === 'shortcut' ? 22 : 18}
          color={iconColor}
        />
      )}
      <Text style={[textStyle, labelStyle]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btnBase: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  btnPrimary: { backgroundColor: PALETTE.teal2 },
  btnPrimaryText: { color: 'white', fontWeight: '700' },
  btnSecondary: {
    backgroundColor: PALETTE.card,
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  btnSecondaryText: { color: PALETTE.text, fontWeight: '700' },
  btnShortcut: {
    width: '47%',
    backgroundColor: PALETTE.card,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  shortcutLabel: { marginTop: 8, fontWeight: '700', color: PALETTE.text, textAlign: 'center' },
  pressed: { opacity: 0.8 },
});
