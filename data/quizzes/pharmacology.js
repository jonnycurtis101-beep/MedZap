const data = [
  {
    id: 'pharm-1',
    vignette: 'A patient on warfarin starts trimethoprim-sulfamethoxazole for UTI.',
    question: 'What is the expected interaction and management?',
    options: [
      'INR decreases; increase warfarin dose',
      'INR increases; reduce warfarin dose and monitor',
      'No interaction; continue as usual',
      'Warfarin failure; switch to heparin',
      'TMP-SMX has antiplatelet effects only',
    ],
    answerIndex: 1,
    difficulty: 2,
    explanation: 'TMP-SMX inhibits warfarin metabolism, increasing INR and bleeding risk. Reduce warfarin dose and increase INR monitoring during co-administration.',
    topicRef: { specialty: 'Pharmacology', slug: 'tbd' },
  },
];

export default data;

