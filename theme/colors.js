// theme/colors.js

// --- Brand palette ---
export const PALETTE = {
  // Brand accents (slightly desaturated for a sleeker feel)
  deep:  '#0A5C73',   // deep blue-teal
  teal1: '#0E7989',
  teal2: '#0FA39A',   // primary accent
  mint:  '#12B89A',
  sand:  '#EEF4D2',

  // Neutrals
  text:   '#0B1220',
  muted:  '#6B7280',
  bg:     '#F6F7FB',
  card:   '#FFFFFF',
  border: '#E5E7EB',
};

// --- Utils for mixing colours ---
const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
};

const rgbToHex = ({ r, g, b }) =>
  '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');

export const mix = (hexA, hexB, t = 0.5) => {
  const a = hexToRgb(hexA), b = hexToRgb(hexB);
  return rgbToHex({
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  });
};

// --- Per-topic colour helper ---
export const topicColourByIndex = (index) => {
  const bases = [PALETTE.deep, PALETTE.teal1, PALETTE.teal2, PALETTE.mint];
  const base  = bases[index % bases.length];
  const tier     = Math.floor(index / bases.length) % 3; // 0,1,2
  const lighten  = [0.00, 0.18, 0.33][tier];             // mix with white
  return mix(base, '#FFFFFF', lighten);
};

// --- App backgrounds / gradients ---
export const GRADIENTS = {
  appLight: {
    colors: [
      mix(PALETTE.teal2, '#FFFFFF', 0.50), // slightly darker top
      mix(PALETTE.teal1, '#FFFFFF', 0.78), // soft mid (unchanged)
      mix(PALETTE.teal1, '#FFFFFF', 0.86), // slightly darker bottom
    ],
    locations: [0, 0.55, 1],
  },
};
