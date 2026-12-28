import { makeMast } from '../../../src/engine/city/airport-parts.js';
import { PLANES } from './map.js';
import { makeTerminal } from './terminal.js';

/** Netaji Subhas Chandra Bose International Airport at Dum Dum, in metres of the map */
const MASTS = [[7930, -7930], [7922, -7850], [7914, -7770], [7906, -7690], [7780, -7470], [7700, -7436], [7620, -7402]]; // prettier-ignore
const makeMasts = (b) => MASTS.forEach(([x, z]) => makeMast(b, x, z, 25));
/** Their shadows on the ground are those of boxes: x, z, width, depth, direction, height */
export const AIRPORT_BOXES = [
  [7772, -7800, 118, 320, -0.1, 14],
  [7690, -7588, 230, 74, 0.41, 14],
  [7815, -8090, 80, 210, -0.1, 11],
];
export const AIRPORT_ROOFS = [[7764, -7800, 140, 330, -0.1, 18]];
export const AIRPORT = { buildings: [makeTerminal, makeMasts], planes: PLANES, lamps: MASTS.map(([x, z]) => [x, 25, z]) };
