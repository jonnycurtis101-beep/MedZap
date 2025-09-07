// spaced.js

function clamp(x, min, max) {
  return Math.max(min, Math.min(max, x));
}

/**
 * Update a card using SM-2
 * @param {Object} card
 * @param {number} grade 0–5
 * @param {number} now (optional, ms timestamp)
 */
export function review(card, grade, now = Date.now()) {
  let { reps, interval, eFactor, lapses } = card;

  // Update ease factor
  eFactor = eFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  eFactor = clamp(eFactor, 1.3, 2.7);

  if (grade < 3) {
    // “Again” → reset
    reps = 0;
    lapses = (lapses || 0) + 1;
    const minutes = 10;
    interval = 0;
    return {
      ...card,
      reps,
      interval,
      eFactor,
      lapses,
      due: now + minutes * 60 * 1000,
    };
  }

  // Successful recall
  reps = reps + 1;
  if (reps === 1) {
    interval = 1; // 1 day
  } else if (reps === 2) {
    interval = 6; // 6 days
  } else {
    interval = Math.round(interval * eFactor);
  }

  const ONE_DAY = 86400000;
  const due = now + interval * ONE_DAY;

  return { ...card, reps, interval, eFactor, lapses, due };
}

/**
 * Filter cards that are due
 */
export function getDue(cards, now = Date.now()) {
  return cards.filter(c => c.due <= now).sort((a, b) => a.due - b.due);
}

/**
 * Create a new card with defaults
 */
export function makeCard(init) {
  const now = Date.now();
  return {
    id: init.id,
    front: init.front,
    back: init.back,
    reps: 0,
    interval: 0,
    eFactor: 2.5,
    due: now,
    lapses: 0,
    ...init,
  };
}

