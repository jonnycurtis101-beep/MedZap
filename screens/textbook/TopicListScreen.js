// /screens/textbook/TopicListScreen.js
import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { PALETTE, mix } from '../../theme/colors';
import { TOPIC_CATALOG } from '../../data/topics';
import SearchBar from '../../components/ui/SearchBar';
import Screen from '../../components/ui/Screen';

// Tiles should be pure white
const TILE_BG = '#FFFFFF';

export default function TopicListScreen({ route, navigation }) {
  const specialty = route.params?.specialty ?? 'Gastroenterology';
  const baseTopics = React.useMemo(() => TOPIC_CATALOG[specialty] ?? [], [specialty]);

  const [query, setQuery] = React.useState('');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return baseTopics;
    return baseTopics.filter(t =>
      t.name.toLowerCase().includes(q) || t.slug.toLowerCase().includes(q)
    );
  }, [query, baseTopics]);

  const openTopic = React.useCallback((topic) => {
    navigation.navigate('TopicDetail', { specialty, topic });
  }, [navigation, specialty]);

  const renderItem = React.useCallback(
    ({ item }) => (
      <Pressable
        onPress={() => openTopic(item)}
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: TILE_BG },
          pressed && { opacity: 0.9 },
        ]}
      >
        <Text style={styles.cardTitle}>{item.name}</Text>
      </Pressable>
    ),
    [openTopic]
  );

  return (
    <Screen padded={false} edges={['left','right']} style={{ paddingTop: 20, paddingHorizontal: 20 }}>
      {/* Search */}
      <SearchBar
        placeholder={`Search ${specialty} topics…`}
        value={query}
        onChangeText={setQuery}
        style={{ marginBottom: 14 }}
      />

      {/* Two-column list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.slug}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}       // no 'gap' + smoother on Android
        contentContainerStyle={{ paddingBottom: 8 }}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: 'transparent' }}
        ListEmptyComponent={
          <Text style={styles.empty}>No matches. Try another term.</Text>
        }
        // Perf tweaks
        initialNumToRender={12}
        windowSize={5}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { },

  // Two-column layout without 'gap'
  row: { justifyContent: 'space-between' },

  card: {
    width: '48%',                 // two columns with spacing
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 14,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 84,
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  cardTitle: { fontWeight: '800', color: PALETTE.text, textAlign: 'center' },

  empty: { textAlign: 'center', color: PALETTE.muted, marginTop: 24 },
});
