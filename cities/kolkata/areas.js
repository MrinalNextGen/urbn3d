import { block, oval, ring, row } from '../../src/engine/city/outlines.js';

/* What is on the ground around the landmarks. Metres, z is south */
const V = 0.18, // Victoria Memorial
  D = -0.153; // Dakshineswar
const beside = (x, z, angle) => (px, pz) => [
  x + px * Math.cos(angle) - pz * Math.sin(angle),
  z + px * Math.sin(angle) + pz * Math.cos(angle),
];
const victoria = beside(-2195.4, 3060.8, V),
  belur = beside(-770.4, -6622, -0.224);

export const AREAS = [
  // the gardens of the Victoria Memorial: walks of gravel, lawns and tanks on both sides
  { kind: 'paving', points: block(...victoria(0, 0), 142, 108, V) },
  { kind: 'paving', points: block(...victoria(0, 118), 26, 130, V) },
  { kind: 'paving', points: block(...victoria(0, -102), 26, 96, V) },
  ...[-1, 1].flatMap((side) => [
    { kind: 'lawn', points: block(...victoria(side * 62, 96), 88, 70, V), hasKerb: true },
    { kind: 'lawn', points: block(...victoria(side * 62, -88), 88, 52, V), hasKerb: true },
  ]),
  { kind: 'lawn', points: oval(-1704, 2998, 74, 74), hasKerb: true },
  { kind: 'paving', points: oval(-1704, 2998, 62, 62) },
  { kind: 'lawn', points: block(-1778, 3139, 130, 84, -0.19), hasKerb: true },
  { kind: 'paving', points: block(-1778, 3139, 92, 44, -0.19) },
  // Lok Bhavan and the town hall
  { kind: 'lawn', points: block(-1694, 588, 250, 230, 0.36), hasKerb: true },
  { kind: 'paving', points: block(-1694, 588, 128, 124, 0.36) },
  { kind: 'path', points: block(-1657, 489, 14, 90, 0.36) },
  { kind: 'paving', points: block(-1507.8, 1077.2, 40, 40, -0.22) },
  { kind: 'paving', points: block(-1112, 1452, 170, 30, -0.146) },
  // between Howrah Station and the river
  { kind: 'asphalt', points: block(-2131, -1097, 380, 24, -1.1327) },
  // the temples
  { kind: 'paving', points: block(-653, -9108, 100, 150, D) },
  { kind: 'paving', points: block(...belur(0, 4), 60, 96, -0.224) },
  { kind: 'lawn', points: block(...belur(-52, 0), 38, 110, -0.224), hasKerb: true },
  { kind: 'lawn', points: block(...belur(52, 0), 38, 110, -0.224), hasKerb: true },
  { kind: 'paving', points: block(-2251, 5790, 60, 72, 0.03) },
  { kind: 'paving', points: block(109, 4662, 64, 68, 0.1) },
  // the new city
  { kind: 'lawn', points: block(3300, 3630, 150, 170, 0), hasKerb: true },
  { kind: 'path', points: block(3300, 3630, 8, 170, 0) },
  { kind: 'path', points: block(3300, 3600, 150, 7, 0) },
  { kind: 'paving', points: oval(4638.6, 386.8, 264, 332) },
  { kind: 'paving', points: oval(-2119, 886, 270, 266) },
];
export const PARKED = [
  ...row('taxi', -2136, -1108, 12, 6, -1.1327 + Math.PI / 2, -1.1327),
  ...row('taxi', -2126, -1103, 12, 6, -1.1327 + Math.PI / 2, -1.1327),
  ...ring('car', 4638.6, 386.8, 176, 34, 3.2, 0.3),
];
