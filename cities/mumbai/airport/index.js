import { makeMast, sheet } from '../../../src/engine/city/airport-parts.js';
import { CURTAIN, GLOW } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { PLANES } from './map.js';
import { BRIDGES } from './roads.js';
import { makeTerminal1 } from './terminal-1.js';
import { makeTerminal2 } from './terminal-2.js';

/** Chhatrapati Shivaji Maharaj International Airport: its terminals, in metres of the map, and the control tower */
export { BRIDGES as AIRPORT_ROADS };

const CONCRETE = [0.5, 0.485, 0.45],
  GLASS = [0.035, 0.09, 0.09],
  STEEL = [0.55, 0.56, 0.56];
/** 84 metres high, on a plan like a leaf with three round corners that turns on its way up. By HOK, 2013 */
const makeControlTower = (b, x, z) => {
  const ring = (size, y, turn = 0) =>
    Array.from({ length: 30 }, (_, i) => {
      const angle = (i / 30) * 2 * Math.PI,
        radius = size * (1 + 0.2 * Math.cos(3 * angle));
      return [x + radius * Math.cos(angle + turn), y, z - radius * Math.sin(angle + turn)];
    });
  sheet(b, [ring(15, 0), ring(15.6, 5), ring(13.5, 9)], GLASS, { wall: CURTAIN, isRing: true, uvs: (row, i) => [i, row * 2] });
  sheet(b, [ring(13.5, 9), ring(5, 10.5)], CONCRETE, { isRing: true });
  sheet(b, [ring(9.4, 9, 0.5), ring(7.4, 22, 0.4), ring(5.9, 40, 0.25), ring(5.2, 56, 0.1), ring(5.6, 63)], CONCRETE, { isRing: true }); // prettier-ignore
  sheet(b, [ring(5.6, 63), ring(8, 67), ring(8.8, 68)], [0.62, 0.61, 0.58], { isRing: true });
  sheet(b, [ring(8.8, 68), ring(9.4, 72), ring(9.9, 76)], GLASS, { wall: GLOW, isRing: true, uvs: (row, i) => [i, row] });
  sheet(b, [ring(10.3, 76), ring(10.3, 76.8)], CONCRETE, { isRing: true });
  sheet(b, [ring(9.2, 76.8), ring(10.2, 81.4)], GLASS, { wall: GLOW, isRing: true, uvs: (row, i) => [i, row] });
  sheet(b, [ring(10.7, 81.4), ring(10.7, 82.4), ring(3, 83.6), ring(0.1, 83.7)], CONCRETE, { isRing: true });
  strut(b, [x, 83, z], [x, 90, z], 0.2, 0.08, STEEL, 5);
};
const MASTS = [
  [225, -4090], [205, -4160], [100, -4010], [10, -3900], [-40, -3790], [130, -3640], [235, -3640], [380, -3820], [470, -3860],
  [630, -3780], [765, -3790], [830, -3890], [800, -4010], [745, -4120], [765, -4240], [840, -4330],
  [-1935, -3452], [-1820, -3452], [-1710, -3452], [-1600, -3452], [-1510, -3452], [-1270, -3560], [-1200, -3680],
]; // prettier-ignore
const makeGrounds = (b) => {
  makeControlTower(b, -1575, -3790);
  for (const [x, z] of MASTS) makeMast(b, x, z);
};
/** Their shadows on the ground are those of boxes: x, z, width, depth, direction, height */
const LEANING = Math.atan2(-0.861, 0.508);
export const AIRPORT_BOXES = [
  [480, -4262, 300, 118, 0, 29],
  [480, -4150, 170, 190, 0, 18],
  [480, -4030, 210, 70, 0, 18],
  [330, -3880, 330, 48, Math.atan2(-224, 300), 17],
  [180, -3790, 130, 70, 0, 17],
  [635, -3930, 200, 40, Math.atan2(100, 180), 17],
  [466, -4475, 380, 66, 0, 9],
  [-1603, -3566, 238, 44, 0, 15],
  [-1910, -3545, 120, 28, 0, 13],
  [-1762, -3612, 88, 50, 0, 13],
  [-1430, -3661, 214, 30, LEANING, 14],
  [-1372, -3610, 200, 100, LEANING, 11],
];
export const AIRPORT_ROOFS = [
  [480, -4380, 330, 112, 0, 30],
  [480, -4240, 240, 100, 0, 30],
];
export const AIRPORT = {
  buildings: [makeTerminal2, makeTerminal1, makeGrounds],
  planes: PLANES,
  lamps: MASTS.map(([x, z]) => [x, 25, z]),
};
