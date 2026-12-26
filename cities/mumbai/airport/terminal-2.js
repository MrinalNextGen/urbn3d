import { deck } from '../../../src/engine/city/bridge-model.js';
import {
  between,
  cut,
  flatRoof,
  floorUnderRoof,
  grown,
  isWithin,
  level,
  makeGate,
  parkingDeck,
  rim,
  sheet,
} from '../../../src/engine/city/airport-parts.js';
import { COFFERS, COLUMNS, GLOW, HALL, HEDGE, METAL } from '../../../src/engine/city/landmark-builder.js';
import { rectangle } from '../../../src/engine/city/landmark-parts.js';
import { GATES, OUTLINES } from './map.js';
import { LEVEL, RAMPS } from './roads.js';

/*
 * Terminal 2, by Skidmore, Owings & Merrill: an X with one roof over its head, on thirty white columns that open up into it like the feathers of
 * a peacock. Cars drive up to the fourth floor and stop between two rows of them. Outlines are from the map, the skylights from above
 */

const ROOF = [0.375, 0.355, 0.31],
  RIB = [0.46, 0.44, 0.395],
  WHITE = [0.72, 0.71, 0.68],
  GLASS = [0.1, 0.108, 0.1],
  PANE = [0.2, 0.195, 0.175],
  INSIDE = [0.5, 0.45, 0.35],
  WALL = [0.42, 0.41, 0.39],
  PAVING = [0.42, 0.4, 0.37],
  CONCRETE = [0.4, 0.39, 0.37],
  LAWN = [0.07, 0.13, 0.04];
const AXIS = 479.5, // metres of the map: the middle of the head
  SOFFIT = LEVEL + 14,
  TOP = SOFFIT + 5,
  GLASS_LINE = -4326; // the doors

/** The edge of the great roof: half of it, [metres from the axis, z] */
const HALF = [[0, -4439], [60, -4439], [95, -4438.6], [113, -4436], [129, -4430], [144, -4420], [156, -4407], [165, -4391], [169.5, -4374], [169, -4356], [165, -4340], [158, -4324], [139, -4286], [120, -4248], [107, -4224], [96, -4207], [83, -4194], [67, -4185], [46, -4179], [23, -4177], [0, -4176.5]]; // prettier-ignore
const HEAD = [...HALF.map(([x, z]) => [AXIS + x, z]), ...HALF.slice(1, -1).toReversed().map(([x, z]) => [AXIS - x, z])]; // prettier-ignore

/** Where the large skylights are: rows of [z, how many], 34 metres from one to the next. The first two rows stand on both sides of the road */
const ROWS = [[-4401, 9], [-4336.5, 9], [-4271, 7], [-4208, 3]], // prettier-ignore
  DOMES = ROWS.flatMap(([z, count]) => Array.from({ length: count }, (_, i) => [AXIS + (i - (count - 1) / 2) * 34, z]));

/** A glass tent of 24 by 35 metres with a point to the north and one to the south */
const makeDome = (b, x, z) => {
  const [HALF_WIDTH, HALF_LENGTH, PIECES] = [11.8, 17.4, 28];
  const ring = (size, up) =>
    Array.from({ length: PIECES }, (_, i) => {
      const v = Math.cos((i / PIECES) * 2 * Math.PI),
        side = i * 2 > PIECES ? -1 : 1;
      return [x + side * HALF_WIDTH * (1 - Math.abs(v) ** 1.35) ** 0.92 * size, TOP + up, z + v * HALF_LENGTH * size];
    });
  sheet(b, [ring(1.05, 0.02), ring(1.03, 0.75), ring(0.96, 0.8)], RIB, { isRing: true });
  sheet(b, [ring(0.96, 0.8), ring(0.7, 2), ring(0.4, 3.3), ring(0.03, 4.6)], GLASS, {
    wall: GLOW,
    isRing: true,
    uvs: (row, i) => [i, row * 2],
  });
};
/** The many small ones between them, like diamonds */
const makePanes = (b, y, places) => {
  for (const [x, z] of places)
    b.quad([[x - 2.1, y, z], [x, y, z + 2.9], [x + 2.1, y, z], [x, y, z - 2.9]], PANE, { wall: GLOW }); // prettier-ignore
};
const makeRoof = (b) => {
  const flat = grown(HEAD, -4.5);
  // a thick round edge, white from below
  rim(b, HEAD, SOFFIT, [[-13, 0], [-8, 0.25], [-4, 0.9], [-1.4, 1.9], [0, 3.1], [-0.3, 3.9], [-1.6, 4.6], [-4.5, 5]], WHITE); // prettier-ignore
  level(b, flat, TOP, ROOF, { wall: METAL });
  level(b, grown(HEAD, -13), SOFFIT, WHITE, { wall: COFFERS, isCeiling: true });
  for (const [x, z] of DOMES) makeDome(b, x, z);
  const inner = grown(HEAD, -12),
    panes = [];
  for (let row = 0; row < 32; row++)
    for (let i = -15; i <= 15; i++) {
      const [x, z] = [AXIS + (i + (row % 2 ? 0.5 : 0)) * 11.33, -4428 + row * 7.8],
        isFree = DOMES.every(([dx, dz]) => Math.abs(x - dx) / 15 + Math.abs(z - dz) / 23 > 1.02);
      if (isFree && isWithin(inner, x, z)) panes.push([x, z]);
    }
  makePanes(b, TOP + 0.18, panes);
};
/** A column that opens up into the ceiling. The diamonds on it grow with it */
const makeColumn = (b, x, z) =>
  b.round(
    [[3.1, 0], [2.5, 2], [2.35, 5], [2.6, 7.4], [3.4, 9.2], [5, 10.8], [7.4, 12], [10.6, 13], [14, 13.6], [17, 13.9]], // prettier-ignore
    [x, LEVEL, z],
    WHITE,
    { sides: 26, wall: COFFERS, windows: 13, inMetres: true },
  );

/** The fourth floor: the road between two rows of columns, and the doors */
const makeForecourt = (b) => {
  const floor = cut(grown(HEAD, -6), GLASS_LINE - 14, false);
  floorUnderRoof(b, floor, LEVEL);
  rim(b, floor, LEVEL - 2.2, [[0, 0], [0.5, 0.3], [0.5, 3.3], [0.1, 3.3], [0.1, 2.2]], WHITE); // prettier-ignore
  level(b, floor, LEVEL - 2.2, CONCRETE, { isCeiling: true });
  // the islands where people get out
  for (const [z, wide, long] of [
    [-4401, 9, 290],
    [-4379, 4, 296],
    [-4341, 17, 318],
  ]) {
    b.box([long, 0.16, wide], [AXIS, LEVEL, z], PAVING, {}, false);
    floorUnderRoof(
      b,
      rectangle(long, wide).map(([dx, dz]) => [AXIS + dx, z + dz]),
      LEVEL + 0.16,
      { isPaved: true },
    );
  }
  for (const z of [-4412, -4389, -4368, -4360])
    for (let x = AXIS - 140; x < AXIS + 140; x += 9) floorUnderRoof(b, [[x, z], [x + 3, z], [x + 3, z + 0.16], [x, z + 0.16]], LEVEL + 0.05, { isPaved: true }); // prettier-ignore
  for (const [z] of ROWS.slice(0, 2))
    for (const [x] of DOMES.filter((dome) => dome[1] == z)) makeColumn(b, x, z == ROWS[1][0] ? z - 7 : z);
  for (let i = -5; i <= 5; i++) {
    b.box([7, 3.4, 4], [AXIS + i * 27, LEVEL, GLASS_LINE - 1.4], [0.2, 0.2, 0.2], { wall: GLOW, bay: 2, storey: 3.4 }, WHITE);
  }
  // clear glass up to the ceiling, all around the hall
  const hall = cut(grown(HEAD, -11), GLASS_LINE, true);
  b.walls(hall, LEVEL - 1, SOFFIT - LEVEL + 1.05, INSIDE, { wall: HALL }, false);
};

/** The narrow parts with the gates, under one lower roof */
const makeConcourses = (b) => {
  const [FLOOR, EAVES] = [5, 16.4];
  const body = cut(OUTLINES.t2, GLASS_LINE + 2, true),
    arm = [[640, -4330], [650, -4310], [728, -4436.5], [706, -4436]]; // prettier-ignore
  for (const outline of [body, arm]) {
    b.walls(outline, 0, FLOOR, WALL, { wall: COLUMNS, bay: 9, storey: FLOOR }, false);
    b.walls(outline, FLOOR, EAVES - FLOOR, INSIDE, { wall: HALL }, false);
    rim(b, outline, FLOOR - 0.5, [[0, 0], [0.7, 0.1], [0.7, 0.9], [0, 1]], WHITE); // prettier-ignore
    flatRoof(b, outline, EAVES, ROOF, { thick: 1.5, over: 2.6, wall: METAL, edge: RIB });
  }
  // a second, higher roof leaves a channel along the edge
  const upper = cut(grown(body, -9), -4300, true);
  rim(b, upper, EAVES + 1.5, [[0.4, 0], [0.4, 1.5], [0, 1.9], [-1.4, 2.3]], RIB); // prettier-ignore
  level(b, grown(upper, -1.4), EAVES + 3.8, ROOF, { wall: METAL });
  const y = EAVES + 3.8,
    panes = [];
  for (let row = 0; row < 14; row++)
    for (let i = -4; i <= 4; i++) panes.push([AXIS + (i + (row % 2 ? 0.5 : 0)) * 12.5, -4160 + row * 11.5]);
  const free = grown(upper, -7);
  makePanes(b, y + 0.16, panes.filter(([x, z]) => isWithin(free, x, z))); // prettier-ignore
  // ribs across the two legs
  for (const [[ax, az], [bx, bz], wide] of [
    [[402, -3939], [214, -3795], 27],
    [[586, -3955], [686, -3892], 20],
  ]) {
    const long = Math.hypot(bx - ax, bz - az),
      angle = Math.atan2(bz - az, bx - ax);
    for (let at = 0; at < long; at += 11) {
      b.moveTo(between(ax, bx, at / long), between(az, bz, at / long), angle);
      b.box([0.9, 0.45, wide], [0, y, 0], RIB);
      b.box([3.4, 0.5, 5], [5.5, y, 0], RIB, {}, PANE);
    }
    b.moveTo(0, 0);
  }
};

/** Cars under a garden, between the doors and the river */
const makeCarPark = (b) => {
  const { parking } = OUTLINES,
    HIGH = 9;
  parkingDeck(b, parking, HIGH, 3, CONCRETE, LAWN);
  const y = HIGH;
  b.box([15, 0.2, 58], [AXIS - 8, y, -4482], PAVING);
  for (const x of [-150, -96, 80, 134]) b.box([5, 0.2, 40], [AXIS - 8 + x, y, -4483], PAVING);
  for (const z of [-4500, -4468]) b.box([330, 0.24, 4], [AXIS - 14, y, z], PAVING);
  for (let i = 0; i < 17; i++)
    for (const z of [-4491, -4478])
      if (Math.abs(i - 8) > 0.5)
        b.round([[2.6, 0], [3, 0.8], [2.2, 1.7], [0, 2.1]], [306 + i * 20.5, y, z], [0.07, 0.13, 0.03], { sides: 10, wall: HEDGE }); // prettier-ignore
  for (const x of [376, 575]) {
    for (const [px, pz] of [[-17, -5], [17, -5], [-17, 5], [17, 5]]) b.box([0.5, 4.4, 0.5], [x + px, y, -4456 + pz], WHITE); // prettier-ignore
    b.box([40, 0.5, 13], [x, y + 4.4, -4456], WHITE, {}, [0.2, 0.21, 0.21]);
  }
};
export const makeTerminal2 = (b) => {
  makeRoof(b);
  makeForecourt(b);
  makeConcourses(b);
  makeCarPark(b);
  for (const ramp of RAMPS) deck(b, ramp, { colour: [0.5, 0.49, 0.46], thick: 1.7, pier: { every: 34, width: 2.4 } });
  for (const gate of GATES) if (gate.path[0][0] > -1000) makeGate(b, gate, [0.56, 0.55, 0.53], { floor: 5 });
};
