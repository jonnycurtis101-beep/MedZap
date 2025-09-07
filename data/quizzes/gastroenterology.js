const data = [
  {
    id: 'crohns-1',
    vignette: 'A 23-year-old student is admitted with a 1-month history of diarrhoea, intermittent rectal bleeding, and low-grade fevers. Blood tests reveal raised CRP and microcytic anaemia. Stool cultures are negative. CT enterography shows segmental inflammation in the terminal ileum and caecum, with intervening areas of normal bowel. Colonoscopy biopsies are sent for histology.',
    question: 'Which of the following histological findings would be most supportive of Crohn’s disease rather than ulcerative colitis?',
    options: [
      'Crypt abscesses confined to the mucosa',
      'Transmural lymphoid aggregates and fissuring ulcers',
      'Goblet cell depletion with mucosal inflammation only',
      'Diffuse continuous involvement of the rectum',
      'Absence of granulomas'
    ],
    answerIndex: 1,
    difficulty: 3,
    explanation: 'Crohn’s disease is characterised by transmural inflammation with fissuring ulcers, lymphoid aggregates, and granulomas (when present). In contrast, ulcerative colitis is limited to the mucosa, shows crypt abscesses, and involves the rectum continuously.',
    topicRef: { specialty: 'Gastroenterology', slug: 'crohns' },
  },
  {
    id: 'crohns-2',
    vignette: 'A 29-year-old woman presents with abdominal pain, diarrhoea, and weight loss. She has a past history of iron deficiency anaemia. On examination, she has right iliac fossa tenderness and perianal skin tags. MRI enterography shows stricturing at the terminal ileum. Blood tests show macrocytosis.',
    question: 'Which nutritional deficiency is most likely contributing to her macrocytosis?',
    options: [
      'Folic acid deficiency from colonic involvement',
      'Vitamin C deficiency from dietary restriction',
      'Vitamin B12 deficiency due to ileal disease',
      'Iron deficiency from chronic bleeding',
      'Vitamin K deficiency from fat malabsorption'
    ],
    answerIndex: 2,
    difficulty: 2,
    explanation: 'Vitamin B12 is absorbed in the terminal ileum. Ileal Crohn’s predisposes to B12 deficiency, leading to macrocytic anaemia. Folate is absorbed proximally, iron in the duodenum/jejunum. Fat-soluble vitamin deficiencies can occur with extensive ileal resection.',
    topicRef: { specialty: 'Gastroenterology', slug: 'crohns' },
  },
  {
    id: 'crohns-3',
    vignette: 'A 35-year-old man with a 10-year history of Crohn’s disease presents with worsening diarrhoea and abdominal pain. He has been treated with steroids multiple times. On DEXA scan, his T-score is –2.3. He also reports intermittent low back pain and stiffness improving with activity.',
    question: 'Which of the following extraintestinal complications best explains his musculoskeletal symptoms?',
    options: [
      'Steroid-induced osteopaenia',
      'Ankylosing spondylitis associated with Crohn’s',
      'Osteomalacia due to vitamin D deficiency',
      'Pauciarticular arthritis related to active disease',
      'Septic arthritis of the hip'
    ],
    answerIndex: 1,
    difficulty: 3,
    explanation: 'Although steroid-induced bone loss explains his DEXA finding, the inflammatory back pain relieved by exercise is typical of ankylosing spondylitis, an extraintestinal manifestation strongly associated with Crohn’s and HLA-B27 positivity.',
    topicRef: { specialty: 'Gastroenterology', slug: 'crohns' },
  },
  {
    id: 'crohns-4',
    vignette: 'A 27-year-old woman presents with recurrent episodes of abdominal pain and low-grade fever. She has a history of Crohn’s disease affecting the ileum. CT enterography reveals a complex pelvic collection tracking to the sigmoid colon and the posterior vaginal wall.',
    question: 'What is the most likely underlying Crohn’s-related complication?',
    options: [
      'Toxic megacolon',
      'Entero-enteric fistula',
      'Rectovaginal fistula',
      'Perianal abscess',
      'Colonic stricture'
    ],
    answerIndex: 2,
    difficulty: 3,
    explanation: 'Transmural inflammation in Crohn’s predisposes to fistula formation. Here, a track to the vagina suggests a rectovaginal fistula, a recognised complication. Toxic megacolon and mucosal-only complications are more typical of ulcerative colitis.',
    topicRef: { specialty: 'Gastroenterology', slug: 'crohns' },
  },
  {
    id: 'crohns-5',
    vignette: 'A 40-year-old man with ileocolonic Crohn’s presents with acute colicky abdominal pain, vomiting, and distension. X-ray shows multiple air–fluid levels. CT abdomen confirms small bowel obstruction at a narrowed terminal ileal segment with proximal dilatation. He has no peritonitis.',
    question: 'What is the most likely pathophysiological mechanism for this presentation?',
    options: [
      'Acute mucosal inflammation causing pseudo-obstruction',
      'Fibrotic stricture formation from chronic transmural disease',
      'Toxic dilation of the colon',
      'Intraluminal gallstone obstruction',
      'Volvulus from malrotation'
    ],
    answerIndex: 1,
    difficulty: 2,
    explanation: 'Chronic transmural inflammation in Crohn’s leads to fibrosis and stricture formation, which can obstruct the small bowel. Acute mucosal inflammation without fibrosis usually does not cause fixed obstruction. Toxic megacolon is a complication of ulcerative colitis.',
    topicRef: { specialty: 'Gastroenterology', slug: 'crohns' },
  },
  






];
export default data;
