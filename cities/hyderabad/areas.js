import { besideRoad, block, oval, ring } from '../../src/engine/city/outlines.js';

/* What is on the ground around the landmarks. Metres, z is south */
const OFFICE_TAXIS = besideRoad('taxi', -8267, -3340.1, -2.138 + Math.PI, 9.4, 10, 2.8);

export const AREAS = [
  OFFICE_TAXIS.ground,
  // around the Charminar only people walk
  { kind: 'paving', points: oval(1555, 6463, 104) },
  { kind: 'paving', points: block(1545, 6400, 26, 150, 0.1) },
  { kind: 'paving', points: block(1475, 6590, 92, 84, 0.08) }, // the yard of the mosque
  { kind: 'paving', points: block(1251, 6778, 34, 120, 0.1) }, // the pool of the Chowmahalla
  // the garden of the tombs, and its walks
  { kind: 'lawn', points: [[-6990, 2450], [-6864, 2424], [-6586, 2402], [-6430, 2396], [-6342, 2500], [-6372, 2800], [-6392, 2955], [-6560, 2978], [-7080, 3000], [-7146, 2782], [-7086, 2724], [-7046, 2680], [-6988, 2632]] }, // prettier-ignore
  { kind: 'path', points: block(-6780, 2760, 560, 7, 0.02) },
  { kind: 'path', points: block(-6740, 2640, 7, 260, 0.05) },
  { kind: 'path', points: block(-6600, 2610, 260, 7, -0.06) },
  { kind: 'lawn', points: block(-6090, 4040, 70, 110, 0.2), hasKerb: true }, // before the gate of the fort
  { kind: 'paving', points: block(-6035, 3945, 60, 40, 0.5) },
  // the Secretariat: lawns to the east, the way to its door
  { kind: 'lawn', points: block(1077, 1131, 180, 66, 1.566), hasKerb: true },
  { kind: 'paving', points: block(1072, 1131, 30, 90, 1.566) },
  { kind: 'paving', points: block(981, 1131, 200, 112, 1.566) },
  { kind: 'paving', points: oval(841, 739, 92) },
  { kind: 'paving', points: block(841, 690, 26, 50) },
  { kind: 'paving', points: block(1288, 5600, 130, 34, -0.232) },
  { kind: 'lawn', points: block(872, 9854, 90, 170, -0.06), hasKerb: true }, // below Falaknuma
  { kind: 'paving', points: block(7098, 180, 40, 90, -0.53) },
  { kind: 'lawn', points: block(7060, 205, 34, 90, -0.53), hasKerb: true },
  { kind: 'lawn', points: block(7136, 158, 34, 90, -0.53), hasKerb: true },
  { kind: 'lawn', points: oval(1420, 2282, 150, 144) },
  // before the Assembly: paving at its steps, lawns around the statue
  { kind: 'paving', points: block(869, 2024, 84, 10, -2.274) },
  { kind: 'lawn', points: block(888, 2008, 90, 26, -2.274), hasKerb: true },
  { kind: 'paving', points: block(888, 2008, 20, 24, -2.274) },
];
export const PARKED = [
  ...OFFICE_TAXIS.vehicles,
  ...ring('rickshaw', 1555, 6463, 48.5, 9, 3.4, -0.95), // around the Charminar
  ...ring('rickshaw', 1555, 6463, 48.5, 7, 3.4, 2.2),
];
