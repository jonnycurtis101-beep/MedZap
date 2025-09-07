import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PALETTE } from '../../theme/colors';

export default function EmptyState({ title, description, style }) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.sub}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 26, fontWeight: '800', color: PALETTE.text },
  sub: { marginTop: 8, color: PALETTE.muted, fontSize: 14, textAlign: 'center' },
});

