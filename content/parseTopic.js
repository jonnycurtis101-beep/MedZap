import { SECTION_KEYS } from './constants';

const BULLET_RE = /^\s*[-*•]\s+/;
const HEADING_MAP = [
  { re: /^title\s*:/i, key: SECTION_KEYS.title },
  { re: /^summary\s*:/i, key: SECTION_KEYS.summary },
  { re: /^(epi(?:dem|daem)iology)\s*:/i, key: SECTION_KEYS.epidemiology }, // “epidaemiology” ok
  { re: /^patho(?:physiology)?\s*:/i, key: SECTION_KEYS.pathophysiology },
  { re: /^(history\s*(?:&|and)\s*examination)\s*:/i, key: SECTION_KEYS.historyExam },
  { re: /^investigations?\s*:/i, key: SECTION_KEYS.investigations },
  { re: /^management\s*:/i, key: SECTION_KEYS.management },
  { re: /^prognosis\s*:/i, key: SECTION_KEYS.prognosis },
];

export function parseTextToTopic({ slug, raw, images = [] }) {
  if (typeof raw !== 'string') throw new Error('raw must be a string');
  const text = raw.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

  const lines = text.split('\n');
  const buckets = {};
  let current = null;

  const matchHeading = (line) => {
    for (const { re, key } of HEADING_MAP) if (re.test(line)) return key;
    return null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const k = matchHeading(line);
    if (k) {
      current = k;
      const remainder = line.replace(/^[^:]*:\s*/i, '');
      if (!buckets[current]) buckets[current] = [];
      if (remainder) buckets[current].push(remainder);
      continue;
    }
    if (current) {
      if (!buckets[current]) buckets[current] = [];
      buckets[current].push(line);
    }
  }

  const splitBodyAndBullets = (arr = []) => {
    const bodyLines = [];
    const bullets = [];
    for (const l of arr) {
      const s = (l || '').trim();
      if (!s) continue;
      if (BULLET_RE.test(s)) bullets.push(s.replace(BULLET_RE, '').trim());
      else bodyLines.push(s);
    }
    return { body: bodyLines.join('\n').trim(), bullets };
  };

  const out = {
    slug,
    title: splitBodyAndBullets(buckets[SECTION_KEYS.title]).body || slugToTitle(slug),
    summary: splitBodyAndBullets(buckets[SECTION_KEYS.summary]),
    epidemiology: splitBodyAndBullets(buckets[SECTION_KEYS.epidemiology]),
    pathophysiology: splitBodyAndBullets(buckets[SECTION_KEYS.pathophysiology]),
    historyExam: splitBodyAndBullets(buckets[SECTION_KEYS.historyExam]),
    investigations: splitBodyAndBullets(buckets[SECTION_KEYS.investigations]),
    management: splitBodyAndBullets(buckets[SECTION_KEYS.management]),
    prognosis: splitBodyAndBullets(buckets[SECTION_KEYS.prognosis]),
    media: images, // [{ id, file, caption }] optional
  };

  // Require summary content
  if (!out.summary.body && out.summary.bullets.length === 0) {
    throw new Error('Summary section is required');
  }

  return out;
}

function slugToTitle(slug) {
  return String(slug || '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase())
    .trim();
}
