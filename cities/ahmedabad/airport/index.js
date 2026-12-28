import { makeMast } from '../../../src/engine/city/airport-parts.js';
import { PLANES } from './map.js';
import { makeTerminal } from './terminal.js';

/** Sardar Vallabhbhai Patel International Airport, in metres of the map */
const MASTS = [[5400, -5612], [5462, -5676], [5524, -5740], [5586, -5804], [4960, -5350], [4906, -5400], [4850, -5452]]; // prettier-ignore
const makeMasts = (b) => MASTS.forEach(([x, z]) => makeMast(b, x, z, 25));
/** Their shadows on the ground are those of boxes: x, z, width, depth, direction, height */
export const AIRPORT_BOXES = [
  [5410, -5780, 352, 86, -0.79, 16],
  [4953, -5474, 160, 112, -0.77, 13],
];
export const AIRPORT_ROOFS = [
  [5410, -5780, 372, 110, -0.79, 20],
  [4953, -5474, 176, 130, -0.77, 18],
];
export const AIRPORT = { buildings: [makeTerminal, makeMasts], planes: PLANES, lamps: MASTS.map(([x, z]) => [x, 25, z]) };
