import { block, oval, ring, row } from '../../src/engine/city/outlines.js';
import OUTLINES from './landmarks/outlines.json';

/* What is on the ground around the landmarks. Metres, z is south */
const A = 0.178, // Akshardham
  H = Math.PI / 2 + 0.285; // Hutheesing
const beside = (x, z, angle) => (px, pz) => [
  x + px * Math.cos(angle) - pz * Math.sin(angle),
  z + px * Math.sin(angle) + pz * Math.cos(angle),
];
const akshardham = beside(10525.6, -22913.3, Math.PI + A),
  hutheesing = beside(1872, -2030, H);

/** The walks of the riverfront: a strip beside a line of the map, cut into pieces that surfaces.js can fill */
const walk = (line, wide) =>
  line.slice(1).flatMap(([bx, bz], i) => {
    const [ax, az] = line[i],
      long = Math.hypot(bx - ax, bz - az);
    return long < 1 ? [] : [{ kind: 'paving', points: block((ax + bx) / 2, (az + bz) / 2, long + 1.5, wide, Math.atan2(bz - az, bx - ax)) }]; // prettier-ignore
  });

export const AREAS = [
  ...OUTLINES.banks.flatMap((line) => walk(line, 11)),
  // the old city
  { kind: 'paving', points: block(1003, -98 + 8, 110, 10, 0) },
  { kind: 'paving', points: block(1085, -166, 82, 96, 0.03) },
  { kind: 'lawn', points: block(985, -482, 46, 66, 0), hasKerb: true },
  { kind: 'paving', points: block(1000, -500, 14, 26, 0) },
  { kind: 'paving', points: block(1692, -145, 36, 38, 0) },
  { kind: 'paving', points: block(...hutheesing(0, 4), 66, 92, H) },
  { kind: 'lawn', points: block(2986, -528, 44, 56, 0), hasKerb: true },
  { kind: 'paving', points: block(2984, -330, 26, 190, 0) },
  // Gandhi's ashram: sand below old trees
  { kind: 'path', points: block(970, -4138, 60, 14, 0.75) },
  { kind: 'lawn', points: block(1006, -4170, 44, 40, 0.75), hasKerb: true },
  // the stadium in its ring of paving
  { kind: 'paving', points: oval(2659, -7673.6, 380, 354, 40) },
  { kind: 'paving', points: block(2659, -7480, 120, 70, 0) },
  // the plaza of Louis Kahn
  { kind: 'lawn', points: block(-3652, -1030, 66, 36, 0.47), hasKerb: true },
  { kind: 'lawn', points: block(-203, 1031, 74, 74, 0.354), hasKerb: true },
  // around the lake
  ...Array.from({ length: 34 }, (_, i) => {
    const turn = ((i + 0.5) / 34) * 2 * Math.PI;
    return {
      kind: 'paving',
      points: block(3055 + Math.cos(turn) * 313, 1798 + Math.sin(turn) * 313, 60, 26, turn + Math.PI / 2),
    };
  }),
  { kind: 'lawn', points: block(3057, 1796, 92, 96, 0) },
  { kind: 'path', points: block(3057, 1796, 8, 96, 0) },
  { kind: 'paving', points: oval(3055, 1794, 40, 40) },
  { kind: 'paving', points: block(3057, 1955, 26, 215, 0) },
  // Adalaj
  { kind: 'lawn', points: block(895, -15990, 116, 112, 0) },
  { kind: 'path', points: block(892.5, -15925, 10, 40, 0) },
  // Gandhinagar
  { kind: 'lawn', points: block(...akshardham(0, 26), 112, 136, Math.PI + A), hasKerb: true },
  { kind: 'paving', points: block(...akshardham(0, 0), 62, 60, A) },
  { kind: 'paving', points: block(...akshardham(0, 64), 20, 70, A) },
  { kind: 'paving', points: oval(6129, -23290, 124, 124) },
  { kind: 'paving', points: block(6330, -23130, 66, 100, 1.05) },
];
export const PARKED = [
  ...row('rickshaw', 2974, -400, 14, 3, 0, Math.PI / 2),
  ...row('taxi', 2968, -340, 8, 6, 0, Math.PI / 2),
  ...ring('car', 2659, -7673.6, 184, 30, 3.2, 0.9),
];
