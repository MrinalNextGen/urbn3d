import { makeMast } from '../../../src/engine/city/airport-parts.js';
import { PLANES } from './map.js';
import { makeTerminal } from './terminal.js';

/** Jaipur International Airport at Sanganer: both terminals, in metres of the map */
const MASTS = [[-1560, 9806], [-1470, 9795], [-1390, 9786], [-1180, 9768], [-1090, 9758], [-1000, 9750]]; // prettier-ignore
const makeMasts = (b) => MASTS.forEach(([x, z]) => makeMast(b, x, z, 20));
/** Their shadows on the ground are those of boxes: x, z, width, depth, direction, height */
export const AIRPORT_BOXES = [
  [-1303, 9713, 176, 82, -0.087, 14],
  [-1788, 10438, 128, 54, -0.105, 9],
  [-1784, 10476, 78, 26, -0.105, 9],
];
export const AIRPORT_ROOFS = [[-1306, 9658, 180, 32, -0.087, 16]];
export const AIRPORT = { buildings: [makeTerminal, makeMasts], planes: PLANES, lamps: MASTS.map(([x, z]) => [x, 20, z]) };
