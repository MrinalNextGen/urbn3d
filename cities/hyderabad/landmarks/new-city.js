import { ARCHES, CARVED, CURTAIN, GILDED, NICHES, PIERS } from '../../../src/engine/city/landmark-builder.js';
import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { GOLD, chhatri, floodlights, fromMap, oval, stadium } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { buddhaStanding, speaker } from '../../../src/engine/city/statue-parts.js';
import { cable, deck } from '../../../src/engine/city/bridge-model.js';
import { seededRandom } from '../../../src/engine/math.js';
import OUTLINES from './outlines.json';

/* Around the lake, and the city of the last hundred years. Outlines from OpenStreetMap; looks after photos on Wikimedia Commons */

const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]], // prettier-ignore
  block = (width, depth, x = 0, z = 0) => corners.map(([sx, sz]) => [x + (sx * width) / 2, z + (sz * depth) / 2]),
  ringOf = (count, radius, put, from = 0) => {
    for (let i = 0; i < count; i++) {
      const turn = from + (i / count) * 2 * Math.PI;
      put(Math.cos(turn) * radius, Math.sin(turn) * radius, turn);
    }
  };

/** Over the Durgam Cheruvu. Its road is lifted: see src/engine/city/bridges.js */
export const CABLE_BRIDGE = {
  // prettier-ignore
  points: [[-7160, -1420], [-7198, -1370], [-7231, -1351], [-7645, -1245], [-7677, -1250], [-7705, -1280]],
  width: 26,
  height: 15,
  ramp: 130,
};
const CONCRETE = [0.55, 0.54, 0.52];

const cableBridge = {
  ...{ x: 0, z: 0 },
  make(b) {
    const rows = deck(b, CABLE_BRIDGE, { colour: CONCRETE, thick: 2.6, gap: 3, pier: { every: 80, width: 3 } });
    for (const share of [0.31, 0.72]) {
      const { x, z, sideX, sideZ, y } = rows[Math.round(share * (rows.length - 1))],
        [wayX, wayZ] = [sideZ, -sideX];
      b.moveTo(x, z, Math.atan2(wayZ, wayX));
      // one tower in the middle of the road, with a slit
      for (const side of [-1, 1]) b.tier([5, 1.4], [3.4, 1], 72, [0, 0, side * 1.6], CONCRETE);
      b.tier([4, 4], [1.6, 1.2], 7, [0, 71, 0], CONCRETE);
      b.moveTo(0, 0);
      for (let i = 1; i <= 13; i++)
        for (const front of [-1, 1])
          for (const side of [-1, 1]) {
            const out = i * 8.6;
            cable(
              b,
              [x, 30 + i * 3.2, z],
              [x + wayX * out * front + sideX * side * 1.8, y + 0.8, z + wayZ * out * front + sideZ * side * 1.8],
              [0.8, 0.79, 0.76],
              0.15,
            );
          }
    }
  },
};
/** 18 metres of white granite on the Rock of Gibraltar, in the Hussain Sagar */
const buddha = {
  ...{ x: 1589, z: 490, angle: -Math.PI / 2, room: [70, 90], isClear: true },
  boxes: [[0, 0, 8, 6, 26]],
  trees: [
    ...rowOfTrees([-11, 20], [-11, 46], 6, { kind: 'palm', high: 7 }),
    ...rowOfTrees([11, 20], [11, 46], 6, { kind: 'palm', high: 7 }),
  ],
  people: crowd([-9, 14, 9, 44], 30, { y: 1.6 }),
  make(b) {
    const stone = [0.4, 0.375, 0.34],
      gold = [0.46, 0.35, 0.16],
      paved = [0.36, 0.335, 0.295],
      rock = [0.17, 0.145, 0.115],
      quay = [[-14.6, -14], [14.6, -14], [14.6, 49], [-14.6, 49]], // prettier-ignore
      random = seededRandom(1992);
    b.walls(quay, -1, 2.6, [0.3, 0.27, 0.23], {}, paved);
    for (let i = 0; i < 4; i++) {
      const [from, to] = [quay[i], quay[(i + 1) % 4]];
      part.balustrade(b, from, to, 1.6, stone, { every: 1.1 });
      const count = Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / 2);
      for (let k = 0; k < count; k++) {
        const size = 0.9 + random() * 1.3;
        b.round([[size, -0.8], [size * 0.9, size * 0.4], [size * 0.4, size * 0.8], [0, size * 0.85]], [(from[0] + ((to[0] - from[0]) * k) / count) * 1.08, 0, from[1] + ((to[1] - from[1]) * k) / count + Math.sign(from[1] - 10) * 0.6], rock, { sides: 6 }); // prettier-ignore
      }
    }
    // a round base in three steps with reliefs, lotus leaves under the feet
    b.round([[11.4, 0], [11.4, 0.6], [10.6, 0.7], [10.6, 1.4], [9.8, 1.5]], [0, 1.6, 0], paved, { sides: 40 }); // prettier-ignore
    b.round([[8.6, 0], [8.6, 0.5], [8, 0.8], [8, 3.6], [8.8, 4], [8.8, 4.5], [0, 4.6]], [0, 3, 0], gold, { sides: 32, wall: CARVED, windows: 24 }); // prettier-ignore
    b.round([[4.4, 0], [4.4, 0.5], [3.9, 0.8], [3.9, 2], [4.5, 2.4], [4.5, 2.8], [0, 2.9]], [0, 7.6, 0], gold, { sides: 24, wall: NICHES }); // prettier-ignore
    ringOf(16, 3.4, (px, pz) => b.round([[0.1, 0], [0.75, 0.4], [0.55, 0.95], [0, 1.2]], [px, 10.3, pz], stone, { sides: 6 })); // prettier-ignore
    ringOf(20, 9.7, (px, pz) => b.round([[0.24, 0], [0.24, 1.2], [0.36, 1.3], [0, 1.8]], [px, 3, pz], gold, { sides: 6 })); // prettier-ignore
    buddhaStanding(b, [0, 10.9, 0], 17.5, stone);
  },
};

/** The Secretariat of 2023: six floors around a court, white with many domes, blue arches in the middle */
const secretariat = {
  ...{ x: 981, z: 1131.5, angle: 1.566, room: [214, 124] },
  boxes: [
    [0, 38, 190, 20, 30],
    [0, -38, 190, 20, 30],
    [-86, 0, 20, 80, 30],
    [86, 0, 20, 80, 30],
    [0, 36, 34, 30, 60],
    [0, -36, 34, 30, 60],
  ],
  trees: [-1, 1].flatMap((side) => rowOfTrees([-94, side * 62], [94, side * 62], 9, { kind: 'palm', high: 10 })),
  people: crowd([-40, 54, 40, 90], 30),
  make(b) {
    const white = [0.6, 0.59, 0.56],
      band = [0.36, 0.235, 0.18],
      glass = [0.025, 0.08, 0.15],
      { x, z, angle } = secretariat,
      crowned = (px, y, pz, radius) => {
        b.round([[radius, 0], [radius, radius * 0.7], [radius * 1.14, radius * 0.8], [radius * 1.14, radius * 0.95], [radius * 0.92, radius]], [px, y, pz], white, { sides: 16, wall: ARCHES, windows: 12 }); // prettier-ignore
        part.bulb(b, radius * 0.95, radius * 1.45, [px, y + radius, pz], white, { sides: 20, finial: radius * 0.6 });
      };
    const outside = block(192, 98),
      court = block(148, 56);
    b.walls(grown(outside, 3), 0, 1.6, band);
    for (const [line, isOut] of [
      [outside, true],
      [court, false],
    ]) {
      for (let floor = 0; floor < 6; floor++) b.walls(line, 1.6 + floor * 4.6, 4.6, floor == 5 ? band : white, { wall: ARCHES, bay: 3.4, storey: 4.6 }, false); // prettier-ignore
      if (isOut) for (let floor = 1; floor < 6; floor++) rim(b, line, 1.4 + floor * 4.6, [[0, 0], [0.6, 0], [0.6, 0.45], [0, 0.5]], white); // prettier-ignore
    }
    for (const side of [-1, 1]) {
      level(b, block(192, 21, 0, side * 38.5), 29.2, white);
      level(b, block(22, 56, side * 85, 0), 29.21, white);
    }
    part.eaves(b, outside, 29.4, white, { out: 1.6, drop: 0.3, every: 3.4 });
    part.balustrade(b, outside[3], outside[2], 29.6, white, { every: 1.6 });
    part.balustrade(b, outside[0], outside[1], 29.6, white, { every: 1.6 });
    // bays with blue arches and a dome, all along the fronts
    for (const front of [0, Math.PI]) {
      b.moveTo(x, z, angle + front);
      for (const px of [-90, -72, -54, -36, 36, 54, 72, 90]) {
        b.box([8.4, 31, 5], [px, 0, 48.6], white, { wall: ARCHES, bay: 2.8, storey: 5.2 });
        part.portal(b, { wide: 7.6, high: 21, thick: 1, deep: 0.8, open: 4, spring: 14, rise: 3, at: [px, 6, 51.4], colour: white, trim: white, frame: 0.2, door: false, inside: glass, back: CURTAIN }); // prettier-ignore
        crowned(px, 31, 47.6, Math.abs(px) > 80 ? 3.6 : 2.5);
      }
      // the middle: three steps up to the great dome
      b.box([52, 36, 26], [0, 0, 39], white, { wall: ARCHES, bay: 3.7, storey: 4.6 });
      b.box([38, 45, 24], [0, 0, 39], white, { wall: ARCHES, bay: 3.8, storey: 5 });
      part.portal(b, { wide: 20, high: 43, thick: 3.4, deep: 2.4, open: 11, spring: 28, rise: 7, at: [0, 1.6, 52.6], colour: white, trim: white, frame: 0.5, door: false, inside: glass, back: CURTAIN }); // prettier-ignore
      part.flight(b, 30, 1.6, [0, 0, 54.4], [0.4, 0.38, 0.34], { going: 0.7, splay: 0.5 });
      for (const [sx, sz] of corners) {
        crowned(sx * 23, 36, 39 + sz * 10, 2.4);
        crowned(sx * 16, 45, 39 + sz * 10, 2.9);
      }
      for (const side of [-1, 1]) crowned(side * 16, 45, 39, 2.2);
      b.round([[11.4, 0], [11.4, 1.4], [10.4, 1.8], [10.4, 8.6], [11.8, 9.2], [11.8, 10.2], [10, 10.6]], [0, 45, 39], white, { sides: 28, wall: ARCHES, windows: 20 }); // prettier-ignore
      part.bulb(b, 10, 14.6, [0, 55.4, 39], white, { sides: 36, finial: 6 });
    }
    b.moveTo(x, z, angle);
    part.pond(b, oval(26, 26, 32), 0.3, white);
  },
};

/** The statue of Dr. Ambedkar, 38 metres of bronze over a round hall like the old Parliament */
const ambedkar = {
  ...{ x: 841, z: 739, angle: Math.PI, room: [100, 110], isClear: true },
  boxes: [
    [0, 0, 44, 44, 13],
    [0, 0, 12, 9, 53],
  ],
  trees: scatterTrees([-48, -50, 48, 50], 40, { kinds: ['palm', 'round', 'bush'], high: [4, 9], isFree: (x, z) => Math.hypot(x, z) > 38 && Math.abs(x) > 14 }), // prettier-ignore
  people: [...crowd([-12, 32, 12, 52], 34), ...crowd([-18, -18, 18, 18], 20, { y: 13, isFree: (x, z) => Math.hypot(x, z) > 13 && Math.hypot(x, z) < 20, seed: 9 })], // prettier-ignore
  make(b) {
    const sand = [0.38, 0.265, 0.22],
      pale = [0.52, 0.43, 0.36],
      red = [0.27, 0.05, 0.045],
      bronze = [0.115, 0.075, 0.058];
    b.round([[27, 0], [27, 1.2], [26, 1.2], [26, 1.8], [0, 1.8]], [0, 0, 0], sand, { sides: 56 }); // prettier-ignore
    b.round([[19.4, 0], [19.4, 10]], [0, 1.8, 0], [0.2, 0.14, 0.115], { sides: 48, wall: ARCHES, windows: 40 }); // prettier-ignore
    ringOf(40, 23, (px, pz) => part.column(b, [px, 1.8, pz], 9, 0.62, pale, 10));
    b.round([[19.4, 0], [24.4, 0], [24.4, 1.6], [25.2, 1.9], [25.2, 2.3], [23.6, 2.6], [23.6, 3.8], [23, 3.8], [23, 2.6], [0, 2.6]], [0, 10.8, 0], sand, { sides: 56 }); // prettier-ignore
    b.round([[25.3, 1], [25.35, 1], [25.35, 1.7]], [0, 11, 0], [0.5, 0.3, 0.05], { sides: 56 }); // prettier-ignore
    part.flight(b, 17, 1.8, [0, 0, 27], red, { going: 0.9, rise: 0.22 });
    b.box([4, 0.1, 20], [0, 13.42, 14], red);
    b.round([[9.4, 0], [8.4, 2.4], [7.8, 4.6], [7.8, 5]], [0, 13.4, 0], [0.46, 0.28, 0.09], { sides: 40, wall: PIERS, windows: 60 }); // prettier-ignore
    b.round([[8.3, 0], [8.3, 0.5], [0, 0.55]], [0, 18.4, 0], red, { sides: 40 }); // prettier-ignore
    speaker(b, [0, 18.9, 0], 34.6, bronze);
  },
};

/** Birla Mandir: white marble on the hill of Naubat Pahad, terraces and stairs, a spire of Orissa and a gate of the south */
const birlaMandir = {
  ...{ x: 977, z: 1540, angle: 0, room: [130, 130] },
  boxes: [
    [0, 0, 84, 84, 20],
    [0, -14, 20, 20, 62],
  ],
  trees: scatterTrees([-62, -62, 62, 62], 60, { kinds: ['round', 'bush', 'umbrella'], high: [4, 9], isFree: (x, z) => Math.hypot(x, z) > 60 }), // prettier-ignore
  people: [...crowd([-22, 22, 22, 30], 20, { y: 27.3 }), ...crowd([-28, 34, 28, 43], 16, { y: 20.3, seed: 6 })],
  make(b) {
    const marble = [0.6, 0.59, 0.575],
      shade = [0.5, 0.49, 0.475],
      random = seededRandom(1976);
    // the rock, uneven and grown over
    const COUNT = 30,
      rough = Array.from({ length: COUNT * 7 }, () => random()),
      at = (i, k) => {
        const [radius, up] = [[62, 0], [56, 6], [51, 9], [46, 15], [42, 18], [36, 19.6], [0, 19.6]][k], // prettier-ignore
          turn = (i / COUNT) * 2 * Math.PI,
          size = radius * (0.92 + 0.14 * rough[(i % COUNT) + k * COUNT]);
        return [Math.cos(turn) * size, up * (0.93 + 0.1 * rough[(i % COUNT) + k * COUNT]), Math.sin(turn) * size];
      };
    for (let k = 1; k < 7; k++)
      for (let i = 0; i < COUNT; i++) {
        const tint = 0.8 + 0.45 * rough[(i * 7 + k * 3) % rough.length];
        b.quad([at(i + 1, k - 1), at(i, k - 1), at(i, k), at(i + 1, k)], (k % 2 ? [0.185, 0.155, 0.12] : [0.085, 0.105, 0.04]).map((c) => c * tint)); // prettier-ignore
      }
    for (let n = 0; n < 70; n++) {
      const [turn, radius, size] = [random() * 6.283, 47 + random() * 12, 1 + random() * 2.8];
      b.round([[size, -size], [size * 1.1, 0], [size * 0.7, size * 0.7], [0, size * 0.9]], [Math.cos(turn) * radius, (62 - radius) * 0.9, Math.sin(turn) * radius], random() > 0.4 ? [0.19, 0.16, 0.125] : [0.04, 0.075, 0.022], { sides: 8 }); // prettier-ignore
    }
    // terraces with railings, stairs from one to the next
    const terrace = (wide, deep, z, from, to) => {
      const outline = block(wide, deep, 0, z);
      b.walls(outline, from, to - from, marble, { wall: NICHES, bay: 4, storey: to - from }, shade);
      rim(b, outline, to - 0.4, [[0, 0], [0.7, 0.1], [0.7, 0.4], [0, 0.42]], marble); // prettier-ignore
      outline.forEach((point, i) => part.balustrade(b, point, outline[(i + 1) % 4], to, marble, { every: 1.3 }));
    };
    terrace(72, 88, 0, 12, 20);
    terrace(56, 66, -4, 20, 27);
    part.flight(b, 11, 7, [-14, 20, 29], marble, { going: 0.44 });
    part.flight(b, 14, 14, [8, 6, 44], marble, { going: 0.5 });
    /** A spire that bends inwards, with ribs and small copies of itself on its sides */
    const spire = (px, y, pz, wide, high, copies = true) => {
      const line = [[0.5, 0], [0.5, 0.12], [0.485, 0.28], [0.455, 0.44], [0.405, 0.58], [0.335, 0.7], [0.25, 0.79], [0.17, 0.84]].map(([r, h]) => [r * wide * 1.3, h * high]), // prettier-ignore
        plan = [[1, 0.34], [1, -0.34], [0.86, -0.34], [0.86, -0.66], [0.66, -0.66], [0.66, -0.86], [0.34, -0.86], [0.34, -1]], // prettier-ignore
        full = [0, 1, 2, 3].flatMap((q) => plan.map(([u, v]) => { const [c, s] = [[1, 0], [0, -1], [-1, 0], [0, 1]][q]; return [u * c + v * s, -u * -s + v * c]; })); // prettier-ignore
      for (let k = 1; k < line.length; k++)
        full.forEach((from, i) => {
          const to = full[(i + 1) % full.length],
            put = ([u, v], [r, h]) => [px + u * r * 0.76, y + h, pz + v * r * 0.76];
          b.quad([put(from, line[k - 1]), put(to, line[k - 1]), put(to, line[k]), put(from, line[k])], i % 2 ? shade : marble, { wall: CARVED }); // prettier-ignore
        });
      b.round([[0.15, 0.82], [0.13, 0.86], [0.24, 0.875], [0.27, 0.9], [0.22, 0.925], [0.1, 0.935]].map(([r, h]) => [r * wide, h * high]), [px, y, pz], marble, { sides: 20 }); // prettier-ignore
      b.round([[0.05, 0.93], [0.09, 0.95], [0.03, 0.97], [0.01, 1.01], [0, 1.02]].map(([r, h]) => [r * wide, h * high]), [px, y, pz], GOLD, { sides: 10, wall: GILDED }); // prettier-ignore
      if (copies) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) spire(px + dx * wide * 0.44, y, pz + dz * wide * 0.44, wide * 0.36, high * 0.56, false); // prettier-ignore
    };
    /** A roof of flat steps, like a pyramid */
    const steps = (px, y, pz, wide, count) => {
      for (let i = 0; i < count; i++) {
        const size = wide * (1 - (i / count) * 0.8);
        b.box([size, 0.75, size], [px, y + i * 1.05, pz], marble);
        b.box([size * 0.93, 0.32, size * 0.93], [px, y + i * 1.05 + 0.75, pz], shade);
      }
      b.round([[wide * 0.12, 0], [wide * 0.17, 0.5], [wide * 0.14, 1.2], [wide * 0.04, 1.8], [0, 3]], [px, y + count * 1.05, pz], marble, { sides: 14 }); // prettier-ignore
    };
    b.box([17, 8.6, 17], [0, 27, -16], marble, { wall: CARVED });
    b.box([18.4, 0.9, 18.4], [0, 35.4, -16], marble);
    spire(0, 36, -16, 17, 34);
    for (const side of [-1, 1]) {
      b.box([8.6, 6, 8.6], [side * 19, 27, -18], marble, { wall: CARVED });
      spire(side * 19, 33, -18, 7.8, 15);
    }
    // the hall before it, open on columns
    for (let side = 0; side < 4; side++) {
      b.moveTo(birlaMandir.x, birlaMandir.z + 5, (side * Math.PI) / 2);
      part.arcade(b, { long: 21, high: 7.6, deep: 3, bays: 5, at: [0, 27, 9], colour: marble, trim: shade, kind: 'cusped', columns: 0.4, spring: 0.56, rise: 0.28, isOpen: true, hasEnds: false }); // prettier-ignore
    }
    b.moveTo(birlaMandir.x, birlaMandir.z);
    part.eaves(b, block(21, 21, 0, 5), 34.6, marble, { out: 1.6, drop: 0.5, every: 2 });
    steps(0, 35.2, 5, 20, 9);
    for (const [px, pz] of block(17, 17, 0, 5)) steps(px, 35.2, pz, 5, 4);
    // the gate tower, the flag mast of brass
    for (let i = 0; i < 6; i++) {
      const [wide, deep] = [11.4 - i * 1.15, 8 - i * 0.8];
      b.tier([wide, deep], [wide - 0.5, deep - 0.4], 2.5, [-24, 20 + (i ? 4.4 + (i - 1) * 3 : 0), 38], marble, { wall: CARVED }); // prettier-ignore
      b.box([wide + 0.5, 0.5, deep + 0.5], [-24, 22.5 + (i ? 4.4 + (i - 1) * 3 : 1.9), 38], shade);
    }
    b.box([11.4, 1.9, 8], [-24, 22.5, 38], marble, { wall: CARVED });
    for (let i = -2; i <= 2; i++) b.round([[0.4, 0], [0.55, 0.5], [0.2, 1], [0, 1.6]], [-24 + i * 1.1, 40, 38], GOLD, { sides: 8, wall: GILDED }); // prettier-ignore
    b.round([[0.9, 0], [0.9, 1.4], [0.34, 1.8], [0.26, 13], [0.9, 13.4], [0.9, 13.8], [0.3, 14], [0, 15]], [13, 27, 24], GOLD, { sides: 12, wall: GILDED }); // prettier-ignore
  },
};

/** The Arts College of Osmania University, 1939: pink granite, a gate as high as the house */
const artsCollege = {
  ...{ x: 7045, z: 88, angle: -0.53, room: [130, 130] },
  boxes: [
    [0, 0, 104, 98, 17],
    [0, 54, 30, 14, 26],
  ],
  trees: [-1, 1].flatMap((side) => [...rowOfTrees([side * 24, 78], [side * 24, 170], 11, { kind: 'palm', high: 11 }), ...rowOfTrees([side * 34, 72], [side * 62, 72], 9, { kind: 'umbrella', high: 9 })]), // prettier-ignore
  people: crowd([-20, 66, 20, 110], 34),
  make(b) {
    const pink = [0.285, 0.2, 0.165],
      trim = [0.36, 0.27, 0.225],
      map = fromMap(OUTLINES.arts, artsCollege);
    b.walls(grown(map, 1.6), 0, 1.4, trim);
    b.walls(map, 1.4, 14.6, pink, { wall: ARCHES, bay: 4.6, storey: 7.3 }, [0.3, 0.25, 0.21]);
    rim(b, map, 8.4, [[0, 0], [0.4, 0.1], [0.4, 0.5], [0, 0.6]], trim); // prettier-ignore
    part.eaves(b, map, 15.6, trim, { out: 1.4, drop: 0.3, every: 2.3 });
    part.merlons(b, map, 16, trim, { high: 1.3, every: 1.5 });
    b.box([32, 24, 16], [0, 1.4, 52], pink);
    part.portal(b, { wide: 26, high: 24, thick: 4, deep: 3.4, open: 13, spring: 10.4, rise: 8, at: [0, 1.4, 60.4], colour: pink, trim, frame: 0.7, door: [6, 7, 3.6], inside: [0.1, 0.07, 0.056] }); // prettier-ignore
    part.merlons(b, block(32, 18, 0, 53), 25.4, trim, { high: 1.6, every: 1.6 });
    for (const side of [-1, 1]) {
      b.round([[2.6, 0], [2.5, 25], [3.1, 25.6], [3.1, 26.4], [2.2, 26.8]], [side * 15.4, 1.4, 60], pink, { sides: 8, wall: NICHES }); // prettier-ignore
      chhatri(b, 2, 6, [side * 15.4, 28.2, 60], trim);
      for (const y of [1.4, 8.9]) part.arcade(b, { long: 30, high: 6.8, deep: 3.4, bays: 6, at: [side * 34, y, 52], colour: pink, trim, spring: 0.46, rise: 0.34 }); // prettier-ignore
    }
    part.flight(b, 24, 1.4, [0, 0, 62.6], trim, { going: 0.7, splay: 0.4 });
  },
};

/** Cyber Towers of 1998: a ring in four quarters around a drum of glass */
const cyberTowers = {
  ...{ x: -8381, z: -3374, angle: 0.99, room: [104, 100] },
  boxes: [[0, 0, 76, 76, 42]],
  trees: scatterTrees([-50, -48, 50, 48], 22, { kinds: ['palm', 'bush'], high: [3, 8], isFree: (x, z) => Math.hypot(x, z) > 47 }),
  make(b) {
    const stone = [0.4, 0.365, 0.315],
      glass = [0.04, 0.08, 0.1];
    for (let quarter = 0; quarter < 4; quarter++) {
      const from = (quarter * Math.PI) / 2 + 0.16,
        to = ((quarter + 1) * Math.PI) / 2 - 0.16,
        ring = (radius, a, c) => Array.from({ length: 13 }, (_, i) => a + ((c - a) * i) / 12).map((turn) => [Math.cos(turn) * radius, Math.sin(turn) * radius]), // prettier-ignore
        outline = [...ring(43, from, to), ...ring(24, to, from)];
      b.walls(outline, 0, 40, glass, { wall: CURTAIN, bay: 2.4, storey: 4 });
      // a band of stone on every floor, and a frame at both ends
      for (let floor = 0; floor <= 10; floor++) rim(b, outline, floor * 4 - 0.6, [[0, 0], [0.55, 0], [0.55, 1.7], [0, 1.7]], stone); // prettier-ignore
      for (const turn of [from, to]) {
        const [c, s] = [Math.cos(turn), Math.sin(turn)];
        b.round([[2.4, 0], [2.4, 43], [0, 43.4]], [c * 42, 0, s * 42], stone, { sides: 12 }); // prettier-ignore
      }
      level(b, outline, 41.1, stone);
    }
    b.round([[21, 0], [21, 44], [19, 46], [9, 48], [0, 48.4]], [0, 0, 0], glass, { sides: 32, wall: CURTAIN, windows: 48 }); // prettier-ignore
    b.round([[25, 0], [25, 0.6], [0, 0.7]], [0, 5, 0], stone, { sides: 32 }); // prettier-ignore
    b.round([[0.4, 0], [0.12, 16], [0, 16.2]], [0, 48, 0], [0.6, 0.6, 0.6], { sides: 6 }); // prettier-ignore
  },
};
/** T-Hub: two bent slabs of glass, one leaning on the other */
const tHub = {
  ...{ x: -8762, z: -1640, angle: 0.35, room: [130, 70] },
  boxes: [[0, 0, 110, 40, 44]],
  make(b) {
    const glass = [0.045, 0.07, 0.09],
      steel = [0.5, 0.51, 0.52];
    b.tier([96, 30], [110, 44], 21, [0, 6, 0], glass, { wall: CURTAIN, bay: 3, storey: 4 });
    b.tier([110, 44], [92, 32], 21, [0, 27, 0], glass, { wall: CURTAIN, bay: 3, storey: 4 });
    b.box([112, 1.2, 46], [0, 26.6, 0], steel);
    b.box([50, 6, 22], [0, 0, 0], steel);
    for (const x of [-40, -20, 20, 40]) for (const z of [-11, 11]) b.box([1.6, 6, 1.6], [x, 0, z], steel);
  },
};
const uppal = {
  ...{ x: 9610, z: 1490, angle: 0.52, room: [240, 240], isClear: true },
  boxes: [
    [0, -92, 150, 28, 26],
    [0, 92, 150, 28, 26],
    [-92, 0, 28, 150, 26],
    [92, 0, 28, 150, 26],
  ],
  make(b) {
    stadium(b, {
      field: [156, 150],
      outside: [226, 222],
      height: 26,
      pitch: [0.38, 0.31, 0.2],
      seats: [[0.55, 0.2, 0.03], [0.5, 0.17, 0.03], [0.62, 0.3, 0.06]], // prettier-ignore
      roof: { colour: [0.85, 0.86, 0.86], parts: [[0.12, 0.38], [0.62, 0.88]], reach: 0.62, rise: 9 }, // prettier-ignore
    });
    floodlights(b, [250, 246], 46, 6);
  },
};
const lalBahadur = {
  ...{ x: 1420, z: 2282, angle: -1.41, room: [196, 196], isClear: true },
  boxes: [],
  make(b) {
    stadium(b, { field: [152, 146], outside: [190, 186], height: 11, tiers: 1, pitch: [0.38, 0.31, 0.2], seats: [[0.42, 0.4, 0.36], [0.5, 0.48, 0.43]] }); // prettier-ignore
    floodlights(b, [206, 200], 36);
  },
};
export const NEW_CITY = [
  cableBridge,
  buddha,
  secretariat,
  ambedkar,
  birlaMandir,
  artsCollege,
  cyberTowers,
  tHub,
  uppal,
  lalBahadur,
];
