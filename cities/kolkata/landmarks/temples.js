import { level, rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { ARCADE, ARCHES, CARVED, NICHES, PANELS, STONE } from '../../../src/engine/city/landmark-builder.js';
import { chhatri, dome, minaret } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { bangla, finial, plot, shikhara } from '../../../src/engine/city/palace-parts.js';
import { WHITE, portico } from './raj.js';

/* The temples and the great mosque of Kolkata. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

const CREAM = [0.62, 0.5, 0.35],
  RED = [0.31, 0.105, 0.08],
  TILE = [0.11, 0.17, 0.12],
  FLOOR = [0.45, 0.4, 0.35];
const SIDES = [0, 1, 2, 3].map((k) => [Math.round(Math.cos((k * Math.PI) / 2)), Math.round(Math.sin((k * Math.PI) / 2))]);

/** Walls under eaves bent like those of a hut of bamboo: highest in the middle of each side. bands: [from the edge, height, colour] */
const bentWalls = (b, [x, y, z], size, high, bow, colour, bands = [], look = {}) => {
  const count = 10,
    edge = (u) => high + bow * (1 - u * u);
  for (const [c, s] of SIDES) {
    // u goes along the side, out is away from its middle
    const put = (u, up, out) => [x + ((u * size) / 2) * c - out * s, y + up, z + ((u * size) / 2) * s + out * c];
    for (let i = 0; i < count; i++) {
      const [u, w] = [i, i + 1].map((k) => (k / count) * 2 - 1),
        half = size / 2;
      b.quad([put(u, 0, half), put(w, 0, half), put(w, edge(w), half), put(u, edge(u), half)], colour, look);
      for (const [down, tall, tint, stands = 0.3] of bands) {
        const [low, up] = [-down - tall, -down],
          out = half + stands,
          wide = 1 + (stands * 2) / size,
          far = (v, h) => put(v * wide, edge(v) + h, out);
        b.quad([far(u, low), far(w, low), far(w, up), far(u, up)], tint);
        b.quad([far(u, up), far(w, up), put(w, edge(w) + up, half - 0.1), put(u, edge(u) + up, half - 0.1)], tint);
        b.quad([put(u, edge(u) + low, half - 0.1), put(w, edge(w) + low, half - 0.1), far(w, low), far(u, low)], tint);
      }
    }
  }
};
/** The roof over such walls: four bent sides that meet in a point, or in a square `top` as wide as that share */
const bentRoof = (b, [x, y, z], size, high, bow, colour, top = 0) => {
  const [rings, count] = [8, 10],
    at = (m, u, c, s) => {
      const [along, out] = [(u * m * size) / 2, (m * size) / 2],
        share = (1 - m) / (1 - top);
      return [x + along * c - out * s, y + bow * (1 - u * u) * m + high * Math.sin((share * Math.PI) / 2) ** 0.8, z + along * s + out * c]; // prettier-ignore
    };
  for (const [c, s] of SIDES)
    for (let k = 0; k < rings; k++)
      for (let i = 0; i < count; i++) {
        const [m, n] = [k, k + 1].map((v) => 1 - ((1 - top) * v) / rings),
          [u, w] = [i, i + 1].map((v) => (v / count) * 2 - 1);
        b.quad([at(m, u, c, s), at(m, w, c, s), at(n, w, c, s), at(n, u, c, s)], colour);
      }
};
/** A small tower with ribs like those on the nine-spired temples */
const ratna = (b, [x, y, z], wide, high, colour, trim = RED) => {
  const wall = high * 0.42;
  b.box([wide, wall, wide], [x, y, z], colour, { wall: ARCHES, bay: wide, storey: wall });
  for (const up of [0.02, 0.92]) b.box([wide * 1.1, high * 0.025, wide * 1.1], [x, y + wall * up, z], trim);
  bentWalls(b, [x, y + wall, z], wide * 1.06, high * 0.03, high * 0.045, colour, [[0, high * 0.018, trim, wide * 0.06]]);
  part.ribbed(b, [[0.52, 0], [0.55, 0.12], [0.54, 0.28], [0.48, 0.5], [0.37, 0.72], [0.22, 0.9], [0.12, 1]].map(([r, h]) => [r * wide, h * high * 0.44]), [x, y + wall + high * 0.05, z], [colour, colour.map((v) => v * 0.78)], { ribs: 20, depth: 0.09 }); // prettier-ignore
  finial(b, [x, y + high * 0.89, z], high * 0.14);
};

/** Dakshineswar: the temple of Kali with nine spires, 1855, more than 30 metres high, and twelve small ones for Shiva along the river */
const DAKSHINESWAR = { x: -653, z: -9108, angle: -0.153 };
const dakshineswar = {
  ...{ ...DAKSHINESWAR, room: [96, 150], isClear: true },
  boxes: [
    [4, -14, 15, 15, 24],
    [4, 14, 14, 20, 8],
    [33, 0, 8, 126, 6],
    [2, 62, 70, 8, 6],
    [2, -63, 70, 8, 6],
    ...[-1, 1].map((side) => [-31, side * 35, 7, 54, 9]),
  ],
  people: crowd([-22, -50, 26, 54], 110, { isFree: (x, z) => !(Math.abs(x - 4) < 12 && z > -26 && z < 27) }),
  trees: [
    ...rowOfTrees([44, -60], [44, 60], 15, { kind: 'palm', high: 13 }),
    ...rowOfTrees([-46, -62], [-46, -14], 12, { high: 10 }),
    ...rowOfTrees([-46, 14], [-46, 62], 12, { high: 10 }),
  ],
  make(b) {
    const pale = [0.63, 0.55, 0.42];
    level(b, plot(72, 128, 2, 0), 0.3, FLOOR);
    // rooms along three sides, cream between red bands
    for (const [size, x, z] of [
      [[8, 126], 33, 0],
      [[62, 8], 3, 60],
      [[62, 8], 3, -60],
    ]) {
      b.walls(plot(...size, x, z), 0, 5.6, pale, { wall: ARCADE, bay: 3.5, storey: 5.6 }, [0.4, 0.33, 0.27]);
      for (const y of [0, 5]) rim(b, plot(...size, x, z), y, [[0, 0], [0.45, 0.1], [0.45, 0.6], [0, 0.7]], RED); // prettier-ignore
      b.walls(plot(...size, x, z), 5.6, 1, pale, { wall: PANELS, bay: 1.2, storey: 1 }, false);
    }
    b.box([13, 9, 9], [33, 0, 2], pale, { wall: ARCHES, bay: 4.5, storey: 9 });
    bangla(b, [13.6, 10], 3, [33, 9.6, 2], RED, { finials: 3 });
    // the temple itself
    const [x, z, y] = [4, -14, 2.7];
    b.box([21, 1.2, 21], [x, 0, z], FLOOR);
    b.box([18.6, 1.5, 18.6], [x, 1.2, z], pale);
    part.flight(b, 9, 2.7, [x, 0, z + 9.3], FLOOR, { going: 0.5 });
    const stripes = [
      [0, 0.32, RED, 0.75],
      [0.7, 0.2, RED, 0.4],
      [1.4, 0.2, RED, 0.25],
    ];
    bentWalls(b, [x, y, z], 14.6, 8.4, 1.5, CREAM, stripes);
    bentRoof(b, [x, y + 8.4, z], 15.2, 1.4, 1.5, pale, 0.64);
    for (const [c, s] of SIDES) {
      b.moveTo(...placeOf(DAKSHINESWAR, x, z), DAKSHINESWAR.angle + Math.atan2(s, c));
      part.arcade(b, { long: 9.6, high: 6.2, deep: 0.9, bays: 3, at: [0, y, 7.5], colour: CREAM, trim: RED, kind: 'cusped', share: 0.7, roof: 0 }); // prettier-ignore
      part.arcade(b, { long: 6.6, high: 3.7, deep: 0.6, bays: 3, at: [0, y + 9.8, 5.05], colour: CREAM, trim: RED, kind: 'cusped', share: 0.66, roof: 0 }); // prettier-ignore
    }
    b.moveTo(DAKSHINESWAR.x, DAKSHINESWAR.z, DAKSHINESWAR.angle);
    bentWalls(b, [x, y + 9.4, z], 9.8, 5.2, 1.1, CREAM, stripes.map(([down, tall, tint, out]) => [down * 0.8, tall * 0.8, tint, out * 0.7])); // prettier-ignore
    bentRoof(b, [x, y + 14.6, z], 10.2, 1, 1.1, pale, 0.5);
    for (const [sx, sz] of plot(2, 2)) {
      ratna(b, [x + sx * 5.9, y + 8.6, z + sz * 5.9], 2.5, 8.2, CREAM);
      ratna(b, [x + sx * 3.7, y + 14.7, z + sz * 3.7], 2, 7.2, CREAM);
    }
    ratna(b, [x, y + 15.6, z], 4.6, 14.4, CREAM);
    // the hall for music before it, open on all sides
    b.box([13, 1.2, 20], [x, 0, 16], FLOOR);
    for (const side of [-1, 1]) part.colonnade(b, [x + side * 5.9, 6.8], [x + side * 5.9, 25.2], { y: 1.2, high: 5, radius: 0.36, every: 3, colour: pale }); // prettier-ignore
    for (const pz of [6.8, 25.2]) part.colonnade(b, [x - 5.9, pz], [x + 5.9, pz], { y: 1.2, high: 5, radius: 0.36, every: 3, colour: pale }); // prettier-ignore
    b.box([13.6, 0.7, 20.4], [x, 7, 16], pale);
    b.walls(plot(13, 19.8, x, 16), 7.7, 0.9, RED, { wall: PANELS, bay: 1.1, storey: 0.9 }, false);
    // six temples of Shiva on each side of the porch to the ghat, with two roofs one above the other
    for (let i = 0; i < 12; i++) {
      const pz = (i < 6 ? -57 : 11) + (i % 6) * 9.4;
      b.box([7.6, 1.4, 8.6], [-31, 0, pz], FLOOR);
      bentWalls(b, [-31, 1.4, pz], 5.9, 4, 0.7, pale, [[0, 0.25, RED, 0.4]], { wall: ARCHES, across: 0.34 });
      bentRoof(b, [-31, 5.4, pz], 6.7, 1.9, 0.7, RED.map((v) => v * 1.1), 0.52); // prettier-ignore
      bentWalls(b, [-31, 7, pz], 3.4, 0.9, 0.45, pale, [[0, 0.18, RED, 0.25]]);
      bentRoof(b, [-31, 7.9, pz], 4, 2, 0.45, RED.map((v) => v * 1.1)); // prettier-ignore
      finial(b, [-31, 9.9, pz], 1.5);
    }
    b.box([9, 1, 11], [-31, 0, 0], FLOOR);
    for (const px of [-34.6, -27.4])
      part.colonnade(b, [px, -4.6], [px, 4.6], { y: 1, high: 5.4, radius: 0.38, every: 3, colour: pale });
    b.box([9.4, 0.8, 11.4], [-31, 7.2, 0], pale);
    bangla(b, [7, 8], 2.4, [-31, 8.6, 0], RED);
    // the steps down to the water
    b.moveTo(...placeOf(DAKSHINESWAR, -37, 0), DAKSHINESWAR.angle + Math.PI / 2);
    for (let i = 0; i < 9; i++) b.box([24 - i * 0.4, 1.1 - i * 0.13, 1.6], [0, 0, 2 + i * 1.6], FLOOR);
  },
};
const placeOf = ({ x, z, angle }, px, pz) => [
  x + px * Math.cos(angle) - pz * Math.sin(angle),
  z + px * Math.sin(angle) + pz * Math.cos(angle),
];

/** Belur Math, 1938: the temple of Ramakrishna, in which the building of a temple, a church, a mosque and a palace come together */
const BELUR = { x: -770.4, z: -6622, angle: -0.224 };
const belur = {
  ...{ ...BELUR, room: [44, 76], isClear: true },
  boxes: [
    [0, 0, 18, 56, 15],
    [0, -16, 24, 22, 28],
    [0, 26, 24, 10, 22],
  ],
  people: crowd([-20, 40, 20, 66], 60),
  trees: [
    ...scatterTrees([-70, -60, -30, 70], 24, { kind: 'palm', high: [10, 14] }),
    ...scatterTrees([34, -40, 60, 60], 14, { high: [8, 12], seed: 4 }),
  ],
  make(b) {
    const stone = [0.5, 0.36, 0.22],
      pale = [0.57, 0.43, 0.28],
      y = 2.6;
    level(b, plot(42, 84, 0, 4), 0.25, [0.46, 0.35, 0.27]);
    b.box([30, y, 66], [0, 0, 0], pale, { wall: STONE });
    // the long hall
    const nave = plot(17, 52, 0, 1);
    b.walls(nave, y, 12, stone, { wall: NICHES, bay: 4.4, storey: 6 }, pale);
    for (const up of [6, 11.6]) rim(b, nave, y + up, [[0, 0], [1.1, 0.35], [1.1, 0.6], [0, 0.9]], pale); // prettier-ignore
    b.walls(nave, y + 12, 1.3, pale, { wall: PANELS, bay: 1.5, storey: 1.3 }, false);
    for (const side of [-1, 1]) for (let i = 0; i < 6; i++) chhatri(b, 1.1, 3.4, [side * 7.9, y + 13, -4 + i * 4.6], pale, { kind: 'half' }); // prettier-ignore
    // the round bays on the long sides
    for (const side of [-1, 1]) {
      b.round([[4.6, 0], [4.6, 8.6], [5.2, 8.8], [5.2, 9.4], [4.6, 9.5], [4.3, 11.2], [3, 13], [1.2, 13.8], [0, 14]], [side * 9.6, y, -16], stone, { sides: 24, wall: NICHES, windows: 12 }); // prettier-ignore
      b.box([7, 10, 13], [side * 10.6, y, -16], stone, { wall: NICHES, bay: 4.3, storey: 5 });
      bangla(b, [8, 14], 2.8, [side * 10.6, y + 10.6, -16], pale);
    }
    // over the shrine: a great ribbed dome with eight smaller ones and roofs like huts around it
    b.box([22, 13.4, 22], [0, y, -16], stone, { wall: NICHES, bay: 4.4, storey: 6.7 });
    rim(b, plot(22, 22, 0, -16), y + 12.8, [[0, 0], [1.3, 0.35], [1.3, 0.7], [0, 1]], pale); // prettier-ignore
    b.box([15, 5, 15], [0, y + 13.4, -16], stone, { wall: ARCHES, bay: 3, storey: 5 });
    for (const [cx, cz] of plot(17, 17, 0, -16)) {
      b.round([[2.7, 0], [2.7, 2.6], [3.1, 2.8], [3, 3.2]], [cx, y + 13.4, cz], stone, { sides: 16, wall: ARCHES, windows: 8 }); // prettier-ignore
      part.ribbed(b, part.domeLine(2.8, 3.8, true), [cx, y + 16.5, cz], [pale, stone], { ribs: 14 });
      finial(b, [cx, y + 20.2, cz], 1.6);
    }
    for (const [c, s] of SIDES) {
      b.moveTo(...placeOf(BELUR, 0, -16), BELUR.angle + Math.atan2(s, c));
      b.box([7, 4.4, 3], [0, y + 13.4, 8.6], stone, { wall: ARCHES, bay: 2.3, storey: 4.4 });
      bangla(b, [8.4, 4.4], 2.6, [0, y + 18.2, 8.6], pale);
      b.moveTo(BELUR.x, BELUR.z, BELUR.angle);
    }
    b.round(
      [
        [6.2, 0],
        [6.2, 3.2],
        [6.7, 3.4],
        [6.7, 4],
      ],
      [0, y + 18.4, -16],
      stone,
      { sides: 28, wall: ARCHES, windows: 14 },
    );
    part.ribbed(b, part.domeLine(6.4, 8.4, true), [0, y + 22.3, -16], [pale, stone], { ribs: 26 });
    finial(b, [0, y + 30.4, -16], 4);
    // the front to the south: a deep arch over the door between two towers, a balcony, and three roofs above
    b.box([23, 15.4, 9], [0, y, 27.6], stone, { wall: NICHES, bay: 3.8, storey: 5.1 });
    part.portal(b, { wide: 10.6, high: 16.4, thick: 9.4, deep: 3, open: 7.4, spring: 10.4, rise: 3.7, at: [0, y, 32.8], colour: stone, trim: pale, kind: 'round', frame: 0.5, door: [3, 4, 1.4] }); // prettier-ignore
    for (const side of [-1, 1]) {
      b.tier([7, 7], [6.2, 6.2], 13, [side * 10.4, y, 32.6], stone, { wall: NICHES, bay: 3.1, storey: 6.5 });
      for (const up of [6.2, 12.6]) rim(b, plot(6.6, 6.6, side * 10.4, 32.6), y + up, [[0, 0], [1.2, 0.3], [1.2, 0.6], [0, 0.9]], pale); // prettier-ignore
      part.ribbed(b, part.domeLine(3.2, 3.8, true), [side * 10.4, y + 13.4, 32.6], [pale, stone], { ribs: 14 });
      finial(b, [side * 10.4, y + 17, 32.6], 1.4);
      b.box([5.6, 3.4, 5.6], [side * 7.6, y + 16.2, 28.4], stone, { wall: ARCHES, bay: 1.9, storey: 3.4 });
      bangla(b, [7.4, 7], 2.4, [side * 7.6, y + 20, 28.4], pale);
    }
    b.box([9, 5, 6.4], [0, y + 16.4, 28.6], stone, { wall: ARCHES, bay: 1.8, storey: 5 });
    bangla(b, [11.4, 8], 3.2, [0, y + 21.8, 28.6], pale);
    part.flight(b, 16, y, [0, 0, 36], pale, { going: 0.55 });
  },
};

/** The shrine of Kali at Kalighat, 1809: two bent roofs of white over a band of green tiles */
const KALIGHAT = { x: -2251, z: 5790, angle: 0.03 };
const kalighat = {
  ...{ ...KALIGHAT, room: [54, 66], isClear: true },
  boxes: [
    [-3, -4, 14, 14, 20],
    [2, 20, 30, 12, 6],
  ],
  people: crowd([-22, 32, 22, 40], 40),
  make(b) {
    const pink = [0.5, 0.27, 0.2],
      stripes = [
        [0, 0.35, [0.4, 0.05, 0.05], 0.9],
        [0.42, 0.35, [0.62, 0.35, 0.05], 0.7],
        [0.84, 0.35, [0.05, 0.22, 0.12], 0.5],
        [1.26, 0.35, [0.62, 0.35, 0.05], 0.35],
        [1.68, 0.3, [0.4, 0.05, 0.05], 0.2],
      ];
    level(b, plot(42, 48), 0.3, [0.42, 0.4, 0.38]);
    const [x, z] = [-3, -4];
    b.box([16, 1.4, 16], [x, 0, z], [0.45, 0.42, 0.38]);
    bentWalls(b, [x, 1.4, z], 13, 7, 1.6, TILE, stripes);
    bentRoof(b, [x, 8.4, z], 14.6, 4.6, 1.6, WHITE, 0.52);
    bentWalls(b, [x, 12, z], 7.4, 3.2, 1.1, TILE, stripes.map(([down, tall, tint, out]) => [down * 0.6, tall * 0.6, tint, out * 0.6])); // prettier-ignore
    bentRoof(b, [x, 15.2, z], 8.4, 4.8, 1.1, WHITE);
    for (const px of [-0.9, 0, 0.9]) {
      b.round([[0.5, 0], [0.55, 0.3], [0.2, 0.5], [0.42, 0.9], [0.1, 1.3]], [x + px, 19.6 + (px ? 0 : 0.5), z], [0.05, 0.22, 0.16], { sides: 8 }); // prettier-ignore
      finial(b, [x + px, 20.8 + (px ? 0 : 0.5), z], 1.4);
    }
    // the hall before it, and the pink houses around the yard with a wavy edge
    b.box([15, 0.9, 13], [x, 0, 12.6], [0.45, 0.42, 0.38]);
    for (const side of [-1, 1]) part.colonnade(b, [x + side * 6.6, 7], [x + side * 6.6, 18.4], { y: 0.9, high: 4.6, radius: 0.4, every: 2.9, colour: pink }); // prettier-ignore
    b.box([15.4, 0.8, 13.4], [x, 6.2, 12.6], WHITE);
    for (const [size, px, pz] of [
      [[8, 46], 18, 0],
      [[34, 7], -3, 25],
      [[8, 20], -19, -14],
      [[30, 6], -2, -24],
    ]) {
      b.walls(plot(...size, px, pz), 0, 6.2, pink, { wall: ARCADE, bay: 3.8, storey: 6.2 }, [0.42, 0.36, 0.32]);
      rim(b, plot(...size, px, pz), 5.6, [[0, 0], [0.5, 0.15], [0.5, 0.6], [0, 0.8]], [0.3, 0.06, 0.05]); // prettier-ignore
      const isLong = size[0] > size[1],
        count = Math.round(Math.max(...size) / 4.2);
      for (let i = 0; i < count; i++) {
        const along = ((i + 0.5) / count - 0.5) * Math.max(...size);
        for (const side of [-1, 1]) {
          const [ox, oz] = isLong ? [along, side * (size[1] / 2 - 0.3)] : [side * (size[0] / 2 - 0.3), along];
          b.round(
            [
              [1.7, 0],
              [1.6, 0.6],
              [1.1, 1.2],
              [0, 1.6],
            ],
            [px + ox, 6.2, pz + oz],
            pink,
            { sides: 10 },
          );
        }
      }
    }
    for (const [px, pz] of [[-8, 25], [2, 25]]) chhatri(b, 2.2, 6, [px, 6.4, pz], pink, { kind: 'half' }); // prettier-ignore
  },
};

/** The Nakhoda Mosque, 1926, red like Akbar's tomb at Sikandra: a dome, two minarets of 46 metres and 25 smaller ones */
const NAKHODA = { x: -806, z: -555, angle: 0.127 };
const nakhoda = {
  ...{ ...NAKHODA, room: [54, 48] },
  boxes: [
    [0, 0, 44, 32, 21],
    [-17, 15, 6, 6, 44],
    [17, 15, 6, 6, 44],
  ],
  make(b) {
    const red = [0.27, 0.095, 0.07],
      trim = [0.58, 0.46, 0.33],
      green = [0.09, 0.2, 0.13],
      line = [[-23, 17], [23, 17], [23, -17], [-23, -17]].toReversed(); // prettier-ignore
    let y = 0;
    for (const high of [7, 5.2, 5.2, 4.4]) {
      b.walls(line, y, high, red, { wall: ARCADE, bay: 3.9, storey: high }, false);
      y += high;
      rim(b, line, y - 0.6, [[0, 0], [1, 0.3], [1, 0.6], [0, 0.9]], trim); // prettier-ignore
    }
    level(b, line, y, [0.42, 0.3, 0.24]);
    part.merlons(b, line, y, red, { high: 1.4, every: 1.6 });
    // the gate in the middle of the south
    part.portal(b, { wide: 13, high: 25, thick: 5, deep: 2.6, open: 7.4, spring: 11, rise: 5.4, at: [0, 0, 18.6], colour: red, trim, kind: 'pointed', frame: 0.7, door: [3.4, 5, 2] }); // prettier-ignore
    for (const side of [-1, 1]) {
      const at = [side * 9.2, 0, 17.4];
      minaret(b, 2.2, 45, at, red, { top: green, sides: 12 });
      for (const up of [22, 31, 38])
        b.round(
          [
            [2.1, 0],
            [3, 0.5],
            [3, 1],
            [2, 1.1],
          ],
          [at[0], up, at[2]],
          trim,
          { sides: 12 },
        );
    }
    for (const [px, pz] of [
      [-22, 16],
      [22, 16],
      [22, -16],
      [-22, -16],
      [-15.5, 16.4],
      [15.5, 16.4],
      [-22, 5],
      [22, 5],
      [-22, -6],
      [22, -6],
    ]) {
      // prettier-ignore
      b.round([[1.2, 0], [1.1, 4.4], [1.6, 4.7], [1.6, 5.1], [1, 5.2]], [px, y, pz], red, { sides: 8 });
      dome(b, 1.15, 2, [px, y + 5.2, pz], green, { kind: 'onion', sides: 12 });
    }
    b.round(
      [
        [8.6, 0],
        [8.6, 4.6],
        [9.4, 4.9],
        [9.4, 5.5],
        [8.2, 5.7],
      ],
      [0, y, -4],
      red,
      { sides: 32, wall: ARCHES, windows: 16 },
    );
    part.bulb(b, 8, 11, [0, y + 5.6, -4], green);
    for (const px of [-15, 15]) {
      b.round(
        [
          [4, 0],
          [4, 2.4],
          [4.4, 2.7],
          [3.8, 3],
        ],
        [px, y, -4],
        red,
        { sides: 20, wall: ARCHES, windows: 10 },
      );
      part.bulb(b, 3.8, 5, [px, y + 3, -4], green);
    }
  },
};

/** The Marble Palace of 1835, a house full of statues in the lanes of the north */
const marblePalace = {
  ...{ x: -379, z: -1055, angle: 0.18, room: [44, 40] },
  boxes: [[0, 0, 30, 21, 14]],
  trees: [
    ...rowOfTrees([-24, -46], [-24, -20], 9, { kind: 'palm', high: 11 }),
    ...rowOfTrees([20, -44], [20, -20], 9, { high: 8 }),
  ],
  make(b) {
    const line = plot(30, 20);
    b.walls(line, 0, 6, WHITE, { wall: NICHES, bay: 3.7, storey: 6 }, false);
    b.walls(line, 6, 6.6, WHITE, { wall: NICHES, bay: 3.7, storey: 6.6 }, [0.45, 0.43, 0.4]);
    rim(b, line, 5.8, [[0, 0], [0.6, 0.2], [0.6, 0.6], [0, 0.8]], WHITE); // prettier-ignore
    b.moveTo(marblePalace.x, marblePalace.z, marblePalace.angle + Math.PI);
    portico(b, { wide: 25, deep: 5, high: 10, columns: 6, base: 1.2, at: [0, 14], colour: WHITE });
  },
};
/** The new temple of Birla at Ballygunge, white marble with three towers */
const birla = {
  ...{ x: 109, z: 4662, angle: 0.1, room: [56, 60] },
  boxes: [
    [0, -8, 18, 18, 38],
    [0, 12, 26, 20, 11],
  ],
  people: crowd([-12, 27, 12, 34], 14),
  make(b) {
    const stone = [0.6, 0.54, 0.45];
    b.box([44, 3, 48], [0, 0, 0], stone, { wall: CARVED });
    b.box([26, 8.4, 30], [0, 3, 6], stone, { wall: CARVED });
    part.arcade(b, { long: 24, high: 8, deep: 3, bays: 5, at: [0, 3, 22], colour: stone, trim: stone, kind: 'cusped', share: 0.72, roof: 0.6 }); // prettier-ignore
    rim(b, plot(26, 32, 0, 6), 11, [[0, 0], [1.4, 0.4], [1.4, 0.8], [0, 1.2]], stone); // prettier-ignore
    shikhara(b, [0, 11.4, -9], 13, 34, stone, { copies: 1 });
    for (const side of [-1, 1]) shikhara(b, [side * 14, 3, -11], 7.6, 24, stone, { copies: 1 });
    dome(b, 8, 5.4, [0, 12, 9], stone);
    part.flight(b, 14, 3, [0, 0, 24], stone, { going: 0.5 });
  },
};

export const TEMPLES = [dakshineswar, belur, kalighat, nakhoda, marblePalace, birla];
