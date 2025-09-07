export const SECTION_KEYS = {
  title: 'title',
  summary: 'summary',
  epidemiology: 'epidemiology',
  pathophysiology: 'pathophysiology',
  historyExam: 'historyExam',
  investigations: 'investigations',
  management: 'management',
  prognosis: 'prognosis',
};

export const SECTION_LABELS = {
  epidemiology: 'Epidemiology',
  pathophysiology: 'Pathophysiology',
  historyExam: 'History & examination',
  investigations: 'Investigations',
  management: 'Management',
  prognosis: 'Prognosis',
};

// fixed render order; images appear right under Summary (handled in the screen)
export const SECTION_ORDER = [
  'summary', 'epidemiology', 'pathophysiology',
  'historyExam', 'investigations', 'management', 'prognosis',
];
