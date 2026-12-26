import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { ARCADE, ARCHES, JALI, NICHES, WATER } from '../../../src/engine/city/landmark-builder.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { chhatri, fromMap } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import OUTLINES from './outlines.json';

/* Hyderabad of the Qutb Shahis and the Nizams. Outlines from OpenStreetMap; heights and looks after photos on Wikimedia Commons */

const LIME = [0.39, 0.33, 0.24], // plaster of the Charminar
  PALE = [0.5, 0.44, 0.34],
  GRANITE = [0.2, 0.172, 0.142],
  WHITE = [0.62, 0.605, 0.57],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]], // prettier-ignore
  block = (width, depth, x = 0, z = 0) => corners.map(([sx, sz]) => [x + (sx * width) / 2, z + (sz * depth) / 2]);

/** A ring of small open arches on a round tower: slabs, posts, a dark wall behind them */
const gallery = (b, [x, y, z], radius, high, colour, { posts = 12 } = {}) => {
  b.round([[radius * 0.72, -radius * 0.42], [radius * 1.08, -radius * 0.05], [radius * 1.14, 0], [radius * 1.14, 0.35], [radius, 0.36]], [x, y, z], colour, { sides: posts }); // prettier-ignore
  b.round([[radius * 0.66, 0.3], [radius * 0.66, high]], [x, y, z], colour.map((c) => c * 0.4), { sides: posts }); // prettier-ignore
  for (let i = 0; i < posts; i++) {
    const [a, c] = [i, i + 1].map((k) => (k / posts) * 2 * Math.PI),
      at = (share, up) => {
        const turn = a + (c - a) * share;
        return [x + Math.cos(turn) * radius, y + up, z - Math.sin(turn) * radius];
      },
      arch = [0.16, 0.16, 0.3, 0.5, 0.7, 0.84, 0.84].map((share, k) => at(share, [0.35, 0.56, 0.74, 0.82, 0.74, 0.56, 0.35][k] * high)); // prettier-ignore
    b.quad([at(0, 0.35), at(0.16, 0.35), at(0.16, high), at(0, high)], colour);
    b.quad([at(0.84, 0.35), at(1, 0.35), at(1, high), at(0.84, high)], colour);
    for (let k = 1; k < 5; k++) b.quad([arch[k], arch[k + 1], at([0.16, 0.3, 0.5, 0.7, 0.84][k], high), at([0.16, 0.3, 0.5, 0.7, 0.84][k - 1], high)], colour); // prettier-ignore
    b.quad([at(0.16, 0.35), at(0.84, 0.35), at(0.84, high * 0.3), at(0.16, high * 0.3)], colour, { wall: JALI });
  }
  b.round([[radius, 0], [radius * 1.2, 0.2], [radius * 1.2, 0.5], [radius * 0.7, 0.7]], [x, y + high, z], colour, { sides: posts }); // prettier-ignore
};
/** One of the towers of the Charminar, 48 metres: four storeys with galleries under a dome like a bud */
const charTower = (b, [x, z]) => {
  b.round([[3.1, 0], [3.1, 1.4], [2.7, 1.8], [2.6, 14.4]], [x, 0.8, z], LIME, { sides: 12, wall: NICHES }); // prettier-ignore
  gallery(b, [x, 16, z], 3, 3.5, LIME);
  gallery(b, [x, 20.6, z], 2.85, 3.3, LIME);
  b.round([[2.1, 0], [2.05, 6]], [x, 24.4, z], LIME, { sides: 12, wall: NICHES }); // prettier-ignore
  gallery(b, [x, 31, z], 2.6, 3.1, LIME);
  b.round([[1.9, 0], [1.85, 3.6]], [x, 34.5, z], LIME, { sides: 12, wall: NICHES }); // prettier-ignore
  gallery(b, [x, 38.8, z], 2.3, 3, LIME);
  b.round([[1.7, 0], [2, 0.5], [1.75, 1], [2.1, 1.3], [1.9, 1.6]], [x, 42.2, z], PALE, { sides: 16 }); // prettier-ignore
  part.bulb(b, 1.95, 4, [x, 43.7, z], PALE, { sides: 18, finial: 1.7 });
};
const charminar = {
  ...{ x: 1555, z: 6463, angle: 0.19, room: [52, 52], isClear: true },
  boxes: [
    [0, 0, 20, 20, 24],
    [-9, -9, 5, 5, 48],
    [9, -9, 5, 5, 48],
    [9, 9, 5, 5, 48],
    [-9, 9, 5, 5, 48],
  ],
  people: crowd([-44, -44, 44, 44], 110, { isFree: (x, z) => Math.max(Math.abs(x), Math.abs(z)) > 14 }),
  make(b) {
    const { x, z, angle } = charminar;
    b.box([28, 0.4, 28], [0, 0, 0], GRANITE);
    b.box([25, 0.4, 25], [0, 0.4, 0], LIME);
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      // the arch, a cornice on brackets, the clock
      part.portal(b, { wide: 16, high: 15.6, thick: 3, open: 10.8, spring: 6.6, rise: 5.6, at: [0, 0.8, 8.4], colour: LIME, trim: PALE, isOpen: true, frame: 0.4 }); // prettier-ignore
      part.eaves(b, block(16, 1, 0, 9.4), 16.9, PALE, { out: 1.1, drop: 0.25, every: 1 });
      b.round([[1.1, 0], [1.1, 0.14]], [0, 12.9, 9.96], PALE, { sides: 4 }); // prettier-ignore
      // a storey of open arches, a screen of small ones, a railing with leaves
      part.arcade(b, { long: 15.4, high: 3.3, deep: 2.4, bays: 11, at: [0, 17.2, 8.6], colour: LIME, trim: PALE, share: 0.66, spring: 0.44, rise: 0.36, roof: 0.4 }); // prettier-ignore
      part.arcade(b, { long: 15.4, high: 2.3, deep: 1.8, bays: 15, at: [0, 20.9, 8.7], colour: LIME, trim: PALE, share: 0.62, spring: 0.44, rise: 0.36, roof: 0.35 }); // prettier-ignore
      b.box([15.4, 1.3, 0.3], [0, 23.55, 9.3], PALE, { wall: JALI });
      part.merlons(b, [[-7.6, 9.5], [7.6, 9.5]], 24.9, PALE, { high: 0.8, every: 0.7, isLine: true }); // prettier-ignore
    }
    b.moveTo(x, z, angle);
    b.box([15, 0.5, 15], [0, 16.6, 0], LIME);
    b.box([16, 0.4, 16], [0, 23.2, 0], [0.3, 0.26, 0.2]);
    // the mosque on the roof
    part.arcade(b, { long: 13, high: 3.8, deep: 4.4, bays: 5, at: [0, 23.6, -4], colour: PALE, trim: LIME, share: 0.7 });
    part.merlons(b, block(13, 4.4, 0, -4), 27.9, PALE, { high: 0.7, every: 0.7 });
    for (const side of [-1, 1]) chhatri(b, 0.7, 3, [side * 6, 27.9, -4], PALE, { columns: 6 });
    for (const [sx, sz] of corners) charTower(b, [sx * 9.5, sz * 9.5]);
  },
};

const MECCA = { x: 1400, z: 6598, angle: 0.08 - Math.PI / 2 };
const meccaMasjid = {
  ...MECCA,
  ...{ room: [78, 62] },
  boxes: [[0, 0, 68, 42, 23]],
  people: crowd([-30, 28, 34, 74], 60),
  make(b) {
    const hall = block(66, 38, 0, -3),
      light = [0.27, 0.235, 0.195];
    b.walls(grown(hall, 3.4), 0, 1.4, GRANITE);
    b.walls(hall, 1.4, 19.6, GRANITE, { wall: NICHES, bay: 6.6, storey: 9.8 });
    // five high arches to the yard, each with a frame; the halls behind them are dark
    for (let i = -2; i <= 2; i++) part.portal(b, { wide: 11.6, high: 19.6, thick: 5, deep: 4.4, open: 9, spring: 7.6, rise: 6.4, at: [i * 11.6, 1.4, 16.6], colour: GRANITE, trim: light, frame: 0.34, door: [5.4, 7, 3.6], inside: [0.06, 0.047, 0.036] }); // prettier-ignore
    const top = block(66, 42, 0, -1);
    part.eaves(b, top, 21, light, { out: 1.9, drop: 0.5, every: 1.7 });
    b.walls(top, 21.2, 1.4, GRANITE, { wall: NICHES, bay: 1.6, storey: 1.4 });
    // a row of little arches with domes on the edge of the roof
    for (let i = 0; i < 22; i++) {
      const px = -30.5 + i * 2.905;
      for (const pz of [19.6, -21]) b.round([[0.5, 0], [0.5, 1.6], [0.7, 1.8], [0.55, 2.2], [0.6, 2.7], [0.25, 3.3], [0.05, 4], [0, 4.2]], [px, 22.6, pz], light, { sides: 6 }); // prettier-ignore
    }
    // two great towers with eight sides, galleries and domes
    for (const side of [-1, 1]) {
      const at = [side * 34.6, 0, 16.6];
      b.round([[4.8, 0], [4.8, 2], [4.2, 2.6], [4.1, 21]], at, GRANITE, { sides: 8, wall: NICHES }); // prettier-ignore
      gallery(b, [at[0], 23.4, at[2]], 4.7, 5.4, light, { posts: 8 });
      b.round([[3.4, 0], [3.9, 0.7], [3.4, 1.4]], [at[0], 29.4, at[2]], light, { sides: 16 }); // prettier-ignore
      part.bulb(b, 3.5, 6.4, [at[0], 30.8, at[2]], GRANITE, { sides: 22, finial: 2.6 });
      b.round([[2, 0], [1.9, 24], [2.6, 24.6], [2.6, 25.4], [1.7, 25.8]], [side * 33, 0, -21], GRANITE, { sides: 8 }); // prettier-ignore
      part.bulb(b, 1.7, 3, [side * 33, 25.8, -21], light, { sides: 14, finial: 1.4 });
    }
    // the pond in the yard, with the long stone bench
    part.pond(b, block(26, 17, 2, 52), 0.3, light, { deep: 0.5, wide: 1.4, colour: [0.035, 0.085, 0.08], wall: WATER });
    b.box([7, 0.6, 1.6], [24, 0, 40], [0.05, 0.05, 0.055]);
  },
};
/** The graves of the Nizams along the south of the yard: a white arcade with a slim minaret at each end */
const graves = {
  ...{ x: 1452, z: 6608.8, angle: 0.085 + Math.PI, room: [66, 18] },
  boxes: [[0, 0, 59, 10, 9]],
  make(b) {
    b.box([61, 0.8, 12], [0, 0, 0], GRANITE);
    part.arcade(b, { long: 58, high: 6.6, deep: 9.4, bays: 13, at: [0, 0.8, 0], colour: PALE, trim: LIME, kind: 'cusped' });
    part.balustrade(b, [-29, 4.9], [29, 4.9], 7.9, PALE);
    part.portal(b, { wide: 9, high: 10, thick: 2, deep: 1.6, open: 5, spring: 4.4, rise: 2.8, at: [0, 0.8, 4.6], colour: PALE, trim: LIME, kind: 'cusped', frame: 0.2 }); // prettier-ignore
    for (const px of [-29, -4.6, 4.6, 29]) {
      b.round([[0.7, 0], [0.6, 11], [0.95, 11.3], [0.95, 11.8], [0.5, 12]], [px, 0.8, 4.4], PALE, { sides: 10 }); // prettier-ignore
      chhatri(b, 0.8, 3.2, [px, 12.8, 4.4], PALE, { columns: 6 });
    }
    b.walls(block(57, 9), 0.9, 3, [0.05, 0.045, 0.04], {}, false);
  },
};

/** Khilwat Mubarak of the Chowmahalla: the hall of the Nizams, the pool and the two long wings before it */
const chowmahalla = {
  ...{ x: 1238.4, z: 6879, angle: 0.1 + Math.PI, room: [70, 60] },
  boxes: [[0, 0, 52, 46, 14]],
  trees: [-1, 1].flatMap((side) => [...rowOfTrees([side * 10.4, 34], [side * 10.4, 150], 9, { kind: 'palm', high: 9 }), ...rowOfTrees([side * 13.6, 34], [side * 13.6, 150], 6, { kind: 'bush', high: 1.4 })]), // prettier-ignore
  people: crowd([-9, 28, 9, 40], 14),
  make(b) {
    const cream = [0.5, 0.375, 0.2],
      stucco = [0.62, 0.55, 0.42],
      { x, z, angle } = chowmahalla;
    b.box([58, 1.4, 52], [0, 0, 0], PALE);
    part.flight(b, 34, 1.4, [0, 0, 26], PALE, { going: 0.5 });
    b.walls(block(50, 44, 0, -2), 1.4, 11, cream, { wall: ARCHES, bay: 5, storey: 5.5 });
    // slender double columns under cusped arches, then a cornice full of stucco
    part.arcade(b, { long: 42, high: 9.4, deep: 5, bays: 7, at: [0, 1.4, 20.6], colour: cream, trim: stucco, kind: 'cusped', columns: 0.34, spring: 0.5, rise: 0.36, isOpen: false }); // prettier-ignore
    for (const side of [-1, 1]) b.box([5, 12.4, 6], [side * 23.4, 1.4, 20.6], cream, { wall: NICHES, bay: 2.5, storey: 6 });
    const edge = block(52, 48);
    part.eaves(b, edge, 12.6, stucco, { out: 1.8, drop: 0.45, every: 1.5 });
    b.walls(edge, 12.6, 1.7, stucco, { wall: ARCADE, bay: 1.3, storey: 1.7 }, PALE);
    for (const px of [-25, -15, -5, 5, 15, 25])
      for (const pz of [-23, 23]) {
        b.box([2.2, 1.6, 2.2], [px, 14.3, pz], stucco, { wall: NICHES, bay: 1.1, storey: 1.6 });
        chhatri(b, 1.15, 4, [px, 15.9, pz], stucco, { columns: 8 });
      }
    for (const px of [-12, 0, 12]) part.bulb(b, 2.6, 3.4, [px, 14.4, 0], stucco, { sides: 20, isLow: true });
    b.moveTo(x, z, angle);
    part.pond(b, block(13, 88, 0, 94), 0.4, PALE, { deep: 0.4, wide: 1.2, colour: [0.035, 0.09, 0.08], wall: WATER });
    b.round([[1.9, 0], [1.9, 0.5], [0.4, 0.8], [0.3, 2], [1.2, 2.5], [0.2, 2.6], [0.12, 3.4]], [0, 0.4, 94], stucco, { sides: 12 }); // prettier-ignore
  },
};

/** The long wings of the court of the Chowmahalla, with an arcade to the pool */
const WINGS = [
  [1218, 6766, 24, 112, 0.1, 1],
  [1286, 6771, 14, 118, 0.1, -1],
].map(([x, z, wide, long, angle, side]) => ({
  ...{ x, z, angle, room: [wide + 14, long + 8] },
  boxes: [[0, 0, wide, long, 8]],
  make(b) {
    const cream = [0.5, 0.375, 0.2],
      stucco = [0.62, 0.55, 0.42];
    b.box([wide + 2, 0.8, long + 2], [0, 0, 0], PALE);
    b.box([wide - 4, 7.4, long], [-side * 2, 0.8, 0], cream, { wall: ARCHES, bay: 4.6, storey: 7.4 });
    b.moveTo(x, z, angle - (side * Math.PI) / 2);
    part.arcade(b, { long, high: 6.6, deep: 4, bays: 24, at: [0, 0.8, wide / 2 - 2], colour: cream, trim: stucco, kind: 'cusped', spring: 0.46, rise: 0.34, share: 0.76 }); // prettier-ignore
    part.balustrade(b, [-long / 2, wide / 2 + 0.2], [long / 2, wide / 2 + 0.2], 7.9, stucco, { every: 1.4 });
    for (const px of [-0.5, -0.25, 0.25, 0.5]) chhatri(b, 1.1, 3.6, [px * (long - 4), 8.2, 0], stucco);
    b.moveTo(x, z, angle);
    b.box([wide + 1, 0.5, long + 1], [0, 8, 0], stucco);
  },
}));

/** The High Court of 1920: pink granite and red domes on the bank of the Musi */
const highCourt = {
  ...{ x: 1288, z: 5632, angle: -0.232 + Math.PI, room: [132, 66] },
  boxes: [
    [0, 0, 118, 28, 20],
    [0, 4, 26, 26, 40],
  ],
  trees: [-1, 1].flatMap((side) => rowOfTrees([side * 16, 30], [side * 60, 30], 9, { kind: 'umbrella', high: 9 })),
  make(b) {
    const stone = [0.3, 0.205, 0.17],
      trim = [0.42, 0.335, 0.28],
      red = [0.19, 0.075, 0.062],
      wing = block(116, 26);
    for (const front of [0, Math.PI]) {
      b.moveTo(highCourt.x, highCourt.z, highCourt.angle + front);
      for (const side of [-1, 1])
        for (const y of [0.8, 9.2]) part.arcade(b, { long: 42, high: 8, deep: 4, bays: 8, at: [side * 35, y, 13], colour: stone, trim, kind: y > 5 ? 'cusped' : 'pointed', spring: 0.46, rise: 0.34 }); // prettier-ignore
    }
    b.moveTo(highCourt.x, highCourt.z, highCourt.angle);
    b.walls(grown(wing, 2), 0, 0.8, GRANITE);
    b.walls(wing, 0.8, 16.6, stone, { wall: ARCHES, bay: 5, storey: 8.3 });
    part.eaves(b, grown(wing, 2), 17.6, trim, { out: 1.6, drop: 0.4, every: 2 });
    part.merlons(b, grown(wing, 1.8), 17.8, trim, { high: 1.6, every: 1.6 });
    // the gate house: a niche as high as the wall, four minarets, the great red dome
    b.box([27, 23, 26], [0, 0.8, 3], stone);
    part.portal(b, { wide: 21, high: 23, thick: 3, deep: 2.8, open: 12, spring: 10, rise: 7, at: [0, 0.8, 17.4], colour: stone, trim, frame: 0.6 }); // prettier-ignore
    part.merlons(b, block(27, 27, 0, 4), 23.8, trim, { high: 1.8, every: 1.7 });
    for (const [px, pz] of block(29, 30, 0, 4)) {
      b.round([[2.1, 0], [2, 24], [2.6, 24.6], [2.6, 25.4], [1.8, 25.6]], [px, 0.8, pz], stone, { sides: 8, wall: NICHES }); // prettier-ignore
      gallery(b, [px, 27, pz], 1.9, 3.6, trim, { posts: 8 });
      part.bulb(b, 1.7, 3, [px, 31, pz], red, { sides: 16, finial: 1.6 });
    }
    b.round([[8.4, 0], [8.4, 1.4], [7.6, 1.8], [7.6, 6.4], [8.5, 7], [8.5, 7.7], [7.4, 8]], [0, 23.8, 4], stone, { sides: 24, wall: ARCADE, windows: 20 }); // prettier-ignore
    b.round([[7.7, 0], [8.2, 0.7], [7.9, 1.4]], [0, 31.8, 4], trim, { sides: 24 }); // prettier-ignore
    part.bulb(b, 7.4, 11.4, [0, 32.8, 4], red, { sides: 32, finial: 4.4, crown: trim });
    for (const side of [-1, 1]) {
      const px = side * 56;
      b.box([11, 21, 28], [px, 0.8, 0], stone, { wall: ARCHES, bay: 3.6, storey: 7 });
      part.merlons(b, block(11, 28, px, 0), 21.8, trim, { high: 1.5, every: 1.5 });
      b.round([[4.2, 0], [4.2, 3], [4.8, 3.3], [4.8, 3.8], [4, 4]], [px, 21.8, 0], stone, { sides: 16, wall: ARCADE, windows: 14 }); // prettier-ignore
      part.bulb(b, 4, 6.2, [px, 25.6, 0], red, { sides: 24, finial: 2.6 });
      for (const front of [-1, 1]) chhatri(b, 1.6, 5, [px, 22, front * 11.4], trim, { dome: red });
    }
  },
};

/** The Salar Jung Museum: a white half ring on the south bank of the river */
const museum = {
  ...{ x: 2165, z: 5392, angle: 0, room: [132, 124] },
  boxes: [[0, 0, 96, 60, 17]],
  trees: scatterTrees([-64, -60, 60, 58], 30, { kinds: ['palm', 'round'], high: [7, 12], isFree: (x, z) => Math.hypot(x, z + 6) > 58 }), // prettier-ignore
  make(b) {
    const map = fromMap(OUTLINES.museum, museum);
    b.walls(map, 0, 16.4, WHITE, { wall: ARCHES, bay: 4.2, storey: 5.5 });
    for (const y of [5.4, 10.9]) rim(b, map, y, [[0, 0], [0.5, 0.1], [0.5, 0.5], [0, 0.6]], WHITE); // prettier-ignore
    rim(b, map, 16, [[0, 0], [1.4, 0.4], [1.4, 0.8], [0.2, 1], [0.2, 2.2], [-0.4, 2.2], [-0.4, 0.5]], WHITE); // prettier-ignore
    for (const [px, pz, r] of [
      [-26, 45, 6.4],
      [-52, -3, 4],
      [55, -2, 4],
    ]) {
      b.box([r * 2.2, 20, r * 2.2], [px, 0, pz], WHITE, { wall: ARCHES, bay: r * 0.73, storey: 6.7 });
      b.round([[r, 0], [r, 3.4], [r * 1.1, 3.8], [r * 1.1, 4.4], [r * 0.95, 4.6]], [px, 20, pz], WHITE, { sides: 20, wall: ARCADE, windows: 14 }); // prettier-ignore
      part.ribbed(b, part.domeLine(r * 0.95, r * 1.3), [px, 24.5, pz], [WHITE], { ribs: 16, depth: 0.05 });
      part.bulb(b, r * 0.2, r * 0.3, [px, 24.4 + r * 1.28, pz], WHITE, { sides: 10, finial: r * 0.4 });
    }
  },
};

/** Falaknuma, the mirror of the sky: a white villa on its terrace, 1893 */
const FALAK = { x: 800, z: 9850, angle: -1.51 };
const falaknuma = {
  ...FALAK,
  ...{ room: [230, 250] },
  boxes: [
    [0, 26, 60, 26, 19],
    [0, -34, 170, 80, 9],
    [-68, 30, 26, 30, 12],
    [68, 30, 26, 30, 12],
  ],
  trees: [
    ...[-1, 1].flatMap((side) => [...rowOfTrees([side * 10, 68], [side * 100, 68], 8, { kind: 'palm', high: 11 }), ...rowOfTrees([side * 104, -80], [side * 104, 60], 9, { kind: 'round', high: 9 })]), // prettier-ignore
    ...rowOfTrees([-94, -90], [94, -90], 10, { kind: 'umbrella', high: 10 }),
    ...scatterTrees([-24, -56, 24, -12], 14, { kinds: ['palm', 'bush', 'red'], high: [2, 8] }),
  ],
  people: crowd([-40, 44, 40, 54], 16, { y: 5 }),
  make(b) {
    const { x, z, angle } = FALAK,
      white = WHITE,
      blue = [0.42, 0.5, 0.56],
      villa = (px, pz, wide, deep, high) => {
        // a temple front: four columns, a gable
        b.box([wide, high, deep], [px, 5, pz], blue, { wall: ARCHES, bay: wide / 5, storey: high });
        part.colonnade(b, [px - wide / 2 + 0.8, pz + deep / 2 + 3], [px + wide / 2 - 0.8, pz + deep / 2 + 3], { y: 5, high: high - 1.4, radius: 0.55, every: wide / 5, colour: white, beam: 1.4 }); // prettier-ignore
        b.box([wide + 1.4, 0.9, deep + 5], [px, 5 + high, pz + 1.7], white);
        const [y, front] = [5.9 + high, pz + deep / 2 + 4];
        b.quad([[px - wide / 2 - 0.7, y, front], [px + wide / 2 + 0.7, y, front], [px, y + 3.6, front], [px, y + 3.6, front]], white); // prettier-ignore
        for (const side of [-1, 1]) b.quad([[px + side * (wide / 2 + 1), y, front + 0.3], [px + side * (wide / 2 + 1), y, pz - deep / 2], [px, y + 4, pz - deep / 2], [px, y + 4, front + 0.3]], [0.4, 0.38, 0.34]); // prettier-ignore
      };
    // the terrace with its arches, a railing, the double stair to the lawn
    b.walls(block(168, 34, 0, 44), 0, 5, white, {}, [0.42, 0.4, 0.36]);
    for (const side of [-1, 1]) part.arcade(b, { long: 70, high: 4.7, deep: 1, bays: 18, at: [side * 48, 0, 61.4], colour: white, trim: white, kind: 'round', share: 0.6, spring: 0.44, rise: 0.3, roof: 0.3 }); // prettier-ignore
    for (const side of [-1, 1]) {
      part.balustrade(b, [side * 13, 61.6], [side * 83, 61.6], 5, white, { every: 1.1 });
      for (let i = 0; i < 16; i++) b.box([1.5, 5 - i * 0.31, 5], [side * (13.6 + i * 1.5), 0, 64.6], i % 2 ? white : [0.55, 0.535, 0.5]); // prettier-ignore
    }
    b.box([24, 5, 9], [0, 0, 65], white, { wall: ARCHES, bay: 4.8, storey: 5 });
    part.balustrade(b, [-12, 69.4], [12, 69.4], 5, white, { every: 1 });
    // the house: two floors of columns, a gable with the arms of the family
    b.box([50, 14, 24], [0, 5, 24], blue, { wall: ARCHES, bay: 4.2, storey: 7 });
    for (const y of [5, 12]) {
      part.colonnade(b, [-16, 40.4], [16, 40.4], { y, high: 5.6, radius: 0.42, every: 3.2, colour: white, beam: 0.9 });
      b.box([35, 0.5, 6], [0, y + 6.5, 38.4], white);
      for (const side of [-1, 1]) part.arcade(b, { long: 9, high: 6.5, deep: 2, bays: 2, at: [side * 21, y, 37], colour: white, trim: white, kind: 'round', share: 0.5, spring: 0.46, rise: 0.24 }); // prettier-ignore
    }
    part.balustrade(b, [-16, 40.9], [16, 40.9], 12, white, { every: 0.8 });
    rim(b, block(52, 26, 0, 24.6), 18.8, [[0, 0], [1.2, 0.4], [1.2, 0.9], [0, 1.1], [0, 2.2]], white); // prettier-ignore
    level(b, block(52, 26, 0, 24.6), 19.6, [0.42, 0.4, 0.36]);
    b.quad([[-9, 19.4, 41.3], [9, 19.4, 41.3], [0, 24, 41.3], [0, 24, 41.3]], white); // prettier-ignore
    b.box([18, 0.6, 1.4], [0, 19, 40.8], white);
    b.round([[1.3, 0], [1.3, 0.2]], [0, 20.8, 41.4], [0.4, 0.3, 0.1], { sides: 8 }); // prettier-ignore
    // round links to the two pavilions
    for (const side of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const turn = (i / 7) * 1.5,
          [px, pz] = [side * (26 + Math.sin(turn) * 28), 36 - 14 + Math.cos(turn) * 12];
        b.moveTo(x, z, angle);
        b.box([5.4, 6.4, 6], [px, 5, pz], white, { wall: ARCHES, bay: 2.7, storey: 6.4 });
        b.box([5.6, 0.7, 6.6], [px, 11.4, pz], white);
      }
      villa(side * 66, 28, 18, 18, 8.4);
      // the long wings around the garden court behind
      b.box([16, 8, 100], [side * 76, 0, -40], white, { wall: ARCHES, bay: 4, storey: 4 });
      rim(b, block(16, 100, side * 76, -40), 7.8, [[0, 0], [0.9, 0.2], [0.9, 0.6], [0, 0.8], [0, 1.4]], white); // prettier-ignore
      part.colonnade(b, [side * 65, -88], [side * 65, 8], { y: 0, high: 5, radius: 0.32, every: 4, colour: white });
    }
    b.box([136, 8, 14], [0, 0, -84], white, { wall: ARCHES, bay: 4, storey: 4 });
    b.box([137, 0.8, 15], [0, 8, -84], white);
    part.pond(b, block(16, 10, 0, -34), 0.3, white, { wall: WATER });
  },
};

export const OLD_CITY = [
  { x: 1452, z: 6590, angle: 0.08, room: [74, 82], isClear: false, boxes: [], make() {} }, // the yard of the mosque
  { x: 1252, z: 6785, angle: 0.1, room: [30, 130], isClear: false, boxes: [], make() {} }, // the garden of the Chowmahalla
  charminar,
  meccaMasjid,
  graves,
  chowmahalla,
  ...WINGS,
  { x: 1300, z: 5583, angle: -0.232, room: [136, 54], isClear: false, boxes: [], make() {} }, // the forecourt of the court
  highCourt,
  museum,
  falaknuma,
];
