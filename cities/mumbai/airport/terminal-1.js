import { level, makeGate, sheet } from '../../../src/engine/city/airport-parts.js';
import { BARE, COLUMNS, GLOW, HALL, METAL, PIERS, SOLAR } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { GATES, OUTLINES } from './map.js';

/* Terminal 1 in Santacruz: a long arched hall with slanting glass along the planes, an older one across it, and white tents over the arrivals */

const ROOF = [0.4, 0.385, 0.345],
  WHITE = [0.7, 0.69, 0.66],
  STEEL = [0.55, 0.55, 0.54],
  WALL = [0.47, 0.45, 0.41],
  GREY = [0.3, 0.29, 0.27],
  INSIDE = [0.33, 0.36, 0.36],
  DARK = [0.12, 0.13, 0.14];

/** [z, height] across the arched hall, from the road to the planes */
const ARCH = [[-3592, 9.2], [-3589, 12.6], [-3584, 15], [-3577, 16.9], [-3569, 17.6], [-3560, 17], [-3552, 15.2], [-3546, 12.6], [-3541.5, 9.6]]; // prettier-ignore
const makeArchedHall = (b) => {
  const [west, east] = [-1722, -1484],
    pieces = 20,
    along = Array.from({ length: pieces + 1 }, (_, i) => west + ((east - west) * i) / pieces);
  sheet(b, ARCH.toReversed().map(([z, y]) => along.map((x) => [x, y, z])), ROOF, { wall: METAL }); // prettier-ignore
  sheet(b, ARCH.map(([z, y]) => along.map((x) => [x, y - 0.7, z])), WHITE); // prettier-ignore
  // ribs on the outside, and the two ends in glass
  for (const x of along)
    ARCH.slice(1).forEach(([z, y], i) => strut(b, [x, ARCH[i][1] + 0.1, ARCH[i][0]], [x, y + 0.1, z], 0.28, 0.28, WHITE, 5));
  for (const x of [west + 1, east - 1])
    ARCH.slice(1).forEach(
      ([z, y], i) =>
      b.quad([[x, 4, ARCH[i][0]], [x, 4, z], [x, y - 0.7, z], [x, ARCH[i][1] - 0.7, ARCH[i][0]]], INSIDE, { wall: GLOW, across: 3, up: 4 }), // prettier-ignore
    );
  // the glass leans outwards towards the planes
  b.quad([[west, 4.6, -3546.5], [east, 4.6, -3548], [east, 11.4, -3544.2], [west, 11.4, -3543.2]], INSIDE, { wall: HALL }); // prettier-ignore
  b.quad(
    [
      [east, 4.6, -3588],
      [west, 4.6, -3588],
      [west, 11, -3589],
      [east, 11, -3589],
    ],
    INSIDE,
    { wall: HALL },
  );
};
/** Around the older hall: x along the road in front of it, z towards the planes */
const makeOldHall = (b) => {
  b.moveTo(-1482, -3580, Math.atan2(-0.861, 0.508));
  b.box([212, 7.2, 27], [76, 4.4, 16], INSIDE, { wall: HALL }, false);
  b.vault([216, 34, 6], [76, 11.6, 15], ROOF, { wall: METAL });
  for (let x = -26; x < 184; x += 12) b.box([0.6, 7.5, 0.6], [x, 4.4, -0.6], WHITE);
  b.box([200, 9.6, 62], [72, 0, 62], WALL, { wall: PIERS, bay: 7, storey: 4.8 }, GREY);
  for (let i = 0; i < 9; i++) b.box([9, 1.7, 5], [-12 + i * 21, 9.6, 48 + (i % 3) * 13], STEEL, {}, ROOF);
  b.box([170, 13, 46], [58, 0, 118], WALL, { wall: COLUMNS, bay: 10, storey: 6.5 }, false);
  level(b, [[-28, 94], [144, 94], [144, 142], [-28, 142]], 13.2, [0.36, 0.35, 0.33], { wall: SOLAR }); // prettier-ignore
  b.moveTo(0, 0);
};
/** The gates to the west: a flat hall in a white frame, and the way to it */
const makeWestPier = (b) => {
  b.box([117, 8.4, 24], [-1910.5, 4.2, -3545], INSIDE, { wall: HALL }, false);
  b.box([122, 1.1, 30], [-1910.5, 12.6, -3545.5], WHITE, {}, ROOF);
  b.box([102, 1.4, 11], [-1910.5, 13.7, -3547], WHITE, {}, DARK);
  b.box([134, 7, 11], [-1786, 4.2, -3548.5], INSIDE, { wall: GLOW, bay: 3, storey: 3.5 }, ROOF);
};
/** A roof of white cloth, drawn up to a point: 12 metres square */
const makeTent = (b, x, z, angle) => {
  b.moveTo(x, z, angle + Math.PI / 4);
  b.round([[8.5, 0], [5.4, 0.8], [2.8, 2.2], [1.1, 4.1], [0.45, 5.6]], [0, 6.6, 0], [0.78, 0.76, 0.7], { sides: 4, wall: BARE }); // prettier-ignore
  b.round([[0.24, 0], [0.16, 13]], [0, 0, 0], WHITE, { sides: 7 }); // prettier-ignore
  b.moveTo(0, 0);
};
const makeTents = (b) => {
  const angle = Math.atan2(59, 103),
    [cosine, sine] = [Math.cos(angle), Math.sin(angle)];
  for (const [[x, z], count] of [
    [[-1562.5, -3687], 9],
    [[-1573, -3646], 7],
  ])
    for (let i = 0; i < count; i++)
      for (const side of [-6, 6]) {
        const along = i * 12 + 8;
        makeTent(b, x + along * cosine - side * sine, z + along * sine + side * cosine, angle);
      }
};
export const makeTerminal1 = (b) => {
  b.walls(OUTLINES.t1, 0, 4.3, WALL, { wall: COLUMNS, bay: 9, storey: 4.3 }, GREY);
  b.box([88, 9, 50], [-1762, 4.3, -3612], WALL, { wall: PIERS, bay: 5, storey: 4.5 }, GREY);
  makeArchedHall(b);
  makeOldHall(b);
  makeWestPier(b);
  makeTents(b);
  for (const gate of GATES) if (gate.path[0][0] < -1000) makeGate(b, gate, [0.58, 0.57, 0.55]);
};
