// useSpaced.js
import { useEffect, useState, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { review, getDue } from '../lib/spaced';

const KEY = 'medzap.cards.v1';

export function useSpaced() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        setCards(raw ? JSON.parse(raw) : []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = useCallback(async (next) => {
    setCards(next);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  }, []);

  const dueCards = useMemo(() => getDue(cards), [cards]);

  const gradeCard = useCallback(
    async (id, grade) => {
      const now = Date.now();
      const next = cards.map((c) =>
        c.id === id ? review(c, grade, now) : c
      );
      await persist(next);
    },
    [cards, persist]
  );

  const addCards = useCallback(
    async (newCards) => {
      await persist([...cards, ...newCards]);
    },
    [cards, persist]
  );

  return { loading, cards, dueCards, gradeCard, addCards };
}

