import { seededRandom } from '../../../src/engine/math.js';
import { crowd, scatterTrees } from '../../../src/engine/city/gardens.js';
import { rim } from '../../../src/engine/city/airport-parts.js';
import { JALI, NICHES, PANELS, SCRIPT } from '../../../src/engine/city/landmark-builder.js';
import { chhatri } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { BUFF, DARK_RED, MARBLE, RED, corners } from './mughal.js';

/* The first mosque of Delhi and its tower, from 1199 on. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

const X = -3056,
  Z = 11868,
  GREY = [0.235, 0.2, 0.17],
  RUBBLE = [0.215, 0.17, 0.135],
  TOWER = [0.25, 0.135, 0.105];

/** Five storeys, each with other ribs: round and sharp by turns, round, sharp, and two of marble. [foot, top, from, height, colours, ribs, depth] */
const FLOORS = [
  [7.1, 5.35, 1.2, 27.6, [TOWER, [0.215, 0.115, 0.092]], 24, 0.1],
  [5.15, 4.35, 29.6, 14.4, [TOWER], 24, 0.09],
  [4.15, 3.5, 44.8, 11.2, [TOWER], 24, 0.13],
  [3.35, 2.85, 56.8, 7, [MARBLE], 40, 0.02],
  [2.6, 1.7, 64.6, 6.8, [TOWER, MARBLE], 24, 0.04],
];
const minar = (b) => {
  b.box([19, 0.6, 19], [0, 0, 0], GREY);
  b.round([[7.7, 0.6], [7.7, 1.2], [0, 1.2]], [0, 0, 0], GREY, { sides: 24 }); // prettier-ignore
  FLOORS.forEach(([from, to, foot, high, colours, ribs, depth], floor) => {
    part.ribbed(b, [[from, 0], [to, high]], [0, foot, 0], colours, { ribs, depth }); // prettier-ignore
    // bands with verses of the Quran around it
    for (const share of floor == 0 ? [0.06, 0.2, 0.36, 0.52, 0.68, 0.86] : floor == 1 ? [0.3, 0.72] : [0.5]) {
      const r = from + (to - from) * share;
      b.round([[r * 0.97, -0.2], [r * 1.03, 0], [r * 1.03, 0.9], [r * 0.97, 1.1]], [0, foot + high * share, 0], [0.3, 0.17, 0.13], { sides: 28, wall: SCRIPT }); // prettier-ignore
    }
    if (floor == 4) return;
    // a balcony on small vaults like a honeycomb
    const r = to * 0.99,
      up = foot + high;
    for (const [low, out, tall] of [[-1.9, 0.35, 0.6], [-1.3, 0.75, 0.6], [-0.7, 1.15, 0.7]]) // prettier-ignore
      part.ribbed(b, [[r + out - 0.35, low], [r + out, low + tall * 0.6], [r + out, low + tall]], [0, up, 0], [[0.3, 0.19, 0.145], TOWER], { ribs: 28, depth: 0.05 }); // prettier-ignore
    b.round([[r + 1.15, 0], [r + 1.5, 0.12], [r + 1.5, 0.3], [0, 0.3]], [0, up, 0], [0.31, 0.2, 0.155], { sides: 28 }); // prettier-ignore
    b.round([[r + 1.42, 0.3], [r + 1.42, 1.15]], [0, up, 0], [0.28, 0.165, 0.13], { sides: 28, wall: JALI }); // prettier-ignore
  });
  b.round([[1.9, 0], [1.9, 0.4], [0, 0.5]], [0, 71.4, 0], MARBLE, { sides: 20 }); // prettier-ignore
  for (let i = 0; i < 8; i++) b.round([[0.04, 0], [0.04, 0.9]], [Math.cos(i * 0.785) * 1.75, 71.8, Math.sin(i * 0.785) * 1.75], GREY, { sides: 4 }); // prettier-ignore
};

/** Pillars of older temples in rows, with a flat stone roof: a cloister around a yard. from, to: [x, z] of its back wall */
const cloister = (b, from, to, deep, rows, hasRoof = true) => {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]),
    angle = Math.atan2(to[1] - from[1], to[0] - from[0]),
    count = Math.round(long / 2.7);
  b.moveTo(from[0], from[1], angle);
  for (let i = 0; i <= count; i++)
    for (let row = 0; row < rows; row++) {
      const at = [(i / count) * long, 0.6, 0.6 + (row / (rows - 1)) * (deep - 1.2)];
      b.box([0.62, 0.5, 0.62], at, GREY);
      b.round([[0.28, 0.5], [0.28, 1.5], [0.34, 1.6], [0.25, 1.8], [0.25, 3], [0.34, 3.1], [0.28, 3.3]], at, GREY, { sides: 8 }); // prettier-ignore
      b.box([1, 0.3, 0.6], [at[0], 3.9, at[2]], GREY);
    }
  b.box([long, 0.6, deep], [long / 2, 0, deep / 2], RUBBLE);
  if (hasRoof) b.box([long + 0.8, 0.7, deep + 0.6], [long / 2, 4.2, deep / 2], GREY, {}, RUBBLE);
};

const qutub = {
  ...{ x: X, z: Z, angle: 0, room: [250, 260] },
  people: [...crowd([-24, 8, 4, 40], 26), ...crowd([-50, -46, -14, -14], 14, { seed: 3, y: 0 })],
  trees: scatterTrees([-124, -128, 124, 128], 130, {
    kinds: ['round', 'umbrella', 'tall', 'round', 'pink'],
    high: [6, 13],
    isFree: (x, z) =>
      Math.hypot(x, z) > 30 &&
      !(x > -78 && x < 66 && z > -76 && z < 46) &&
      !(x < -66 && z < 80 && z > -104) &&
      Math.hypot(x + 8, z + 152) > 34,
  }),
  boxes: [
    [0, 0, 11, 11, 72],
    [14, 22, 17, 17, 17],
    [-36, -34, 5, 46, 11],
    [-8, -152, 20, 20, 22],
    [42.6, 23.8, 8, 8, 12],
    [-87, -84, 13, 13, 8],
  ],
  make(b) {
    minar(b);
    b.moveTo(X, Z);
    // the yard of the mosque: cloisters on three sides
    cloister(b, [-3061, 11803], [-3114, 11808.6], -8, 3);
    cloister(b, [-3056, 11855], [-3061.4, 11803], -11, 4);
    cloister(b, [-3109, 11861], [-3056, 11856], -7, 3);
    // its screen of five arches in the west, broken, the middle one 16 metres high
    const screen = [
      [-20, 5.4, 9, 3.2, 4.4, 2.4],
      [-11.4, 7, 11, 4.2, 5.4, 3],
      [0, 11, 16.4, 6.7, 8, 5.4],
      [11.4, 7, 9.6, 4.2, 5.4, 3],
      [20, 5.4, 7.2, 3.2, 3.8, 2.2],
    ];
    for (const [along, wide, high, gap, spring, rise] of screen) {
      b.moveTo(-3099, 11833, Math.PI / 2 + 0.1);
      part.portal(b, { wide, high, thick: 2.4, open: gap, spring, rise, at: [along, 0.6, 0], colour: [0.29, 0.18, 0.14], isOpen: true, wall: SCRIPT }); // prettier-ignore
    }
    const random = seededRandom(1199);
    for (let i = 0; i < 16; i++) b.box([1.4 + random(), 0.8 + random() * 1.6, 2.5], [-23 + i * 3.1 + random(), i % 5 == 2 ? 17 : 8.6 + random(), 0], RUBBLE); // prettier-ignore
    // the iron pillar, 1600 years without rust
    b.moveTo(-3089, 11832);
    b.box([4.6, 0.7, 4.6], [0, 0.2, 0], GREY);
    b.round([[0.24, 0], [0.17, 5.6], [0.3, 5.8], [0.18, 6], [0.3, 6.2], [0.2, 6.6], [0.32, 6.8], [0.32, 7.1], [0, 7.2]], [0, 0.9, 0], [0.045, 0.04, 0.038], { sides: 12 }); // prettier-ignore

    // Alai Darwaza, 1311: red stone, lined with white marble
    const gate = [X + 14, Z + 22];
    b.moveTo(...gate);
    b.box([19, 1.5, 19], [0, 0, 0], DARK_RED, { wall: NICHES, bay: 2.4, storey: 1.5 });
    for (let side = 0; side < 4; side++) {
      b.moveTo(...gate, (side * Math.PI) / 2);
      part.portal(b, { wide: 6.6, high: 11.4, thick: 3.2, deep: 3, open: 3.6, spring: 5.2, rise: 3.6, at: [0, 1.5, 7], colour: RED, trim: MARBLE, frame: 0.36, isOpen: true }); // prettier-ignore
      for (const end of [-1, 1]) {
        const at = [end * 5.9, 1.5, 8.6];
        // below, windows with a screen of stone; above, blind panels
        for (const px of [-1.25, 1.25]) {
          part.portal(b, { wide: 2.5, high: 5.6, thick: 1.2, deep: 0.5, open: 1.35, spring: 2.6, rise: 1.3, at: [at[0] + px, 1.5, 8], colour: RED, trim: MARBLE, frame: 0.16, door: false, back: JALI, inside: [0.28, 0.165, 0.13] }); // prettier-ignore
          b.box([1.4, 2.6, 0.12], [at[0] + px, 8.4, 8.62], DARK_RED);
          b.box([0.9, 2, 0.12], [at[0] + px, 8.7, 8.68], MARBLE, { wall: PANELS, bay: 0.9, storey: 2 });
          b.box([0.62, 1.6, 0.12], [at[0] + px, 8.9, 8.72], RED);
        }
        b.box([5, 5.8, 1.2], [at[0], 7.1, 8], BUFF);
        b.box([5.1, 0.28, 0.14], [at[0], 7.1, 8.64], MARBLE);
      }
    }
    b.moveTo(...gate);
    b.box([15, 11.4, 15], [0, 1.5, 0], BUFF, {}, [0.3, 0.24, 0.19]);
    const top = corners.map(([sx, sz]) => [sx * 8.6, sz * 8.6]);
    rim(b, top, 12.6, [[0, 0], [0.3, 0.15], [0.3, 0.5], [0, 0.6], [0, 1.1], [-0.4, 1.1], [-0.4, 0.3]], BUFF); // prettier-ignore
    b.round([[7.2, 0], [7.2, 1.2], [6.9, 1.6], [6.6, 2.7], [5.7, 4], [4.2, 5], [2.3, 5.7], [0.8, 5.9], [0.5, 6.2], [0.7, 6.6], [0, 7.2]], [0, 13, 0], [0.33, 0.265, 0.21], { sides: 32 }); // prettier-ignore

    // the tomb of Imam Zamin, the tomb of Iltutmish, the college of Alauddin
    b.moveTo(-3013.4, 11891.8, 0.08);
    b.box([8.4, 1.2, 8.4], [0, 0, 0], RED);
    b.box([7, 5.4, 7], [0, 1.2, 0], RED, { wall: JALI });
    for (const [sx, sz] of corners) b.box([0.8, 5.5, 0.8], [sx * 3.3, 1.2, sz * 3.3], RED);
    part.eaves(b, corners.map(([sx, sz]) => [sx * 3.5, sz * 3.5]), 6.4, RED, { out: 1.1, drop: 0.4 }); // prettier-ignore
    part.merlons(b, corners.map(([sx, sz]) => [sx * 3.4, sz * 3.4]), 6.6, RED, { high: 0.7, every: 0.8 }); // prettier-ignore
    b.round([[2.8, 0], [2.8, 0.9]], [0, 6.6, 0], RED, { sides: 8 }); // prettier-ignore
    part.bulb(b, 2.7, 2.8, [0, 7.5, 0], MARBLE, { isLow: true, sides: 22, finial: 1 });
    for (let side = 0; side < 4; side++) {
      b.moveTo(-3143.6, 11784, 0.13 + (side * Math.PI) / 2);
      part.portal(b, { wide: 13, high: 8.4, thick: 2, open: 3.2, spring: 4, rise: 2.2, at: [0, 0, 5.5], colour: [0.28, 0.175, 0.14], isOpen: true, wall: side % 2 ? SCRIPT : NICHES }); // prettier-ignore
    }
    for (const [from, to, high] of [
      [[-3170, 11879], [-3165, 11937], 7],
      [[-3165, 11937], [-3126, 11938], 5],
      [[-3126, 11938], [-3128, 11914], 6],
      [[-3140, 11793], [-3138, 11838], 5],
      [[-3138, 11838], [-3149, 11850], 8],
      [[-3149, 11850], [-3148, 11873], 6],
    ]) {
      const long = Math.hypot(to[0] - from[0], to[1] - from[1]),
        count = Math.round(long / 7);
      b.moveTo((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, Math.atan2(to[1] - from[1], to[0] - from[0]));
      for (let i = 0; i < count; i++) {
        const wide = long / count,
          tall = high * (0.72 + 0.4 * random());
        part.portal(b, { wide, high: tall, thick: 2.2, open: wide * 0.45, spring: tall * 0.34, rise: tall * 0.24, at: [(i + 0.5) * wide - long / 2, 0, 0], colour: RUBBLE, isOpen: true }); // prettier-ignore
      }
    }
    // Alai Minar was to be twice as high, and was left when the Sultan died
    b.moveTo(-3064, 11715);
    part.ribbed(b, [[11.6, 0], [11, 12], [10.4, 20], [9.6, 23.6], [7, 24.6], [0, 24.8]], [0, 0, 0], [RUBBLE, [0.18, 0.14, 0.112]], { ribs: 16, depth: 0.13 }); // prettier-ignore
    b.box([3, 5, 1], [0, 1, 11.2], [0.04, 0.035, 0.03]);
    // walls of rough stone around the garden, a small pavilion
    b.moveTo(X + 60, Z - 30);
    b.box([0.9, 1.5, 110], [0, 0, 0], RUBBLE);
    chhatri(b, 2.6, 7, [14, 0, 34], RED, { dome: BUFF });
    b.moveTo(X, Z);
  },
};
const open = (x, z, angle, wide, deep, isClear = false) => ({ x, z, angle, room: [wide, deep], isClear, boxes: [], make() {} });

export const QUTUB = [
  open(-3010, 11975, 0, 280, 110),
  open(X - 14, Z - 14, 0, 74, 64, true),
  open(-3087, 11830, 0.1, 62, 60, true),
  qutub,
];
