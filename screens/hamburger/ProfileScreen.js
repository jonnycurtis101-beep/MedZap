import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Alert, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/ui/Screen';
import Card from '../../components/ui/Card';
import AppButton from '../../components/ui/AppButton';
import Stat from '../../components/ui/Stat';
import { PALETTE } from '../../theme/colors';

export default function ProfileScreen({ navigation }) {
  // Placeholder user data (wire to real data later)
  const [user, setUser] = useState({
    name: 'Jonny',
    email: 'jonny@example.com',
    specialty: 'Emergency Medicine',
    memberSince: 'Jan 2024',
    plan: 'Free',
    gmcNumber: '1234567',
    grade: 'ST4',
  });

  // Account edit mode
  const [editingAccount, setEditingAccount] = useState(false);
  const [draft, setDraft] = useState({
    email: user.email,
    memberSince: user.memberSince,
    gmcNumber: user.gmcNumber,
    specialty: user.specialty,
    grade: user.grade,
  });

  const startEdit = () => {
    setDraft({
      email: user.email,
      memberSince: user.memberSince,
      gmcNumber: user.gmcNumber,
      specialty: user.specialty,
      grade: user.grade,
    });
    setEditingAccount(true);
  };
  const cancelEdit = () => {
    setEditingAccount(false);
  };
  const saveEdit = () => {
    setUser((prev) => ({ ...prev, ...draft }));
    setEditingAccount(false);
  };

  // Local preferences (stub)
  const [pushEnabled, setPushEnabled] = useState(true);

  const onChangePassword = () => Alert.alert('Change password', 'This is a stub action.');
  const onDelete = () =>
    Alert.alert('Delete account', 'This cannot be undone. Proceed?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => {} },
    ]);

  return (
    <Screen>
      {/* Header / Identity */}
      <View style={styles.header}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      {/* Quick stats */}
      <Card style={{ marginTop: 12 }}>
        <Text style={styles.cardTitle}>Your stats</Text>
        <View style={styles.statsRow}>
          <Stat icon="flame" label="Streak" value={`5 days`} />
          <Stat icon="star" label="Last score" value="78%" />
          <Stat icon="timer" label="Today" value="12 mins" />
        </View>
      </Card>

      {/* Account */}
      <Card style={{ marginTop: 12 }}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Account</Text>
          {!editingAccount ? (
            <Pressable onPress={startEdit} hitSlop={8} accessibilityRole="button" accessibilityLabel="Edit account">
              <View style={styles.editPill}>
                <Ionicons name="create-outline" size={14} color={PALETTE.text} />
                <Text style={styles.editPillText}>Edit</Text>
              </View>
            </Pressable>
          ) : (
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <AppButton
                variant="secondary"
                icon="close-outline"
                label="Cancel"
                onPress={cancelEdit}
                style={{ paddingVertical: 8, paddingHorizontal: 10 }}
              />
              <AppButton
                variant="secondary"
                icon="checkmark-outline"
                label="Save"
                onPress={saveEdit}
                style={{ paddingVertical: 8, paddingHorizontal: 10 }}
              />
            </View>
          )}
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Plan</Text>
          <Text style={styles.rowValue}>{user.plan}</Text>
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Email</Text>
          {editingAccount ? (
            <TextInput
              keyboardType="email-address"
              autoCapitalize="none"
              value={draft.email}
              onChangeText={(t) => setDraft((d) => ({ ...d, email: t }))}
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={PALETTE.muted}
            />
          ) : (
            <Text style={styles.rowValue}>{user.email}</Text>
          )}
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Member since</Text>
          {editingAccount ? (
            <TextInput
              value={draft.memberSince}
              onChangeText={(t) => setDraft((d) => ({ ...d, memberSince: t }))}
              style={styles.input}
              placeholder="e.g. Jan 2024"
              placeholderTextColor={PALETTE.muted}
            />
          ) : (
            <Text style={styles.rowValue}>{user.memberSince}</Text>
          )}
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>GMC number</Text>
          {editingAccount ? (
            <TextInput
              keyboardType="number-pad"
              value={draft.gmcNumber}
              onChangeText={(t) => setDraft((d) => ({ ...d, gmcNumber: t }))}
              style={styles.input}
              placeholder="GMC number"
              placeholderTextColor={PALETTE.muted}
            />
          ) : (
            <Text style={styles.rowValue}>{user.gmcNumber}</Text>
          )}
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Specialty</Text>
          {editingAccount ? (
            <TextInput
              value={draft.specialty}
              onChangeText={(t) => setDraft((d) => ({ ...d, specialty: t }))}
              style={styles.input}
              placeholder="Specialty"
              placeholderTextColor={PALETTE.muted}
            />
          ) : (
            <Text style={styles.rowValue}>{user.specialty}</Text>
          )}
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Grade</Text>
          {editingAccount ? (
            <TextInput
              value={draft.grade}
              onChangeText={(t) => setDraft((d) => ({ ...d, grade: t }))}
              style={styles.input}
              placeholder="Grade"
              placeholderTextColor={PALETTE.muted}
            />
          ) : (
            <Text style={styles.rowValue}>{user.grade}</Text>
          )}
        </View>
        <View style={{ marginTop: 8 }}>
          <AppButton
            variant="secondary"
            icon="key-outline"
            label="Change password"
            onPress={onChangePassword}
          />
        </View>
      </Card>

      {/* Preferences */}
      <Card style={{ marginTop: 12 }}>
        <Text style={styles.cardTitle}>Preferences</Text>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Push notifications</Text>
          <Switch value={pushEnabled} onValueChange={setPushEnabled} />
        </View>
      </Card>

      {/* Delete account below preferences */}
      <View style={{ marginTop: 12 }}>
        <AppButton
          variant="secondary"
          icon="trash-outline"
          label="Delete account"
          onPress={onDelete}
          style={{ backgroundColor: '#FEE2E2', borderColor: '#FCA5A5' }}
          labelStyle={{ color: '#991B1B' }}
          iconColor="#991B1B"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
  },
  avatarWrap: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: PALETTE.card,
    borderWidth: 1,
    borderColor: PALETTE.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { marginTop: 10, fontSize: 20, fontWeight: '800', color: PALETTE.text },
  email: { marginTop: 2, color: PALETTE.muted },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardTitle: { fontWeight: '800', color: PALETTE.text },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },

  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  rowLabel: { color: PALETTE.muted },
  rowValue: { color: PALETTE.text, fontWeight: '700' },
  rowRight: { flexDirection: 'row', alignItems: 'center' },
  input: {
    minWidth: 160,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: PALETTE.card,
    color: PALETTE.text,
    borderWidth: 1,
    borderColor: PALETTE.border,
    borderRadius: 8,
    textAlign: 'right',
  },
  editPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: PALETTE.border,
    backgroundColor: PALETTE.card,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  editPillText: { color: PALETTE.text, fontWeight: '700', fontSize: 12 },
});
