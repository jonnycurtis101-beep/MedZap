import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PALETTE } from '../../theme/colors';

export default function SearchBar({ value, onChangeText, placeholder, style, inputStyle, ...rest }) {
  return (
    <View style={[styles.searchRow, style]} {...rest}>
      <Ionicons name="search" size={18} color={PALETTE.muted} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        autoCapitalize="none"
        style={[styles.input, inputStyle]}
        clearButtonMode="while-editing"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PALETTE.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: PALETTE.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  input: { flex: 1, color: PALETTE.text, marginLeft: 8 },
});

