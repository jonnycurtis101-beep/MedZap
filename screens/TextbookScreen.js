import React from 'react';
import {
  View, Text, StyleSheet, FlatList, Pressable,
} from 'react-native';
import { PALETTE, mix } from '../theme/colors'; // removed topicColourByIndex
import { MaterialCommunityIcons as MIcon } from '@expo/vector-icons';
import { SPECIALTIES } from '../content/specialties';
import SearchBar from '../components/ui/SearchBar';
import Screen from '../components/ui/Screen';

// Tiles should be pure white
const TILE_BG = '#FFFFFF';

const TOPICS = SPECIALTIES;

export default function TextbookScreen({ navigation }) {
  const [query, setQuery] = React.useState('');

  const sorted = React.useMemo(
    () => [...TOPICS].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(t => t.name.toLowerCase().includes(q));
  }, [query, sorted]);

  const iconFor = (name) => {
    const n = (name || '').toLowerCase();
    if (n.includes('cardio')) return 'heart-pulse';
    if (n.includes('gastro') || n.includes('hepat')) return 'stomach';
    if (n.includes('neuro')) return 'brain';
    if (n.includes('respiratory') || n.includes('pulmo') || n.includes('lung')) return 'lungs';
    if (n.includes('endocrin')) return 'beaker-outline';
    if (n.includes('nephro') || n.includes('renal') || n.includes('kidney')) return 'kidney';
    if (n.includes('haemat') || n.includes('hemat')) return 'blood-bag';
    if (n.includes('oncol')) return 'ribbon';
    if (n.includes('rheuma')) return 'bone';
    if (n.includes('infect')) return 'bacteria-outline';
    if (n.includes('geriatr')) return 'human-cane';
    if (n.includes('palliative')) return 'hand-heart';
    if (n.includes('psych')) return 'head-cog-outline';
    if (n.includes('pharm')) return 'pill';
    if (n.includes('ophthal') || n.includes('ophthalm') || n.includes('eye')) return 'eye-outline';
    return 'medical-bag';
  };

  const renderItem = ({ item, index }) => {
    return (
      <Pressable
        onPress={() => navigation.navigate('TopicList', { specialty: item.key || item.name })}
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: TILE_BG },
          pressed && { opacity: 0.9 },
        ]}
      >
        <MIcon
          name={item.icon || iconFor(item.name)}
          size={item.iconSize || 22}
          color={item.iconColor || PALETTE.muted}
          style={{ marginBottom: 6 }}
        />
        <Text style={styles.cardTitle}>{item.name}</Text>
      </Pressable>
    );
  };

  return (
    <Screen padded={false} edges={['left','right']}>
      <View style={styles.page}>
        {/* Search */}
        <SearchBar
          placeholder="Search specialties…"
          value={query}
          onChangeText={setQuery}
          style={{ marginBottom: 14 }}
        />

        {/* Two-column list */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.name}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={{ paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
          style={{ backgroundColor: 'transparent' }}  // let the gradient show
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
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { },
  page: { flex: 1, paddingTop: 20, paddingHorizontal: 20 },

  card: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 14,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    minHeight: 84,
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  cardTitle: { fontWeight: '800', color: PALETTE.text, textAlign: 'center' },

  empty: { textAlign: 'center', color: PALETTE.muted, marginTop: 24 },
});
