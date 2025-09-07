// Shared list of specialties used across the app
// name: label to display; key: canonical key for data lookups (optional)
export const SPECIALTIES = [
  { name: 'Cardiology',                  icon: 'heart-pulse',        iconColor: '#E11D48' }, // red
  { name: 'Gastroenterology & Hepatology', key: 'Gastroenterology',  icon: 'stomach',         iconColor: '#F9A8D4' }, // lighter pink
  { name: 'Neurology',                   icon: 'brain',              iconColor: '#6B7280' }, // grey (muted)
  { name: 'Respiratory Medicine',        icon: 'lungs',              iconColor: '#2563EB' }, // blue
  { name: 'Endocrinology & Diabetes',    icon: 'beaker-outline' },
  // Kidney Icon Vectors by Vecteezy: https://www.vecteezy.com/free-vector/kidney-icon
  // NOTE: If you replace this icon with the Vecteezy asset, attribution is required by their license.
  // Use a guaranteed MDI glyph in this SDK: fallback to 'water' for Nephrology
  { name: 'Nephrology',                  icon: 'water',             iconColor: '#F59E0B', iconSize: 28 }, // yellow-orange
  { name: 'Haematology',                 icon: 'blood-bag',          iconColor: '#DC2626' }, // red
  { name: 'Oncology',                    icon: 'ribbon',             iconColor: '#DB2777' }, // pink
  { name: 'Rheumatology',                icon: 'bone',               iconColor: '#F59E0B' }, // orange
  { name: 'Infectious Diseases',         icon: 'bacteria-outline',   iconColor: '#10B981' }, // green
  { name: 'Geriatrics',                  icon: 'human-cane' },
  { name: 'Palliative Care',             icon: 'hand-heart',         iconColor: '#10B981' }, // green
  { name: 'Psychiatry',                  icon: 'head-cog-outline',   iconColor: '#F59E0B' }, // yellow
  { name: 'Pharmacology',                icon: 'pill',               iconColor: '#3B82F6' }, // blue
  { name: 'Ophthalmology',               icon: 'eye-outline',        iconColor: '#000000' }, // black
  // New section
  { name: 'Clinical Sciences',           icon: 'flask-outline',      iconColor: '#3B82F6' }, // blue
];
