import { makeMast } from '../../../src/engine/city/airport-parts.js';
import { GLOW, PIERS } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { PLANES } from './map.js';
import { BRIDGES, FORECOURT, LEVEL } from './roads.js';
import { makeTerminal } from './terminal.js';

/** Rajiv Gandhi International Airport: its terminal, in metres of the map, and the control tower */
export { BRIDGES as AIRPORT_ROADS };

const CONCRETE = [0.42, 0.42, 0.41],
  GLASS = [0.045, 0.08, 0.085],
  STEEL = [0.55, 0.56, 0.56];
/** 75 metres of concrete with slits, and a head in steps that grows wider */
const makeControlTower = (b, x, z) => {
  const at = [x, 0, z];
  b.box([46, 8, 30], [x + 6, 0, z + 16], [0.46, 0.455, 0.44], { wall: PIERS, bay: 5, storey: 4 });
  b.round([[5.4, 0], [4.7, 14], [4.5, 48], [4.7, 52]], at, CONCRETE, { sides: 24 }); // prettier-ignore
  for (let i = 0; i < 9; i++)
    for (const side of [-1, 1]) b.box([1.1, 2.8, 0.4], [x, 8 + i * 4.7, z + side * 4.55], [0.06, 0.07, 0.08]);
  [[4.7, 52, 6.2], [6.1, 55.4, 7.5], [7.4, 58.8, 8.6]].forEach(([from, y, to]) => {
    b.round([[from, 0], [to, 2.6]], [x, y, z], GLASS, { sides: 24, wall: GLOW }); // prettier-ignore
    b.round([[to, 0], [to + 0.35, 0.2], [to + 0.35, 0.8], [to - 0.2, 0.8]], [x, y + 2.6, z], CONCRETE, { sides: 24 }); // prettier-ignore
  }); // prettier-ignore
  b.round([[7.6, 0], [8.9, 4.6]], [x, 62.2, z], GLASS, { sides: 24, wall: GLOW }); // prettier-ignore
  b.round([[9.3, 0], [9.3, 1], [4, 2], [0, 2.2]], [x, 66.8, z], CONCRETE, { sides: 24 }); // prettier-ignore
  strut(b, [x, 68, z], [x, 75, z], 0.2, 0.07, STEEL, 5);
};
/** The flag on its lawn in front of the terminal */
const makeFlag = (b, x, z) => {
  const [low, long, stripe] = [23, 12, 2.7];
  b.round([[8, 0], [8, 0.5], [7.6, 0.5], [0, 0.6]], [x, 0, z], [0.42, 0.4, 0.37], { sides: 28 }); // prettier-ignore
  strut(b, [x, 0.5, z], [x, low + stripe * 3 + 1, z], 0.3, 0.14, STEEL, 10);
  [[0.05, 0.26, 0.06], [0.66, 0.66, 0.64], [0.85, 0.27, 0.03]].forEach((colour, row) => {
    for (let i = 0; i < 8; i++) {
      const [p, q] = [i, i + 1].map((k) => [x + 0.2 + (k * long) / 8, z + Math.sin(k * 1.1) * 0.08 * k]),
        [y0, y1] = [row, row + 1].map((k) => low + k * stripe);
      b.quad([[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], colour);
      b.quad([[q[0], y0, q[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]]], colour);
    }
  }); // prettier-ignore
};
const MASTS = [
  ...[-3840, -3720, -3600, -3480, -3360, -3240, -3120, -3000, -2880, -2760, -2640].map((x) => [x, 20588]),
  [-3860, 20420], [-3830, 20290], [-3650, 20320], [-2800, 20300], [-2650, 20330], [-2600, 20440],
]; // prettier-ignore
const makeGrounds = (b) => {
  makeControlTower(b, -4069, 20451);
  makeFlag(b, -3240, 20198);
  for (const [x, z] of MASTS) makeMast(b, x, z);
};
/** Their shadows on the ground are those of boxes: x, z, width, depth, direction, height */
const [west, east, north, south] = FORECOURT;
export const AIRPORT_BOXES = [
  [-3247, 20378, 320, 104, 0, 22],
  [-3247, 20446, 210, 74, 0, 25],
  [-3560, 20448, 250, 52, 0, 16],
  [-3712, 20424, 114, 100, 0.33, 16],
  [-3000, 20444, 200, 52, 0, 16],
  [-2770, 20415, 140, 104, -0.33, 16],
  [-3470, 20351, 90, 110, 0, 13],
  [-3045, 20366, 70, 44, 0, 9],
  [(west + east) / 2, (north + south) / 2, east - west, south - north, 0, LEVEL],
];
export const AIRPORT_ROOFS = [[(west + east) / 2, 20283, east - west, 92, 0, 23]];
export const AIRPORT = {
  buildings: [makeTerminal, makeGrounds],
  planes: PLANES,
  lamps: MASTS.map(([x, z]) => [x, 25, z]),
};
