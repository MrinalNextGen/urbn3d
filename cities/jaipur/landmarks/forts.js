import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { hillAt } from '../../../src/engine/city/hill-height.js';
import { ARCADE, JALI, NICHES, PANELS, STONE as BLOCKS, WATER } from '../../../src/engine/city/landmark-builder.js';
import { chhatri } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { bangla, finial, jharokha, plot, rampart, roofAround } from '../../../src/engine/city/palace-parts.js';
import OUTLINES from './outlines.json';
import { WHITE, open } from './pink.js';

/* The forts on the hills. Walls and yards stand where OpenStreetMap has them, looks after photos on Wikimedia Commons */

const HONEY = [0.5, 0.36, 0.19], // the plaster of Amber
  PALE = [0.58, 0.46, 0.29],
  WALL = [0.36, 0.25, 0.155],
  RUST = [0.4, 0.22, 0.12],
  OCHRE = [0.6, 0.37, 0.14],
  LEAD = [0.2, 0.19, 0.185];

/* Amber: four yards one behind the other on a ridge above the lake */
const AMBER = { x: 3122, z: -7820, angle: 0, up: 48 },
  LONG = -0.99, // where the long side of the palace runs, from the south to the north
  here = (outline) => outline.map(([x, z]) => [x - AMBER.x, z - AMBER.z]);
const inYard = (outline, x, z) =>
  outline.reduce((isIn, [px, pz], i) => {
    const [qx, qz] = outline[(i + 1) % outline.length];
    return pz > z != qz > z && x < ((qx - px) * (z - pz)) / (qz - pz) + px ? !isIn : isIn;
  }, false);
const YARDS = Object.fromEntries(Object.entries(OUTLINES.amber).map(([name, line]) => [name, here(line)]));
/** The walls of a yard, seen from inside it: arches below, latticed windows above */
const yardWalls = (b, outline, floor, high, colour = HONEY) => {
  b.walls(outline, floor, high * 0.52, colour, { wall: ARCADE, bay: 3.6, storey: high * 0.52 }, false);
  b.walls(outline, floor + high * 0.52, high * 0.48, colour, { wall: NICHES, bay: 2, storey: high * 0.48 }, false);
  rim(b, outline, floor + high * 0.52, [[0, 0], [-0.9, -0.2], [-0.9, 0], [0, 0.3]], PALE); // prettier-ignore
};
const amberFort = {
  ...{ ...AMBER, room: [1, 1] },
  boxes: [
    [0, 0, 62, 230, 78],
    [70, -110, 62, 90, 74],
  ],
  people: [
    ...crowd([18, -150, 110, -40], 60, { isFree: (x, z) => inYard(YARDS.jaleb, x, z) }),
    ...crowd([0, -60, 65, 10], 34, { seed: 4, isFree: (x, z) => inYard(YARDS.people, x, z) }),
    ...crowd([-36, -15, 36, 55], 12, { seed: 6, isFree: (x, z) => inYard(YARDS.garden, x, z) }),
  ],
  make(b) {
    const { x, z, up } = AMBER,
      TOP = 13,
      outer = YARDS.outer,
      yards = [YARDS.manSingh, YARDS.garden, YARDS.people, YARDS.jaleb];
    // the high walls around it all, down into the rock, with ribs like buttresses
    b.walls(outer, -26, 26 + TOP, HONEY, { wall: BLOCKS }, false);
    rim(b, outer, TOP - 0.6, [[0, 0], [0.7, 0], [0.7, 0.5], [0, 0.6]], PALE); // prettier-ignore
    part.merlons(b, outer, TOP, PALE, { high: 1.6, every: 1.8 });
    outer.forEach((from, i) => {
      const to = outer[(i + 1) % outer.length],
        long = Math.hypot(to[0] - from[0], to[1] - from[1]);
      if (long < 14) return;
      const angle = Math.atan2(to[1] - from[1], to[0] - from[0]),
        count = Math.floor(long / 11);
      for (let k = 0; k < count; k++) {
        const share = (k + 0.5) / count,
          [px, pz] = [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share];
        b.moveTo(x + px, z + pz, angle + Math.PI, up);
        // rows of small windows, and a bay here and there
        for (const [y, w] of [[2.2, 1.1], [6.4, 1.5]]) for (const side of [-2.7, 0, 2.7]) b.box([w, 2, 0.3], [side, y, 0], [0.12, 0.085, 0.05]); // prettier-ignore
        if ((k + i) % 3 == 0) jharokha(b, { at: [0, 8.6, 0], wide: 3.4, out: 1.5, high: 3, colour: PALE, trim: WHITE });
        if ((k + i) % 3 == 1) b.tier([2.6, 3.4], [1.6, 1.2], 30, [5, -22, 0.2], WALL);
      }
    });
    b.moveTo(x, z, 0, up);
    // the roofs between the yards: walls of the yards look inwards
    const inside = outer.map(([px, pz]) => [px * 0.992, pz * 0.994]);
    for (const yard of yards) {
      yardWalls(b, yard, 0, TOP);
      level(b, yard, 0.1, [0.5, 0.42, 0.31]);
      part.merlons(b, yard, TOP, PALE, { high: 1, every: 1.4 });
    }
    roofAround(b, inside, yards, TOP - 0.3, [0.42, 0.33, 0.21]);
    // the yard of Man Singh with the pavilion in its middle, and small domes on the roofs of its twelve rooms
    part.hall(b, { x: 3088.6, z: -7741, angle: LONG, size: [11, 11], high: 4.6, bays: [3, 3], colour: PALE, trim: WHITE, plinth: 0.8, columns: 0.3, inner: 2 }); // prettier-ignore
    b.moveTo(x, z, 0, up);
    const around = grown(YARDS.manSingh, 6);
    around.forEach((from, i) => {
      const to = around[(i + 1) % around.length];
      for (const share of [0.02, 0.34, 0.66])
        chhatri(b, 1.9, 5.8, [from[0] + (to[0] - from[0]) * share, TOP + 0.3, from[1] + (to[1] - from[1]) * share], PALE, { dome: LEAD }); // prettier-ignore
    });
    // the Hall of Mirrors beside the garden, white with a curved roof, and the Hall of Pleasure opposite
    for (const [px, pz, turn, long, bays, roof] of [
      [3143, -7792, LONG - Math.PI, 24, 5, true],
      [3096, -7812, LONG, 24, 5, false],
    ]) {
      b.moveTo(px, pz, turn, up);
      part.arcade(b, { long, high: 7, deep: 7, bays, at: [0, 0.6, 0], colour: WHITE, trim: PALE, kind: 'cusped', columns: 0.36, roof: 0.6 }); // prettier-ignore
      b.box([long + 2, 0.6, 10], [0, 0, 0.6], WHITE);
      b.box([long, 3.6, 7], [0, 8.2, 0], PALE, { wall: JALI, bay: 2, storey: 3.6 });
      if (roof) bangla(b, [10, 7], 3, [0, 11.8, 0], LEAD, { finials: 3 });
      for (const side of [-1, 1]) chhatri(b, 1.7, 5, [side * (long / 2 - 2), 11.8, 0], PALE, { dome: LEAD });
    }
    // the garden: a star in the middle, beds along lines of marble
    b.moveTo(3113, -7802, LONG, up);
    b.box([22, 0.35, 26], [0, 0.1, 0], [0.09, 0.15, 0.045]);
    for (const w of [-7, 0, 7]) b.box([0.8, 0.2, 26], [w, 0.42, 0], WHITE);
    for (const d of [-9, 0, 9]) b.box([22, 0.2, 0.8], [0, 0.42, d], WHITE);
    b.round([[3.4, 0], [3.4, 0.9], [2.9, 0.9], [2.9, 0.75], [0, 0.75]], [0, 0.1, 0], WHITE, { sides: 8 }); // prettier-ignore
    b.round(
      [
        [2.8, 0.92],
        [0, 0.92],
      ],
      [0, 0, 0],
      [0.04, 0.1, 0.1],
      { sides: 8, wall: WATER },
    );
    // Ganesh Pol, painted all over: a high niche between two pairs of windows, a gallery with lattices and three roofs
    b.moveTo(3133, -7826, LONG + Math.PI / 2, up);
    ganeshPol(b);
    // the hall where the king heard his people: rows of red columns under a roof of marble
    part.hall(b, { x: 3170, z: -7843.5, angle: LONG, size: [21, 27], high: 6.6, bays: [5, 7], colour: [0.42, 0.24, 0.17], trim: PALE, roof: PALE, plinth: 1.4, columns: 0.42, inner: 5 }); // prettier-ignore
    b.moveTo(3170, -7843.5, LONG, up);
    part.merlons(b, plot(23, 29), 9.4, PALE, { high: 1.2, every: 1.3 });
    // the Lion Gate with its double stairs, and the gates of the sun and the moon at the great yard
    for (const [px, pz, turn, high] of [
      [3143.5, -7879, LONG + Math.PI, 14],
      [3212, -7890, LONG + Math.PI / 2, 18],
      [3164.5, -7950, LONG - Math.PI / 2, 18],
    ]) {
      for (const flip of [0, Math.PI]) {
        b.moveTo(px, pz, turn + flip, up);
        part.portal(b, { wide: 13, high, thick: 9, open: 5, spring: 5, rise: 3, at: [0, 0, 1], colour: HONEY, trim: WHITE, isOpen: true, frame: 0.3 }); // prettier-ignore
        part.merlons(b, [[-6.5, 5.5], [6.5, 5.5]], high, PALE, { high: 1.6, every: 1.4, isLine: true }); // prettier-ignore
        for (const side of [-1, 1]) jharokha(b, { at: [side * 4.4, 7, 5.5], wide: 2.6, out: 1.1, high: 3, colour: PALE, trim: WHITE }); // prettier-ignore
      }
      b.moveTo(px, pz, turn, up);
      for (const side of [-1, 1]) chhatri(b, 2.1, 6.6, [side * 4.2, high, 0], PALE);
    }
    b.moveTo(3147, -7886, LONG + Math.PI, up);
    part.flight(b, 14, 4, [0, 0.1, -13], PALE, { going: 0.6 });
    // towers with a pavilion where the walls turn
    b.moveTo(x, z, 0, up);
    for (const [px, pz] of [
      [2997, -7697],
      [3042, -7665],
      [3115.6, -7740],
      [3144, -7771],
      [3192, -7840],
      [3217, -7889],
      [3247.8, -7938.3],
      [3188.7, -7978],
      [3143, -7943],
      [3105, -7884],
      [3059, -7811],
      [3027, -7757],
    ]) {
      // prettier-ignore
      b.round([[4.8, -24], [4, TOP + 0.4], [4.4, TOP + 0.7], [4.4, TOP + 1.7], [0, TOP + 1.7]], [px - x, 0, pz - z], HONEY, { sides: 12, wall: BLOCKS }); // prettier-ignore
      chhatri(b, 2.7, 8, [px - x, TOP + 1.7, pz - z], PALE);
    }
  },
};
const ganeshPol = (b) => {
  const fresco = [0.52, 0.33, 0.22],
    green = [0.05, 0.13, 0.11];
  b.box([24, 1.8, 11], [0, 0, 0], WHITE);
  part.flight(b, 8, 1.8, [0, 0, 5.5], WHITE, { going: 0.42 });
  part.portal(b, { wide: 9, high: 12.4, thick: 9, deep: 3.4, open: 6, spring: 5.6, rise: 3.4, at: [0, 1.8, 0], colour: fresco, trim: WHITE, frame: 0.3, wall: PANELS, door: [2.4, 2.4, 1.4] }); // prettier-ignore
  for (const side of [-1, 1]) {
    for (const [y, high] of [[1.8, 5.6], [7.4, 6.8]]) // prettier-ignore
      part.portal(b, { wide: 7.4, high, thick: 9, deep: 1.6, open: 4.2, spring: high * 0.42, rise: high * 0.26, at: [side * 8.2, y, 0], colour: fresco, trim: WHITE, frame: 0.22, wall: PANELS, door: [1.6, 1.8, 1] }); // prettier-ignore
    for (const px of [3.9, 6.6, 9.8]) b.box([1.6, 0.9, 0.14], [side * px, 2.2, 4.55], green);
  }
  // the gallery from which the ladies looked down
  b.box([24.4, 0.4, 9.6], [0, 14.2, 0], WHITE);
  part.arcade(b, { long: 9, high: 4.4, deep: 8.6, bays: 3, at: [0, 14.6, 0], colour: PALE, trim: WHITE, roof: 0.5 });
  for (const side of [-1, 1]) {
    b.round(
      [
        [4, 14.6],
        [4, 19],
      ],
      [side * 8.2, 0, 1],
      PALE,
      { sides: 8, wall: JALI, windows: 16 },
    );
    b.round(
      [
        [4.9, 19],
        [4.9, 19.3],
        [3.9, 19.5],
      ],
      [side * 8.2, 0, 1],
      WHITE,
      { sides: 8 },
    );
    part.bulb(b, 3.7, 3.4, [side * 8.2, 19.4, 1], LEAD, { isLow: true, sides: 18 });
  }
  bangla(b, [10.4, 9.4], 2.4, [0, 19.6, 0], LEAD, { finials: 3, droop: 0.15 });
};

/** The Water Palace: five floors, four of them under the water of the Man Sagar, with a garden on the roof */
const JAL = { x: 2694.6, z: -4201.4, angle: 0.115 };
const jalMahal = {
  ...{ ...JAL, room: [90, 90] },
  boxes: [[0, 0, 58, 58, 9]],
  trees: scatterTrees([-22, -22, 22, 22], 16, { kinds: ['round', 'umbrella'], high: [6, 9], seed: 3 }).map((tree) => [
    ...tree.slice(0, 3),
    tree[3] + 8,
  ]),
  make(b) {
    const { x, z, angle } = JAL,
      SIZE = 56,
      half = SIZE / 2,
      sand = [0.56, 0.4, 0.21];
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      // open arches just above the water, a high wall with painted stairs, a gallery in the middle
      part.arcade(b, { long: SIZE - 6, high: 3.2, deep: 3, bays: 15, at: [0, 0.2, half - 1.5], colour: sand, trim: PALE, share: 0.66, spring: 0.5, rise: 0.34, roof: 0.3 }); // prettier-ignore
      b.box([SIZE - 6, 5, 2.4], [0, 3.7, half - 1.6], sand);
      for (const end of [-1, 1]) {
        for (let i = 0; i < 12; i++) b.box([1.05, 0.3, 0.2], [end * (6.5 + i * 0.95), 8 - i * 0.36, half - 0.35], PALE);
        for (const px of [9, 14, 19]) b.box([1.1, 1.6, 0.2], [end * px, 4.3, half - 0.42], [0.1, 0.07, 0.04]);
      }
      part.merlons(b, [[-half + 3, half - 0.4], [half - 3, half - 0.4]], 8.7, PALE, { high: 0.9, every: 1.1, isLine: true }); // prettier-ignore
      b.box([9, 9.6, 4], [0, 0, half - 1], sand);
      part.arcade(b, { long: 8.4, high: 3.4, deep: 1.6, bays: 3, at: [0, 5.2, half + 1.3], colour: PALE, trim: WHITE, kind: 'cusped', columns: 0.18, roof: 0.3 }); // prettier-ignore
      bangla(b, [9.4, 5.6], 2.6, [0, 10.6, half - 0.6], PALE, { finials: 3 });
      b.box([8.6, 1.6, 4.6], [0, 9, half - 0.8], PALE, { wall: ARCADE, bay: 1.2, storey: 1.6 });
      // round towers with a pavilion on the corners
      b.round([[3.6, 0], [3.5, 8.8], [4, 9.1], [4, 9.7], [0, 9.7]], [half, 0, half], sand, { sides: 16, wall: NICHES, windows: 12 }); // prettier-ignore
      chhatri(b, 2.9, 7.4, [half, 9.7, half], PALE, { dome: PALE, kind: 'half' });
      finial(b, [half, 17, half], 1.6);
    }
    b.moveTo(x, z, angle);
    level(b, plot(SIZE - 4, SIZE - 4), 7.6, [0.11, 0.16, 0.05]);
    for (const turn of [0, Math.PI / 2]) {
      b.moveTo(x, z, angle + turn);
      b.box([SIZE - 6, 0.15, 3], [0, 7.6, 0], WHITE);
    }
  },
};

/* Jaigarh: three kilometres of red walls on the ridge above Amber, with halls, gardens and the largest cannon on wheels */
const jaigarh = {
  ...{ x: 2640, z: -7690, angle: 0, room: [1, 1] },
  boxes: OUTLINES.jaigarhHalls.map((line) => {
    const [xs, zs] = [0, 1].map((k) => line.map((p) => p[k])),
      [west, east, north, south] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
    return [(west + east) / 2 - 2640, (north + south) / 2 + 7690, (east - west) * 0.8, (south - north) * 0.8, 190];
  }),
  make(b) {
    b.moveTo(0, 0);
    // a wall that is on the map twice, once for each side, is built once
    const built = [];
    for (const line of OUTLINES.jaigarh) {
      const runs = [[]];
      line.forEach((point, i) => {
        const next = line[Math.min(i + 1, line.length - 1)],
          middle = [(point[0] + next[0]) / 2, (point[1] + next[1]) / 2],
          isDouble = built.some(([px, pz]) => Math.hypot(px - middle[0], pz - middle[1]) < 9);
        runs.at(-1).push(point);
        if (isDouble) runs.push([]);
      });
      const mine = runs.filter((run) => run.length > 1);
      for (const run of mine) {
        rampart(b, run, 7, 2.6, RUST, { towers: 85, tower: 5 });
        for (let i = 1; i < run.length; i++) {
          const long = Math.hypot(run[i][0] - run[i - 1][0], run[i][1] - run[i - 1][1]);
          for (let at = 0; at <= long; at += 6) built.push([0, 1].map((k) => run[i - 1][k] + ((run[i][k] - run[i - 1][k]) * at) / long)); // prettier-ignore
        }
      }
    }
    // its halls, in orange plaster with small square windows
    for (const line of OUTLINES.jaigarhHalls) {
      const floor = Math.max(...line.map(([px, pz]) => hillAt(px, pz)));
      b.moveTo(0, 0, 0, floor);
      b.walls(line, -14, 14, WALL, { wall: BLOCKS }, false);
      b.walls(line, 0, 7.4, OCHRE, { wall: NICHES, bay: 3, storey: 3.7 }, [0.42, 0.3, 0.17]);
      rim(b, line, 7.4, [[0, -0.3], [0.7, -0.3], [0.7, -0.1], [0, 0.2]], PALE); // prettier-ignore
      part.merlons(b, line, 7.4, OCHRE, { high: 1.2, every: 1.5 });
    }
    // the flag tower at the edge, and the pavilions of the garden
    const place = (px, pz) => (b.moveTo(px, pz, 0.35, hillAt(px, pz)), [0, 0, 0]);
    place(2514, -7488);
    b.tier([7, 7], [6, 6], 24, [0, -4, 0], RUST, { wall: BLOCKS });
    part.merlons(b, plot(6.2, 6.2), 20, RUST, { high: 1.4, every: 1.4 });
    b.round([[0.12, 0], [0.06, 9]], [0, 20, 0], [0.6, 0.6, 0.6], { sides: 5 }); // prettier-ignore
    b.box([3, 1.8, 0.06], [1.5, 27, 0], [0.6, 0.25, 0.05]);
    for (const [px, pz] of [
      [2696, -7768],
      [2726, -7798],
      [2668, -7822],
      [2698, -7834],
    ]) {
      // prettier-ignore
      place(px, pz);
      b.round(
        [
          [4.4, -10],
          [4, 9.6],
          [4.4, 10],
          [0, 10],
        ],
        [0, 0, 0],
        OCHRE,
        { sides: 8, wall: NICHES, windows: 8 },
      );
      chhatri(b, 3, 8, [0, 10, 0], OCHRE);
    }
    // Jaivana, cast in 1720, under its roof of sheet
    place(2478, -7160);
    b.moveTo(2478, -7160, 0.3, hillAt(2478, -7160));
    for (const side of [-1, 1]) {
      b.moveTo(2478, -7160, 0.3 + (side < 0 ? Math.PI : 0), hillAt(2478, -7160));
      b.box([0.5, 2.8, 0.5], [5, 0, 1.6], LEAD);
      b.box([0.5, 2.8, 0.5], [-5, 0, 1.6], LEAD);
    }
    b.box([13, 0.3, 6], [0, 2.8, 0], [0.4, 0.4, 0.4]);
    b.tier([1.4, 1.4], [0.9, 0.9], 1.4, [-1, 0, 0], [0.16, 0.12, 0.08]);
  },
};

/* Nahargarh above the pink city: a wall along the edge of the ridge, and a palace of nine equal suites for nine queens */
const nahargarh = {
  ...{ x: -330, z: -2440, angle: 0, room: [1, 1] },
  boxes: [[0, 0, 90, 90, 175]],
  make(b) {
    b.moveTo(0, 0);
    for (const line of OUTLINES.nahargarh) rampart(b, line, 6.4, 2.6, WALL, { towers: 95, tower: 5.4 });
    const line = OUTLINES.madhavendra,
      floor = Math.max(...line.map(([px, pz]) => hillAt(px, pz))) + 0.5;
    b.moveTo(0, 0, 0, floor);
    b.walls(line, -24, 24, WALL, { wall: BLOCKS }, false);
    b.walls(line, 0, 9.6, OCHRE, { wall: NICHES, bay: 3.2, storey: 4.8 }, [0.47, 0.35, 0.2]);
    for (const y of [4.8, 9.4]) rim(b, line, y, [[0, -0.3], [1, -0.45], [1, -0.25], [0, 0.2]], LEAD); // prettier-ignore
    b.walls(line, 9.6, 1.1, OCHRE, { wall: JALI, bay: 1.2, storey: 1.1 }, false);
    // the rooms on the roof, each with a curved roof between small domes and thin spires
    line.forEach((from, i) => {
      const to = line[(i + 1) % line.length],
        long = Math.hypot(to[0] - from[0], to[1] - from[1]);
      if (long < 24) return;
      const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
      for (let k = 0; k < Math.floor(long / 17); k++) {
        const share = (k + 0.5) / Math.floor(long / 17),
          [px, pz] = [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share],
          out = [Math.cos(angle + Math.PI / 2) * 5, Math.sin(angle + Math.PI / 2) * 5],
          isIn = inYard(line, px + out[0], pz + out[1]) ? 1 : -1;
        b.moveTo(px + out[0] * isIn, pz + out[1] * isIn, angle, floor);
        b.box([9, 3.6, 6], [0, 9.7, 0], OCHRE, { wall: ARCADE, bay: 3, storey: 3.6 });
        bangla(b, [9.8, 7], 2.3, [0, 13.3, 0], LEAD, { finials: 3 });
        for (const side of [-1, 1]) {
          part.bulb(b, 1.5, 2, [side * 6.4, 11.4, 0], LEAD, { isLow: true, sides: 14 });
          b.box([3, 1.8, 3], [side * 6.4, 9.6, 0], OCHRE);
          b.tier([0.9, 0.9], [0.05, 0.05], 4.4, [side * 8.4, 10.6, 2], [0.7, 0.45, 0.1]);
        }
      }
    });
    const gate = OUTLINES.nahargarhGate,
      [gx, gz] = [0, 1].map((k) => gate.reduce((sum, p) => sum + p[k], 0) / gate.length);
    for (const flip of [0, Math.PI]) {
      b.moveTo(gx, gz, flip + 0.05, hillAt(gx, gz));
      part.portal(b, { wide: 15, high: 13, thick: 8, open: 5, spring: 5, rise: 3, at: [0, -1, 0], colour: OCHRE, trim: WHITE, isOpen: true }); // prettier-ignore
      part.merlons(b, [[-7.5, 4], [7.5, 4]], 12, OCHRE, { high: 1.5, every: 1.4, isLine: true }); // prettier-ignore
    }
  },
};

/* Galtaji: a temple in a gap of the hills, with pools fed by a spring */
const galta = {
  ...{ x: 3912, z: -168, angle: 1.2, room: [90, 70] },
  boxes: [
    [0, -12, 40, 12, 13],
    [-24, 8, 10, 26, 10],
  ],
  people: crowd([-12, 4, 24, 26], 16),
  make(b) {
    const { x, z, angle } = galta,
      up = hillAt(x, z),
      cream = [0.58, 0.46, 0.27];
    b.moveTo(x, z, angle, up);
    b.box([80, 12, 60], [0, -11.8, 0], WALL);
    for (const [px, pz, turn, long, floors] of [
      [0, -12, 0, 40, 3],
      [-24, 8, Math.PI / 2, 26, 2],
      [26, 6, -Math.PI / 2, 22, 2],
    ]) {
      b.moveTo(x, z, angle, up);
      const [cosine, sine] = [Math.cos(angle), Math.sin(angle)];
      b.moveTo(x + px * cosine - pz * sine, z + px * sine + pz * cosine, angle + turn, up);
      for (let floor = 0; floor < floors; floor++)
        part.arcade(b, { long: long - (floor > 1 ? 16 : 0), high: 4, deep: 9 - floor * 2, bays: Math.round(long / 4) - (floor > 1 ? 4 : 0), at: [0, 0.2 + floor * 4.4, -floor], colour: cream, trim: WHITE, kind: floor ? 'cusped' : 'pointed', roof: 0.4 }); // prettier-ignore
      for (const side of [-1, 1]) chhatri(b, 2.4, 6.6, [side * (long / 2 - 3), 0.2 + Math.min(2, floors) * 4.4, 0], cream);
      bangla(b, [8, 6], 2.2, [0, 0.2 + floors * 4.4, -floors + 1], cream, { finials: 3 });
    }
    b.moveTo(x, z, angle, up);
    part.pond(b, plot(20, 13, 2, 12), 0.5, cream, { wall: WATER });
  },
};
/** Garden pavilions at the foot of the hill: the fields of saffron in the lake of Amber */
const kesarKyari = {
  ...{ x: 3325, z: -7679, angle: LONG, room: [100, 60], isClear: true },
  trees: rowOfTrees([-34, -22], [34, -22], 11, { high: 6 }),
  make(b) {
    for (const [px, high, size] of [
      [-24, 1.2, 26],
      [4, 2.2, 26],
      [30, 3.2, 20],
    ]) {
      // prettier-ignore
      b.box([size, high, 46], [px, 0, 0], HONEY, { wall: BLOCKS }, [0.1, 0.17, 0.05]);
      for (let i = -3; i <= 3; i++) {
        b.box([size - 1, 0.25, 0.4], [px, high, i * 6.4], PALE);
        for (let k = -2; k <= 2; k++) b.round([[1.3, 0], [1.5, 0.3], [0.9, 0.8], [0, 0.9]], [px + k * (size / 5.4), high, i * 6.4 + 3], [0.05, 0.13, 0.035], { sides: 7 }); // prettier-ignore
      }
    }
  },
};

export const FORTS = [
  open(3130, -7825, LONG + Math.PI / 2, 130, 330),
  amberFort,
  kesarKyari,
  open(2640, -7690, 0.3, 150, 460),
  jaigarh,
  nahargarh,
  jalMahal,
  galta,
];
