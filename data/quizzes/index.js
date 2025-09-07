// Quiz bank per specialty. Each file exports an array of question objects.
// Shape of a question:
// {
//   id: string,
//   vignette: string,        // short clinical stem
//   question: string,        // the question prompt
//   options: string[5],      // five MCQ options
//   answerIndex: number,     // 0..4
//   difficulty: number,      // 1=Easy, 2=Medium, 3=Difficult
//   explanation: string,     // a few sentences
//   topicRef: { specialty: string, slug: string } // placeholder link target
// }

import cardiology from './cardiology';
import gastroenterology from './gastroenterology';
import neurology from './neurology';
import respiratoryMedicine from './respiratory-medicine';
import endocrinologyDiabetes from './endocrinology-diabetes';
import nephrology from './nephrology';
import haematology from './haematology';
import oncology from './oncology';
import rheumatology from './rheumatology';
import infectiousDiseases from './infectious-diseases';
import geriatrics from './geriatrics';
import palliativeCare from './palliative-care';
import psychiatry from './psychiatry';
import pharmacology from './pharmacology';
import ophthalmology from './ophthalmology';

export const QUIZ_BANK = {
  Cardiology: cardiology,
  Gastroenterology: gastroenterology,
  Neurology: neurology,
  'Respiratory Medicine': respiratoryMedicine,
  'Endocrinology & Diabetes': endocrinologyDiabetes,
  Nephrology: nephrology,
  Haematology: haematology,
  Oncology: oncology,
  Rheumatology: rheumatology,
  'Infectious Diseases': infectiousDiseases,
  Geriatrics: geriatrics,
  'Palliative Care': palliativeCare,
  Psychiatry: psychiatry,
  Pharmacology: pharmacology,
  Ophthalmology: ophthalmology,
};

export const getQuestionsFor = (specialty) => QUIZ_BANK[specialty] ?? [];

