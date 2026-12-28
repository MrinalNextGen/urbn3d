import { rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import {
  ARCADE,
  CARVED,
  COLUMNS,
  CURTAIN,
  GLOW,
  JALI,
  NICHES,
  PANELS,
  PLAIN,
  STONE as BLOCKS,
  WATER,
} from '../../../src/engine/city/landmark-builder.js';
import { hillAt } from '../../../src/engine/city/hill-height.js';
import { chhatri, floodlights, fromMap, oval, stadium } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { bangla, finial, jharokha, plot, shikhara, steppedRoof } from '../../../src/engine/city/palace-parts.js';
import { CREAM, TILT, WHITE, open, wing } from './pink.js';

/* Jaipur outside its old walls. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

const MARBLE = [0.66, 0.65, 0.62],
  LAWN = [0.1, 0.17, 0.05];

/** Albert Hall, 1887: the museum in the garden, between the styles of Mughals and Englishmen */
const ALBERT = { x: 47, z: 422, angle: TILT };
const albertHall = {
  ...{ ...ALBERT, room: [150, 150], isClear: true },
  boxes: [
    [0, 0, 66, 38, 13],
    [0, 0, 26, 26, 24],
  ],
  people: [...crowd([-40, 30, 40, 52], 50), ...crowd([-40, -52, 40, -32], 16, { seed: 5 })],
  trees: [...rowOfTrees([-66, -60], [-66, 60], 12, { high: 8 }), ...rowOfTrees([66, -60], [66, 60], 12, { high: 8 })],
  make(b) {
    const { x, z, angle } = ALBERT,
      stone = [0.52, 0.42, 0.29],
      edge = [0.6, 0.52, 0.4],
      white = [0.64, 0.6, 0.53];
    b.box([74, 1.4, 46], [0, 0, 0], stone);
    // two floors of arches around two yards
    for (const turn of [0, Math.PI]) {
      b.moveTo(x, z, angle + turn);
      part.flight(b, 16, 1.4, [0, 0, 23], edge, { going: 0.5, splay: 0.4 });
      for (const side of [-1, 1]) {
        part.arcade(b, { long: 21, high: 5.4, deep: 5, bays: 7, at: [side * 18.5, 1.4, 14.5], colour: stone, trim: edge, kind: 'cusped', roof: 0.5, share: 0.76 }); // prettier-ignore
        part.arcade(b, { long: 21, high: 4.6, deep: 4, bays: 14, at: [side * 18.5, 7.3, 13.5], colour: edge, trim: stone, roof: 0.5, columns: 0.16 }); // prettier-ignore
        part.balustrade(b, [side * 18.5 - 10.5, 17], [side * 18.5 + 10.5, 17], 7.3, white, { high: 1, every: 0.8 });
        part.eaves(b, plot(21, 9, side * 18.5, 12), 12.2, edge, { out: 1.2, drop: 0.4, every: 1.6 });
        part.merlons(b, [[side * 18.5 - 10.5, 16], [side * 18.5 + 10.5, 16]], 12.6, edge, { high: 0.9, every: 1, isLine: true }); // prettier-ignore
        // the corner towers with their white domes
        b.box([8, 12.4, 8], [side * 32.6, 1.4, 14.6], stone, { wall: NICHES, bay: 2.6, storey: 4.2 });
        for (const y of [6.6, 12.6]) rim(b, plot(8, 8, side * 32.6, 14.6), y, [[0, -0.2], [1, -0.4], [1, -0.2], [0, 0.3]], edge); // prettier-ignore
        chhatri(b, 3.4, 9.4, [side * 32.6, 13.8, 14.6], edge, { dome: white });
        for (const [px, pz] of [[-3.4, 3.4], [3.4, 3.4], [-3.4, -3.4], [3.4, -3.4]]) b.tier([0.7, 0.7], [0.3, 0.3], 2.4, [side * 32.6 + px, 13.8, 14.6 + pz], edge); // prettier-ignore
      }
      // the porch
      part.portal(b, { wide: 9, high: 10.4, thick: 8, deep: 4, open: 5, spring: 4.6, rise: 2.8, at: [0, 1.4, 15.4], colour: stone, trim: white, kind: 'cusped', frame: 0.35 }); // prettier-ignore
      for (const side of [-1, 1]) {
        b.box([3.4, 11.6, 9], [side * 6.2, 1.4, 14.6], stone, { wall: NICHES, bay: 1.7, storey: 3.9 });
        chhatri(b, 1.4, 4.6, [side * 6.2, 13, 17.6], edge, { dome: white });
      }
      part.arcade(b, { long: 9, high: 3.6, deep: 5, bays: 5, at: [0, 12, 15.4], colour: edge, trim: white, kind: 'cusped', roof: 0.4, columns: 0.15 }); // prettier-ignore
      jharokha(b, { at: [0, 7.8, 19.4], wide: 3.6, out: 1.2, high: 3, colour: edge, trim: white });
    }
    for (const turn of [Math.PI / 2, -Math.PI / 2]) {
      b.moveTo(x, z, angle + turn);
      part.arcade(b, { long: 22, high: 5.4, deep: 4, bays: 7, at: [0, 1.4, 32.6], colour: stone, trim: edge, kind: 'cusped', roof: 0.5 }); // prettier-ignore
      b.box([22, 5, 4], [0, 7.3, 32.6], edge, { wall: ARCADE, bay: 1.6, storey: 5 });
    }
    b.moveTo(x, z, angle);
    b.box([60, 10.8, 24], [0, 1.4, 0], stone, { wall: PLAIN });
    // the hall in the middle grows floor by floor to a pavilion with a white dome
    const tiers = [
      [30, 20, 12.2, 3.6, 11],
      [23, 16, 16, 3.4, 9],
      [15, 11, 19.6, 3.2, 5],
    ];
    for (const [wide, deep, y, high, bays] of tiers) {
      b.box([wide, high, deep], [0, y, 0], edge, { wall: ARCADE, bay: wide / bays, storey: high });
      rim(b, plot(wide, deep), y + high, [[0, -0.3], [1.1, -0.5], [1.1, -0.3], [0, 0.3]], stone); // prettier-ignore
      part.balustrade(b, [-wide / 2, deep / 2], [wide / 2, deep / 2], y + high + 0.2, white, { high: 0.9, every: 1 });
      part.balustrade(b, [-wide / 2, -deep / 2], [wide / 2, -deep / 2], y + high + 0.2, white, { high: 0.9, every: 1 });
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) chhatri(b, 1.15, 3.9, [(sx * wide) / 2 - sx, y + high, (sz * deep) / 2 - sz], edge, { dome: white, columns: 6 }); // prettier-ignore
    }
    chhatri(b, 4, 9.6, [0, 22.9, 0], edge, { dome: white });
    finial(b, [0, 34, 0], 2.4);
  },
};

/** Patrika Gate at Jawahar Circle, 2016: every column is painted with another part of Rajasthan */
const PATRIKA = { x: -1751.5, z: 8199, angle: TILT - 0.01 };
const patrikaGate = {
  ...{ ...PATRIKA, room: [60, 34], isClear: true },
  boxes: [
    [0, 0, 42, 7, 16],
    [0, 0, 12, 7, 23],
  ],
  people: crowd([-22, 7, 22, 18], 40),
  make(b) {
    const { x, z, angle } = PATRIKA,
      rose = [0.46, 0.2, 0.165],
      pale = [0.6, 0.38, 0.31],
      paints = [[0.1, 0.24, 0.3], [0.55, 0.34, 0.08], [0.14, 0.28, 0.12], [0.44, 0.12, 0.1]]; // prettier-ignore
    b.box([46, 1.2, 14], [0, 0, 0], [0.5, 0.42, 0.36]);
    for (const turn of [0, Math.PI]) {
      b.moveTo(x, z, angle + turn);
      part.flight(b, 44, 1.2, [0, 0, 7], [0.5, 0.42, 0.36], { going: 0.5 });
      // seven arches: a high one at each end, five lower ones, the highest in the middle
      for (const [px, wide, high, open_, spring, rise] of [
        [0, 6, 13.4, 3.6, 3.8, 1.9],
        [-5.4, 4.8, 13.4, 3, 3.6, 1.6],
        [5.4, 4.8, 13.4, 3, 3.6, 1.6],
        [-10.4, 5.2, 12, 3.4, 5, 1.8],
        [10.4, 5.2, 12, 3.4, 5, 1.8],
        [-16.6, 7.2, 13.2, 4, 8, 2],
        [16.6, 7.2, 13.2, 4, 8, 2],
      ]) {
        part.portal(b, { wide, high, thick: 7, open: open_, spring, rise, at: [px, 1.2, 0], colour: rose, trim: pale, isOpen: true, kind: 'cusped', frame: 0.18, inside: [0.5, 0.3, 0.14] }); // prettier-ignore
        for (const side of [-1, 1]) for (let k = 0; k < 4; k++) b.box([0.5, 1, 0.12], [px + side * (open_ / 2 + 0.42), 1.9 + k * 1.15, 3.52], paints[(k + Math.round(Math.abs(px))) % 4]); // prettier-ignore
      }
      // bays with lattices over the arches, and flat eaves
      jharokha(b, { at: [0, 8.6, 3.5], wide: 5, out: 1.3, high: 3.6, colour: rose, trim: pale, crown: 1.7 });
      for (const side of [-1, 1]) {
        jharokha(b, { at: [side * 5.4, 9, 3.5], wide: 2.2, out: 0.8, high: 2.9, colour: rose, trim: pale, roof: 'dome' });
        jharokha(b, { at: [side * 10.4, 9.2, 3.5], wide: 3, out: 0.9, high: 2.6, colour: rose, trim: pale });
        jharokha(b, { at: [side * 18.8, 10.4, 3.5], wide: 2, out: 0.7, high: 2.4, colour: rose, trim: pale, roof: 'dome' });
      }
    }
    b.moveTo(x, z, angle);
    for (const [wide, y, px] of [
      [11, 14.6, 0],
      [6, 14.6, -5.6],
      [6, 14.6, 5.6],
      [5.6, 13.2, -10.4],
      [5.6, 13.2, 10.4],
      [8, 14.4, -16.6],
      [8, 14.4, 16.6],
    ])
      // prettier-ignore
      part.eaves(b, plot(wide, 7.4, px, 0), y, pale, { out: 0.9, drop: 0.3, every: 1 });
    // the pavilions on its roof
    b.box([10.4, 1.2, 7], [0, 14.6, 0], rose, { wall: JALI, bay: 1, storey: 1.2 });
    part.arcade(b, { long: 9, high: 3.4, deep: 6, bays: 3, at: [0, 15.8, 0], colour: rose, trim: pale, isOpen: true, columns: 0.18, kind: 'cusped' }); // prettier-ignore
    bangla(b, [10.4, 7.6], 2, [0, 19.7, 0], pale, { finials: 0 });
    for (const px of [-3, 0, 3]) part.bulb(b, 1.4, 2, [px, 20.4 + (px ? 0 : 1), 0], pale, { sides: 14, finial: 1 });
    for (const [px, y, size] of [
      [-7.6, 14.6, 1.6],
      [7.6, 14.6, 1.6],
      [-16.6, 14.4, 2],
      [16.6, 14.4, 2],
    ]) {
      // prettier-ignore
      b.box([size * 2.4, 0.8, size * 2.4], [px, y, 0], rose);
      chhatri(b, size, size * 3.1, [px, y + 0.8, 0], pale);
    }
  },
};

/** Birla Mandir below Moti Dungri, white marble of 1988: one spire, a pyramid of steps, a dome */
const BIRLA = { x: -347.7, z: 2586, angle: TILT };
const birlaMandir = {
  ...{ ...BIRLA, room: [90, 66], isClear: true },
  boxes: [
    [2, 0, 44, 20, 9],
    [-15, 0, 12, 12, 27],
  ],
  people: crowd([-10, 12, 34, 20], 26),
  trees: rowOfTrees([-38, 26], [38, 26], 11, { kind: 'bush', high: 3 }),
  make(b) {
    const grey = [0.58, 0.57, 0.54];
    b.box([72, 1.6, 40], [0, 0, 0], MARBLE);
    b.box([52, 1.4, 27], [2, 1.6, 0], grey);
    part.balustrade(b, [-36, 20], [36, 20], 1.6, MARBLE);
    part.balustrade(b, [-36, -20], [36, -20], 1.6, MARBLE);
    part.flight(b, 14, 1.6, [6, 0, 20], MARBLE, { going: 0.5 });
    // shrine, great hall, porch
    b.box([14, 8, 14], [-15, 3, 0], MARBLE, { wall: CARVED });
    b.box([14, 8.4, 9], [-15, 3, 0], MARBLE);
    b.box([22, 7.4, 18], [3, 3, 0], MARBLE, { wall: PANELS, bay: 4, storey: 7.4 });
    for (const px of [-6, 3, 12]) for (const side of [-1, 1]) b.box([1.6, 7.6, 0.8], [px, 3, side * 9.2], grey);
    for (const line of [plot(15, 15, -15, 0), plot(23, 19, 3, 0)]) rim(b, line, 10.4, [[0, 0], [0.9, 0.1], [0.9, 0.5], [0, 0.9]], grey); // prettier-ignore
    shikhara(b, [-15, 11, 0], 14, 24, MARBLE, { shade: grey });
    steppedRoof(b, [1, 10.8, 0], [19, 17], 9, MARBLE, { shade: grey, rise: 0.85 });
    // porches on three sides with carved columns
    for (const [px, pz, wide, deep] of [
      [20, 0, 12, 14],
      [3, 12, 9, 7],
      [3, -12, 9, 7],
    ]) {
      // prettier-ignore
      const line = plot(wide, deep, px, pz);
      for (const [cx, cz] of [...line, ...plot(wide * 0.34, deep, px, pz)]) part.column(b, [px + (cx - px) * 0.9, 3, pz + (cz - pz) * 0.9], 6, 0.5, MARBLE, 10); // prettier-ignore
      b.walls(line, 9, 1.4, MARBLE, { wall: CARVED, bay: 1.4, storey: 1.4 }, MARBLE);
      rim(b, line, 10.2, [[0, 0], [0.8, 0.1], [0.8, 0.4], [0, 0.7]], grey); // prettier-ignore
      if (px > 10) part.bulb(b, 4.6, 3.8, [px, 10.8, pz], MARBLE, { isLow: true, sides: 20 });
      else steppedRoof(b, [px, 10.6, pz], [wide * 0.7, deep * 0.8], 4, MARBLE, { shade: grey, rise: 0.6 });
    }
    b.round([[0.08, 0], [0.05, 5]], [-15, 34.6, 0], [0.6, 0.6, 0.6], { sides: 5 }); // prettier-ignore
    b.box([2, 1.2, 0.05], [-14, 37.6, 0], [0.7, 0.45, 0.04]);
  },
};
/** Moti Dungri, the small castle on the rock behind the temple */
const motiDungri = {
  ...{ x: -150, z: 2470, angle: 0.2, room: [96, 80] },
  boxes: [[0, 0, 44, 36, 34]],
  make(b) {
    const plaster = [0.5, 0.36, 0.22];
    b.moveTo(motiDungri.x, motiDungri.z, motiDungri.angle, hillAt(motiDungri.x, motiDungri.z) - 19);
    const wall = Array.from({ length: 10 }, (_, i) => [Math.cos(i * 0.628) * 27, Math.sin(i * 0.628) * 22]);
    b.walls(wall, 4, 14, plaster, { wall: BLOCKS }, false);
    b.walls(wall, 18, 9, plaster, { wall: NICHES, bay: 5, storey: 9 }, false);
    part.merlons(b, wall, 27, plaster, { high: 1.5, every: 1.6 });
    for (const [px, pz] of wall) {
      b.round(
        [
          [3.4, 16],
          [3, 28],
          [3.4, 28.4],
          [3.4, 29.4],
          [0, 29.4],
        ],
        [px, 0, pz],
        plaster,
        { sides: 12 },
      );
      part.merlons(b, oval(6.4, 6.4, 10, px, pz), 29.4, plaster, { high: 1.2, every: 1.2 });
    }
    wing(b, plot(22, 16), 33, { storeys: 6, colour: plaster, trim: CREAM });
    for (const [px, pz] of plot(20, 14)) chhatri(b, 1.8, 5.4, [px, 33, pz], plaster);
  },
};

/** Vidhan Sabha, 2001: the assembly, a palace of sandstone around yards, under one great dome */
const VIDHAN = { x: -2145.5, z: 2628, angle: 0.42 };
const vidhanSabha = {
  ...{ ...VIDHAN, room: [190, 190] },
  boxes: [
    [0, 44, 116, 22, 26],
    [0, -44, 116, 22, 26],
    [-47, 0, 22, 66, 26],
    [47, 0, 22, 66, 26],
    [0, 0, 46, 46, 36],
  ],
  people: crowd([-40, 66, 40, 84], 20),
  trees: [...rowOfTrees([-80, 76], [-30, 76], 10, { high: 7 }), ...rowOfTrees([30, 76], [80, 76], 10, { high: 7 })],
  make(b) {
    const { x, z, angle } = VIDHAN,
      stone = [0.47, 0.28, 0.17],
      pale = [0.56, 0.4, 0.27];
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      for (const end of [-1, 1]) {
        const px = end * 34;
        part.arcade(b, { long: 44, high: 6, deep: 4, bays: 9, at: [px, 0.8, 54.6], colour: stone, trim: pale, roof: 0.7, share: 0.68 }); // prettier-ignore
        for (const [y, high] of [
          [7.5, 5],
          [12.7, 5],
          [17.9, 5],
        ]) {
          // prettier-ignore
          b.box([44, high, 20], [px, y, 45], stone, { wall: NICHES, bay: 2.45, storey: high });
          rim(b, plot(44, 20, px, 45), y + high, [[0, -0.2], [1.5, -0.6], [1.5, -0.35], [0, 0.3]], pale); // prettier-ignore
          for (let i = 0; i < 4; i++) jharokha(b, { at: [px - 16 + i * 10.6, y + 0.6, 55], wide: 3.4, out: 1.3, high: 3.6, colour: stone, trim: pale, roof: y > 17 ? 'bangla' : '' }); // prettier-ignore
        }
        b.box([44, 1, 26], [px, 0, 45], pale);
        part.merlons(b, [[px - 22, 55], [px + 22, 55]], 23.2, stone, { high: 1.1, every: 1.4, isLine: true }); // prettier-ignore
        for (const k of [-14, 0, 14]) chhatri(b, 1.9, 6, [px + k, 23, 50], stone, { dome: pale });
      }
      chhatri(b, 4, 11, [56, 23, 45], stone, { dome: pale });
      b.box([11, 24, 11], [55, 0, 55], stone, { wall: NICHES, bay: 2.7, storey: 4.8 });
      chhatri(b, 4, 11, [55, 24, 55], stone, { dome: pale });
      // the great door
      part.portal(b, { wide: 24, high: 27, thick: 16, deep: 6, open: 13, spring: 13, rise: 7, at: [0, 0.8, 50], colour: stone, trim: pale, kind: 'cusped', frame: 0.9, door: [6, 7, 3.6] }); // prettier-ignore
      part.flight(b, 20, 1, [0, 0, 58.6], pale, { going: 0.6 });
      for (const px of [-10, 10]) chhatri(b, 2.4, 7.4, [px, 27.8, 54], stone, { dome: pale });
    }
    b.moveTo(x, z, angle);
    b.round([[25, 0], [25, 25], [26, 25.6], [26, 26.4], [21, 27], [21, 33], [22, 33.5], [22, 34.2]], [0, 0, 0], stone, { sides: 32, wall: ARCADE, windows: 32 }); // prettier-ignore
    part.bulb(b, 20.4, 16, [0, 34, 0], pale, { isLow: true, sides: 40, look: { wall: PLAIN }, finial: 7 });
    for (let i = 0; i < 8; i++) chhatri(b, 2.2, 6.8, [Math.cos((i * Math.PI) / 4) * 23.6, 26.4, Math.sin((i * Math.PI) / 4) * 23.6], stone, { dome: pale }); // prettier-ignore
  },
};

/** Rambagh, the palace of the last Maharaja, now a hotel in its gardens */
const RAMBAGH = [
  [[-1108, 1882], [-1137, 1938], [-1120, 1950], [-1099, 1909], [-1088, 1901], [-1078, 1906], [-1072, 1897], [-1098, 1875]],
  [[-1098, 1875], [-1072, 1897], [-1055, 1915], [-1032, 1924], [-1025, 1910], [-1029, 1896], [-1054, 1880], [-1078, 1866], [-1092, 1862]],
  [[-1137, 1938], [-1125, 1962], [-1072, 1990], [-1061, 1970], [-1077, 1958], [-1108, 1944]],
  [[-1129, 1848], [-1160, 1912], [-1172, 1933], [-1144, 1950], [-1134, 1934], [-1097, 1864]],
]; // prettier-ignore
const rambagh = {
  ...{ x: -1090, z: 1920, angle: 0, room: [150, 150] },
  boxes: [
    [28, -28, 60, 26, 11],
    [-10, 40, 60, 26, 11],
    [-50, -10, 26, 80, 11],
  ],
  trees: [...scatterTrees([70, -60, 170, 130], 40, { high: [8, 13] }), ...rowOfTrees([10, -70], [90, -20], 13, { high: 10 })],
  make(b) {
    const cream = [0.6, 0.53, 0.4],
      line = [0.42, 0.24, 0.15];
    b.moveTo(0, 0);
    for (const outline of RAMBAGH) {
      wing(b, outline, 10.4, { colour: cream, trim: line, roof: [0.5, 0.42, 0.32] });
      for (const [px, pz] of outline.filter((_, i) => i % 2 == 0)) chhatri(b, 2.1, 6.2, [px, 10.4, pz], cream, { dome: [0.5, 0.36, 0.27] }); // prettier-ignore
    }
    b.moveTo(-1062, 1941, 0.5);
    b.box([46, 0.3, 26], [0, 0, 0], LAWN);
    b.box([46, 0.35, 2.4], [0, 0, 0], [0.05, 0.12, 0.13], { wall: WATER });
    b.round(
      [
        [3, 0],
        [3, 0.8],
        [2.6, 0.8],
        [2.6, 0.5],
        [0, 0.5],
      ],
      [0, 0, 0],
      WHITE,
      { sides: 16 },
    );
  },
};

/** World Trade Park, 2012: two towers of blue glass with sails of glass on their roofs, a bridge between them, and a white tower */
const WTP = { x: -1390, z: 6900, angle: Math.PI / 2 + 0.235 };
const worldTradePark = {
  ...{ ...WTP, room: [250, 66] },
  boxes: [
    [-62, 6, 74, 32, 46],
    [56, 8, 70, 30, 42],
  ],
  people: crowd([-60, 28, 60, 34], 24),
  make(b) {
    const blue = [0.012, 0.05, 0.16],
      white = [0.64, 0.65, 0.66];
    const south = [[-1378, 6790], [-1378, 6806], [-1384, 6819], [-1391, 6838], [-1394, 6858], [-1392, 6868], [-1362, 6865], [-1356, 6853], [-1360, 6852], [-1349, 6812], [-1345, 6786], [-1352, 6782]], // prettier-ignore
      north = [[-1405, 6917], [-1414, 6936], [-1416, 6950], [-1413, 6961], [-1415, 6974], [-1424, 6984], [-1430, 7000], [-1394, 7004], [-1384, 6956], [-1375, 6934], [-1378, 6927], [-1390, 6920]]; // prettier-ignore
    for (const [map, lobes] of [
      [south, 2],
      [north, 2],
    ]) {
      const line = fromMap(map, WTP),
        xs = line.map(([px]) => px),
        [from, to] = [Math.min(...xs), Math.max(...xs)];
      for (let i = 0; i < lobes; i++) {
        // each half leans up to a slanted top like a sail, striped in white
        const [west, east] = [from + ((to - from) * i) / lobes, from + ((to - from) * (i + 1)) / lobes - 1.5],
          middle = (west + east) / 2,
          deep = 27,
          arc = 14,
          top = (u) => (i ? 44 : 38) - 9 * Math.abs(u) ** 1.4 + (i ? 3 : -2) * u,
          front = (u) => 11 + 6 * (1 - u * u);
        const across = Array.from({ length: arc + 1 }, (_, k) => (k / arc) * 2 - 1);
        for (let k = 0; k < arc; k++) {
          const [u, v] = [across[k], across[k + 1]],
            [ax, bx] = [u, v].map((s) => middle + (s * (east - west)) / 2);
          b.quad([[ax, 0, front(u)], [bx, 0, front(v)], [bx, top(v) - 10, front(v)], [ax, top(u) - 10, front(u)]], blue, { wall: CURTAIN, across: 2, up: 11 }); // prettier-ignore
          // the slanted roof of glass with white lines
          for (let s = 0; s < 6; s++) {
            const [p, q] = [s / 6, (s + 0.86) / 6],
              at = (px, w, share) => [px, top(w) - 10 * (1 - share), front(w) - share * (deep * 0.6)];
            b.quad([at(ax, u, p), at(bx, v, p), at(bx, v, q), at(ax, u, q)], blue, { wall: CURTAIN, across: 2, up: 1 });
            b.quad([at(ax, u, q), at(bx, v, q), at(bx, v, (s + 1) / 6), at(ax, u, (s + 1) / 6)], white);
          }
          b.quad([[bx, 0, -11], [ax, 0, -11], [ax, top(u) - 3, -11], [bx, top(v) - 3, -11]], blue, { wall: CURTAIN, across: 2, up: 11 }); // prettier-ignore
          b.quad([[ax, top(u), front(u) - deep * 0.6], [bx, top(v), front(v) - deep * 0.6], [bx, top(v) - 3, -11], [ax, top(u) - 3, -11]], white); // prettier-ignore
        }
        for (const [px, u] of [[west, -1], [east, 1]]) b.quad([[px, 0, -11], [px, 0, front(u)], [px, top(u) - 10, front(u)], [px, top(u) - 3, -11]], blue, { wall: CURTAIN, across: 8, up: 11 }); // prettier-ignore
      }
    }
    // the bridge with its restaurants over the road
    b.box([44, 9, 20], [-10, 9, 0], blue, { wall: CURTAIN, bay: 2, storey: 3 });
    for (const y of [8.2, 18]) b.box([44, 0.9, 21], [-10, y, 0], white);
    // the white tower with a ball, on a foot of petals
    for (const [px, high] of [
      [-16, 44],
      [36, 0],
    ]) {
      // prettier-ignore
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * 2 * Math.PI,
          leg = (r, y, w) => [px + Math.cos(angle + w) * r, y, 25 + Math.sin(angle + w) * r];
        for (const [[r, y], [s, t]] of [[[10, 0], [7.4, 6]], [[7.4, 6], [4, 9.4]], [[4, 9.4], [2, 11]]]) b.quad([leg(r, y, -0.13), leg(r, y, 0.13), leg(s, t, 0.13), leg(s, t, -0.13)], white); // prettier-ignore
      }
      if (!high) continue;
      b.round([[2, 11], [4.4, 12], [4.2, 17], [2, 20], [1.4, 32], [3.4, 36], [4.6, 37], [4.6, 38.4], [1.6, 39.4]], [px, 0, 25], white, { sides: 20 }); // prettier-ignore
      b.round([[0, 0], [2.4, 0.8], [3.4, 2.6], [2.4, 4.6], [0, 5.4]], [px, 39, 25], [0.4, 0.44, 0.48], { sides: 20 }); // prettier-ignore
    }
  },
};

/** Sawai Mansingh Stadium, home of the pink team */
const smsStadium = {
  ...{ x: -1569, z: 2383, angle: 0.05, room: [276, 290] },
  boxes: [
    [0, 0, 250, 262, 14],
    [0, 0, 150, 150, 1],
  ],
  make(b) {
    stadium(b, { field: [152, 150], outside: [252, 268], height: 17, seats: [[0.5, 0.12, 0.26], [0.09, 0.16, 0.4], [0.55, 0.2, 0.32]], colour: [0.55, 0.42, 0.34], tiers: 2, pitch: [0.4, 0.31, 0.19], roof: { colour: [0.62, 0.62, 0.6], parts: [[0.4, 0.6]], reach: 0.5 } }); // prettier-ignore
    floodlights(b, [276, 292], 48, 4);
  },
};

/** Statue Circle: Sawai Jai Singh II in white marble under his canopy */
const statueCircle = {
  ...{ x: -1341, z: 886, angle: TILT, room: [70, 70], isClear: true },
  people: crowd([-18, 10, 18, 22], 14),
  trees: Array.from({ length: 16 }, (_, i) => [Math.cos(i * 0.3927) * 27, Math.sin(i * 0.3927) * 27, 'round', 6]),
  make(b) {
    const sand = [0.5, 0.42, 0.31];
    part.pond(b, oval(22, 22, 32), 0.6, sand, { wall: WATER });
    b.box([11, 2.6, 11], [0, 0, 0], sand, { wall: PANELS, bay: 3.6, storey: 2.6 });
    b.box([8, 5, 8], [0, 0, 0], sand, { wall: PANELS, bay: 4, storey: 5 });
    b.box([5.6, 6, 5.6], [0, 0, 0], sand);
    for (const [px, pz] of plot(4.8, 4.8)) part.column(b, [px, 6, pz], 5.4, 0.32, MARBLE, 10);
    part.eaves(b, plot(5.4, 5.4), 11.7, MARBLE, { out: 1.7, drop: 0.45, every: 0.9 });
    b.box([5.2, 1.4, 5.2], [0, 11.5, 0], MARBLE, { wall: COLUMNS, bay: 0.6, storey: 1.4 });
    b.tier([5, 5], [2.2, 2.2], 1.8, [0, 12.9, 0], MARBLE);
    finial(b, [0, 14.6, 0], 2);
    // the king: coat, sash, turban
    b.round(
      [
        [0.75, 0],
        [0.62, 1.2],
        [0.42, 2],
        [0.56, 2.7],
        [0.2, 3.1],
      ],
      [0, 6, 0],
      MARBLE,
      { sides: 14 },
    );
    b.round(
      [
        [0.2, 0],
        [0.27, 0.25],
        [0.36, 0.42],
        [0.3, 0.62],
        [0, 0.75],
      ],
      [0, 9, 0],
      MARBLE,
      { sides: 12 },
    );
    for (const side of [-1, 1]) b.tier([0.24, 0.26], [0.2, 0.22], 1.2, [side * 0.62, 7.4, 0.14], MARBLE);
  },
};
/** Jawahar Kala Kendra by Charles Correa, 1991: nine squares of red sandstone, one of them turned out */
const kalaKendra = {
  ...{ x: -972, z: 4333, angle: 0.24, room: [112, 112] },
  boxes: [[0, 0, 88, 88, 8]],
  make(b) {
    const red = [0.33, 0.13, 0.085];
    for (let i = 0; i < 9; i++) {
      const [px, pz] = [((i % 3) - 1) * 30 + (i == 2 ? 9 : 0), (Math.floor(i / 3) - 1) * 30 - (i == 2 ? 9 : 0)],
        line = plot(28.4, 28.4, px, pz);
      b.walls(line, 0, 8, red, { wall: PLAIN }, i == 4 ? false : [0.4, 0.27, 0.19]);
      rim(b, line, 8, [[0, 0], [0.4, 0], [0.4, 0.4], [-0.6, 0.4], [-0.6, 0]], WHITE); // prettier-ignore
      if (i == 4) {
        b.walls(plot(27, 27, px, pz), 0, 8, red, {}, false);
        for (let k = 0; k < 8; k++) b.walls(plot(26 - k * 2.6, 26 - k * 2.6, px, pz), 0, 0.3 + (7 - k) * 0.42, [0.45, 0.31, 0.23]); // prettier-ignore
      } else {
        // the sign of its planet, inlaid in white, on the outside
        for (const [ox, oz, turn] of [[0, 14.3, 0], [14.3, 0, Math.PI / 2]]) // prettier-ignore
          if (!turn) b.quad([[px - 1.6 + ox, 3, pz + oz], [px + 1.6 + ox, 3, pz + oz], [px + ox, 6, pz + oz], [px + ox, 6, pz + oz]], WHITE); // prettier-ignore
        b.tier([9, 9], [0.2, 0.2], 4, [px, 8, pz], [0.4, 0.27, 0.19]);
      }
    }
  },
};
/** Raj Mandir, 1976: the cinema like a cream cake */
const rajMandir = {
  ...{ x: -886, z: 8, angle: 0.25, room: [58, 62] },
  boxes: [[0, 0, 40, 44, 15]],
  make(b) {
    const cream = [0.62, 0.46, 0.4],
      icing = [0.66, 0.62, 0.55];
    b.box([40, 14, 40], [0, 0, -3], cream);
    // waves of plaster that swing around the front, with stars that light up
    for (let k = 0; k < 6; k++) {
      const row = Array.from({ length: 33 }, (_, i) => {
        const u = i / 16 - 1;
        return [u * 21, 17 + 3.4 * Math.cos(u * Math.PI * 0.5) + Math.sin(u * 7 + k * 0.7) * 0.9];
      });
      for (let i = 0; i < 32; i++) {
        const [[ax, az], [bx, bz]] = [row[i], row[i + 1]],
          y = 3.8 + k * 2;
        b.quad(
          [
            [ax, y, az],
            [bx, y, bz],
            [bx, y + 1.3, bz + 0.5],
            [ax, y + 1.3, az + 0.5],
          ],
          k % 2 ? icing : cream,
        );
        b.quad([[ax, y + 1.3, az + 0.5], [bx, y + 1.3, bz + 0.5], [bx, y + 2, bz], [ax, y + 2, az]], k % 2 ? cream : icing); // prettier-ignore
      }
    }
    b.box([36, 3.6, 1], [0, 0, 17], [0.1, 0.09, 0.08], { wall: GLOW, bay: 3, storey: 3.6 });
    b.box([42, 0.6, 5], [0, 3.4, 18.4], icing);
    for (const [px, y] of [[-13, 9], [-6, 12], [2, 8.6], [8, 13], [14, 10]]) b.round([[0.9, 0], [0, 0.9]], [px, y, 21], [0.8, 0.6, 0.3], { sides: 5, wall: GLOW }); // prettier-ignore
  },
};

export const NEW_CITY = [
  open(ALBERT.x, ALBERT.z, TILT, 230, 210), // its garden
  albertHall,
  patrikaGate,
  open(-150, 2470, 0, 100, 84),
  birlaMandir,
  motiDungri,
  vidhanSabha,
  rambagh,
  worldTradePark,
  smsStadium,
  statueCircle,
  kalaKendra,
  rajMandir,
];
