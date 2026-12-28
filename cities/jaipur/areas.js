import { block, oval, ring } from '../../src/engine/city/outlines.js';

/* What is on the ground around the landmarks. Metres, z is south */
const T = 0.23; // of the streets of the old city

export const AREAS = [
  // the palace: its yards, and the garden behind
  { kind: 'paving', points: block(480, -1187, 170, 215, T) },
  { kind: 'lawn', points: block(445, -1385, 120, 150, T), hasKerb: true },
  { kind: 'path', points: block(445, -1385, 7, 150, T) },
  { kind: 'path', points: block(445, -1385, 120, 6, T) },
  { kind: 'paving', points: block(492, -1490, 90, 74, T) },
  // Jantar Mantar: lawns between walks of stone
  { kind: 'paving', points: [[648, -1063], [622, -955], [446, -998], [463, -1071], [529, -1060], [538, -1088]] }, // prettier-ignore
  { kind: 'lawn', points: block(520, -1012, 54, 14, T), hasKerb: true },
  { kind: 'lawn', points: block(618, -1010, 26, 60, T), hasKerb: true },
  { kind: 'lawn', points: block(583, -1052, 40, 18, T), hasKerb: true },
  { kind: 'paving', points: block(770, -937, 66, 60, T) }, // the yards of Hawa Mahal
  // Ram Niwas Garden around the museum
  { kind: 'paving', points: block(47, 422, 104, 84, T) },
  { kind: 'lawn', points: block(27, 508, 60, 70, T), hasKerb: true },
  { kind: 'lawn', points: block(69, 336, 60, 70, T), hasKerb: true },
  // Patrika Gate at the round garden
  { kind: 'paving', points: block(-1751, 8199, 62, 40, T) },
  { kind: 'lawn', points: block(-1775, 8232, 34, 26, T), hasKerb: true },
  { kind: 'lawn', points: block(-1742, 8240, 34, 26, T), hasKerb: true },
  { kind: 'paving', points: block(-347, 2587, 90, 66, T) },
  // the assembly between its lawns
  { kind: 'paving', points: block(-2145, 2628, 186, 186, 0.42) },
  { kind: 'lawn', points: block(-2192, 2734, 150, 40, 0.42), hasKerb: true },
  { kind: 'lawn', points: block(-1062, 1941, 60, 40, 0.5), hasKerb: true },
  { kind: 'paving', points: oval(-1341, 886, 34) },
  { kind: 'lawn', points: oval(-1341, 886, 31), hasKerb: true },
  { kind: 'paving', points: oval(-1341, 886, 24) },
  { kind: 'paving', points: block(-886, 40, 56, 20, 0.25) },
];
export const PARKED = [...ring('rickshaw', -1341, 886, 62, 6, 3.4, 0.4)];
