import React, { useMemo, memo, useCallback } from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';
import { PALETTE } from '../../theme/colors';
 
import { TOPIC_CONTENT } from '../../content/registry';
import { SECTION_ORDER, SECTION_LABELS } from '../../content/constants';

// --- Tiny helpers (memo-safe) ---
const hasText = (s) => typeof s === 'string' && s.trim().length > 0;
const hasBullets = (a) => Array.isArray(a) && a.length > 0;

// --- Presentational atoms (memoized to cut re-renders) ---
const Para = memo(function Para({ text }) {
  if (!hasText(text)) return null;
  return <Text style={styles.body}>{text}</Text>;
});

const Bullets = memo(function Bullets({ items }) {
  if (!hasBullets(items)) return null;
  return (
    <View style={{ gap: 6 }}>
      {items.map((t, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
          <Text style={{ color: PALETTE.muted }}>•</Text>
          <Text style={{ color: PALETTE.text, flex: 1 }}>{t}</Text>
        </View>
      ))}
    </View>
  );
});

const SectionCard = memo(function SectionCard({ title, section }) {
  if (!section) return null;
  const show = hasText(section.body) || hasBullets(section.bullets);
  if (!show) return null;
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Para text={section.body} />
      <Bullets items={section.bullets} />
    </View>
  );
});

// --- Header block (title + summary + gallery) ---
const Header = memo(function Header({ title, summary, media, imgMap }) {
  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      <Para text={summary?.body} />
      <Bullets items={summary?.bullets} />

      {Array.isArray(media) && media.length > 0 && (
        <View style={styles.gallery}>
          {media.map((m) => {
            const src = imgMap[m.id];
            if (!src) return null;
            return (
              <View key={m.id} style={styles.figure}>
                <Image source={src} style={styles.image} />
                {hasText(m.caption) ? <Text style={styles.caption}>{m.caption}</Text> : null}
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
});

export default function TopicDetailScreen({ route }) {
  const { topic } = route.params; // { name, slug }
  const entry = TOPIC_CONTENT[topic.slug];

  if (!entry) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={styles.title}>{topic.name}</Text>
        <Text style={{ color: PALETTE.muted }}>Content coming soon.</Text>
      </View>
    );
  }

  const data = entry.json;
  const imgMap = entry.images || {};
  const title = hasText(data.title) ? data.title : topic.name;

  // Build list of *renderable* sections once
  const sections = useMemo(() => {
    return SECTION_ORDER
      .map((key) => ({
        key,
        title: SECTION_LABELS[key],
        section: data[key],
      }))
      .filter(({ section }) => section && (hasText(section.body) || hasBullets(section.bullets)));
  }, [data]);

  const renderItem = useCallback(
    ({ item }) => <SectionCard title={item.title} section={item.section} />,
    []
  );

  const keyExtractor = useCallback((item) => item.key, []);

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={sections}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListHeaderComponent={<Header title={title} summary={data.summary} media={data.media} imgMap={imgMap} />}
      // ✅ Virtualization / batching
      initialNumToRender={8}
      windowSize={7}
      maxToRenderPerBatch={8}
      updateCellsBatchingPeriod={40}
      removeClippedSubviews
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: PALETTE.bg, padding: 16 },
  title: { fontSize: 22, fontWeight: '800', color: PALETTE.text, marginBottom: 8 },
  body: { color: PALETTE.text, lineHeight: 20, marginBottom: 12 },
  section: {
    backgroundColor: PALETTE.card, borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: PALETTE.border, marginBottom: 12,
  },
  sectionTitle: { fontWeight: '800', color: PALETTE.text, marginBottom: 8 },
  gallery: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 12 },
  figure: { width: '48%' },
  image: {
    width: '100%', height: 120, borderRadius: 8,
    borderWidth: 1, borderColor: PALETTE.border, resizeMode: 'cover'
  },
});
