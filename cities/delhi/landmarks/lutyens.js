import { between, grown, isWithin, level, rim } from '../../../src/engine/city/airport-parts.js';
import { ARCADE, COLUMNS, CURTAIN, JALI, NICHES, PIERS, SCRIPT, WATER } from '../../../src/engine/city/landmark-builder.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { chhatri, fromMap, oval } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import OUTLINES from './outlines.json';

/* New Delhi as Lutyens and Baker drew it, 1911 to 1931, and the new Parliament. Outlines from OpenStreetMap, looks after Wikimedia Commons */

const CREAM = [0.4, 0.31, 0.225],
  PALE = [0.47, 0.385, 0.29],
  RED = [0.215, 0.118, 0.095],
  ROOF = [0.3, 0.25, 0.2],
  WHITE = [0.62, 0.6, 0.56],
  WET = [0.035, 0.08, 0.075],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; // prettier-ignore
const block = (width, depth, x = 0, z = 0) => corners.map(([sx, sz]) => [x + (sx * width) / 2, z + (sz * depth) / 2]);
/** Mouldings: [out, up]. A deep one throws a line of shadow, as under every roof in New Delhi */
const CHUJJA = [[0, 0], [0.3, 0.1], [2.3, 0.35], [2.3, 0.6], [0.2, 0.9], [0.2, 2], [-0.5, 2], [-0.5, 0.8]], // prettier-ignore
  BAND = [[0, 0], [0.4, 0.15], [0.4, 0.6], [0, 0.75]]; // prettier-ignore

const indiaGate = {
  ...{ x: 1251, z: 2058, angle: -1.53, room: [240, 240] },
  boxes: [[-9.6, 0, 8.4, 14, 42], [9.6, 0, 8.4, 14, 42], [0, 0, 11, 14, 42], [0, 120, 11, 11, 22]], // prettier-ignore
  people: [...crowd([-46, 14, 46, 60], 46), ...crowd([-46, -62, 46, -14], 30, { seed: 5 }), ...crowd([-14, 62, 14, 108], 16, { seed: 8 })], // prettier-ignore
  trees: [-1, 1].flatMap((side) => [...rowOfTrees([side * 78, -96], [side * 78, 100], 15, { high: 10 }), ...rowOfTrees([side * 96, -90], [side * 96, 90], 15, { high: 11, kind: 'umbrella' })]), // prettier-ignore
  make(b) {
    const { x, z, angle } = indiaGate;
    b.box([42, 0.5, 28], [0, 0, 0], RED);
    b.box([38, 0.5, 24], [0, 0.5, 0], RED);
    b.box([30.4, 2.2, 16.4], [0, 1, 0], CREAM);
    // the arch, open from front to back, with a deep vault
    const gate = { wide: 28, high: 27.6, thick: 14, open: 9.1, spring: 17.4, rise: 4.6, kind: 'round', frame: 0.7 };
    for (const turn of [0, Math.PI]) {
      b.moveTo(x, z, angle + turn);
      part.portal(b, { ...gate, thick: 7, at: [0, 3, 3.5], colour: CREAM, trim: PALE, isOpen: true });
      // piers stand forward a little; a wreath above each
      for (const side of [-1, 1]) {
        b.box([7.2, 24, 0.5], [side * 9.7, 3, 7.2], CREAM);
        b.box([7.6, 0.5, 0.9], [side * 9.7, 20.6, 7.3], PALE);
        b.box([7.6, 0.4, 0.9], [side * 9.7, 9.4, 7.3], PALE);
        const ring = (r) => Array.from({ length: 17 }, (_, i) => [side * 9.7 + Math.cos((i / 16) * 6.2832) * r, 24.2 + Math.sin((i / 16) * 6.2832) * r, 7.56]); // prettier-ignore
        const [inner, outer] = [ring(0.9), ring(1.4)];
        for (let i = 0; i < 16; i++) b.quad([inner[i + 1], inner[i], outer[i], outer[i + 1]], PALE);
      }
      // rows of names on its walls, and the three letters of the country above
      b.box([15, 3.4, 0.2], [0, 36.3, 5.3], PALE, { wall: SCRIPT });
      b.moveTo(x, z, angle + turn + Math.PI / 2);
      part.portal(b, { wide: 13, high: 16, thick: 1, deep: 0.9, open: 5, spring: 8.6, rise: 2.5, kind: 'round', at: [0, 3, 14.1], colour: CREAM, trim: PALE, frame: 0.4, door: [2, 5, 1] }); // prettier-ignore
    }
    b.moveTo(x, z, angle);
    rim(b, block(28, 14), 22.6, [[0, 0], [0.9, 0.3], [0.9, 0.9], [0, 1]], PALE); // prettier-ignore
    rim(b, block(28, 14), 29.4, [[0, -0.6], [0.7, 0], [2, 0.7], [2, 1.4], [0.4, 1.6], [0, 1.6]], PALE); // prettier-ignore
    b.box([28, 1, 14], [0, 30.6, 0], CREAM);
    b.box([25.4, 3.4, 11.8], [0, 31.6, 0], CREAM);
    rim(b, block(25.4, 11.8), 34.6, BAND, PALE);
    b.box([20.6, 4, 10.4], [0, 35.3, 0], CREAM);
    rim(b, block(20.6, 10.4), 39, BAND, PALE);
    b.box([17, 1.2, 8.6], [0, 39.7, 0], CREAM);
    b.box([12, 0.8, 7], [0, 40.9, 0], CREAM);
    b.round([[3.2, 0], [3.5, 0.5], [3.1, 1], [0, 1.05]], [0, 41.7, 0], CREAM, { sides: 24 }); // prettier-ignore
    // chains around it on short pillars
    for (let i = 0; i < 28; i++) {
      const [px, pz] = oval(76, 64, 28)[i];
      b.round([[0.28, 0], [0.2, 1.1], [0.3, 1.2], [0, 1.5]], [px, 0, pz], RED, { sides: 6 }); // prettier-ignore
    }
    // the canopy behind it, with the statue of Netaji
    b.box([15, 1, 15], [0, 0, 120], RED);
    b.box([11.4, 2.4, 11.4], [0, 1, 120], RED);
    for (const [sx, sz] of corners)
      for (const [ox, oz] of [[0, 0], [-1.5, 0], [0, -1.5]]) part.column(b, [(4.6 + ox) * sx, 3.4, 120 + (4.6 + oz) * sz], 9.4, 0.42, CREAM); // prettier-ignore
    b.box([11, 1.6, 11], [0, 12.8, 120], CREAM);
    rim(b, block(11, 11, 0, 120), 14.2, [[0, 0], [1.2, 0.3], [1.2, 0.6], [0, 0.8], [0, 1.6], [-1, 1.6]], PALE); // prettier-ignore
    b.box([8.6, 1.6, 8.6], [0, 14.4, 120], CREAM);
    b.round([[3.8, 0], [3.8, 1.2], [3.3, 2.6], [2.2, 3.8], [0.9, 4.4], [0, 4.5]], [0, 16, 120], CREAM, { sides: 24 }); // prettier-ignore
    b.box([2.6, 2.4, 2.6], [0, 3.4, 120], [0.06, 0.06, 0.062]);
    b.round([[0.75, 0], [0.62, 1.8], [0.85, 3.4], [0.6, 4.1], [0.26, 4.3], [0.36, 4.7], [0.3, 5.1], [0, 5.3]], [0, 5.8, 120], [0.055, 0.055, 0.058], { sides: 12 }); // prettier-ignore
    // two long ponds
    for (const side of [-1, 1]) part.pond(b, block(16, 74, side * 58, 10), 0.3, RED, { colour: WET, wall: WATER });
  },
};

/** A house of the government: red foot, cream walls behind columns or arches, a wide ledge, a parapet */
const palace = (b, outline, { foot = 5, high = 14, wall = ARCADE, bay = 5, roof = ROOF } = {}) => {
  b.walls(outline, 0, foot, RED, { wall: NICHES, bay: bay * 1.2, storey: foot }, false);
  rim(b, outline, foot - 0.5, BAND, RED);
  b.walls(outline, foot, high, CREAM, { wall, bay, storey: high / 2 }, false);
  rim(b, outline, foot + high / 2 - 0.4, BAND, PALE);
  rim(b, outline, foot + high, CHUJJA, PALE);
  level(b, grown(outline, -0.4), foot + high + 1, roof);
};
/** A dome in the way of Baker: a drum with columns, ribs, a small lantern */
const greatDome = (b, [x, y, z], radius, { colour = CREAM, dome = PALE, high = radius * 1.35 } = {}) => {
  b.round([[radius * 1.1, 0], [radius * 1.1, radius * 0.25]], [x, y, z], colour, { sides: 32 }); // prettier-ignore
  b.round([[radius * 0.86, 0], [radius * 0.86, radius * 0.9]], [x, y + radius * 0.25, z], colour, { sides: 32, wall: NICHES, windows: 16 }); // prettier-ignore
  for (let i = 0; i < 20; i++)
    part.column(b, [x + Math.cos(i * 0.31416) * radius, y + radius * 0.25, z + Math.sin(i * 0.31416) * radius], radius * 0.8, radius * 0.055, colour, 8); // prettier-ignore
  b.round([[radius * 0.95, 0], [radius * 1.18, 0.1], [radius * 1.18, radius * 0.08], [radius, radius * 0.12], [radius, radius * 0.22]], [x, y + radius * 1.05, z], PALE, { sides: 40 }); // prettier-ignore
  part.ribbed(b, part.domeLine(radius * 0.98, high, true), [x, y + radius * 1.27, z], [dome], { ribs: 24, depth: 0.025 });
  chhatri(b, radius * 0.2, radius * 0.75, [x, y + radius * 1.2 + high, z], colour, { columns: 6 });
};

const MID = -8.4, // the axis of the dome is not the middle of the house
  RB = { x: -1679, z: 1898, angle: -1.52 }; // its front looks east
const rashtrapatiBhavan = {
  ...RB,
  ...{ room: [240, 210] },
  boxes: [[0, -14, 118, 84, 20], [-83, -32, 36, 120, 20], [83, -32, 36, 120, 20], [-83, 56, 26, 60, 20], [83, 56, 26, 60, 20], [MID, 11, 26, 26, 47]], // prettier-ignore
  people: crowd([-40, 70, 40, 120], 16),
  make(b) {
    const { x, z, angle } = RB,
      outline = fromMap(OUTLINES.rashtrapatiBhavan, RB);
    palace(b, outline, { high: 15, wall: COLUMNS, bay: 5.2 });
    // the great steps, twelve columns, and the court on both sides of them
    const front = 41;
    b.box([62, 5, 12], [MID, 0, front + 5], RED);
    part.flight(b, 50, 5, [MID, 0, front + 11], [0.3, 0.22, 0.17], { going: 0.8, rise: 0.4, splay: 0.4 });
    part.colonnade(b, [MID - 28, front + 8], [MID + 28, front + 8], { y: 5, high: 12, radius: 0.72, every: 5.1, colour: CREAM, beam: 2.2, sides: 14 }); // prettier-ignore
    b.box([58, 2.2, 12], [MID, 17, front + 3], CREAM);
    rim(b, block(58, 12, MID, front + 3), 19.2, CHUJJA, PALE);
    // pavilions and round basins on the roofs
    for (const [px, pz] of [
      [-83, 62],
      [83, 62],
      [-83, 30],
      [83, 30],
      [MID - 49, 34],
      [MID + 49, 34],
      [-83, -80],
      [83, -80],
    ]) {
      b.box([7, 2.4, 7], [px, 20.4, pz], CREAM);
      chhatri(b, 2.8, 7.4, [px, 22.8, pz], CREAM, { dome: PALE });
    }
    for (const px of [MID - 33, MID + 33]) b.round([[0.8, 0], [0.8, 1.6], [3.6, 2.4], [4, 2.8], [0, 2.9]], [px, 21, 36], CREAM, { sides: 20 }); // prettier-ignore
    // the dome like the stupa of Sanchi: a railing of stone around it, two mouldings, copper
    const [dx, dz] = [MID, 11];
    b.box([31, 9, 31], [dx, 20, dz], CREAM, { wall: NICHES, bay: 5.2, storey: 9 });
    rim(b, block(31, 31, dx, dz), 29, CHUJJA, PALE);
    for (const [sx, sz] of corners) {
      b.box([4.4, 3.4, 4.4], [dx + sx * 12.4, 30, dz + sz * 12.4], CREAM);
      part.bulb(b, 2, 2, [dx + sx * 12.4, 33.4, dz + sz * 12.4], PALE, { isLow: true, sides: 14, finial: 0 });
    }
    b.round([[12.6, 0], [12.6, 5.4]], [dx, 30, dz], [0.12, 0.09, 0.07], { sides: 40 }); // prettier-ignore
    for (let i = 0; i < 32; i++) b.box([0.62, 5.4, 0.62], [dx + Math.cos(i * 0.19635) * 13, 30, dz + Math.sin(i * 0.19635) * 13], CREAM); // prettier-ignore
    b.round([[12.8, 0], [14.4, 0.2], [14.4, 0.8], [13.4, 1], [13.4, 2.4], [13.9, 2.6], [13.9, 3.2], [12.2, 3.5]], [dx, 35.2, dz], PALE, { sides: 40 }); // prettier-ignore
    b.round([[12.2, 0], [12.2, 1.6], [11.9, 4], [10.9, 7], [9, 9.9], [6.2, 12.2], [3, 13.4], [0, 13.7]], [dx, 38.4, dz], [0.115, 0.11, 0.1], { sides: 40 }); // prettier-ignore
    b.round([[0.16, 0], [0.09, 11]], [dx, 52, dz], [0.6, 0.6, 0.6], { sides: 5 }); // prettier-ignore
    [[0.62, 0.2, 0.02], [0.75, 0.75, 0.75], [0.02, 0.22, 0.05]].forEach((c, i) => b.box([4.4, 0.95, 0.06], [dx + 2.2, 61.6 - i * 0.95, dz], c)); // prettier-ignore
    // the Jaipur Column in the forecourt, and the iron gates at its end
    b.box([9, 1.4, 9], [MID, 0, 172], RED);
    b.box([6.4, 5.6, 6.4], [MID, 1.4, 172], CREAM, { wall: SCRIPT });
    b.round([[1.75, 0], [1.9, 0.8], [1.5, 1.2], [1.3, 29], [1.9, 30], [2.2, 30.6], [1.4, 31.4], [1.1, 33], [0.4, 35], [0.7, 36.4], [0.1, 40], [0, 41]], [MID, 7, 172], CREAM, { sides: 20 }); // prettier-ignore
    b.moveTo(x, z, angle);
    for (const side of [-1, 1]) {
      b.box([84, 1.2, 0.9], [MID + side * 56, 0, 215], RED);
      for (let i = 0; i < 8; i++) {
        b.box([1.5, 4.4, 1.5], [MID + side * (15 + i * 11.6), 0, 215], RED);
        b.round([[0.5, 0], [0.7, 0.6], [0, 1.3]], [MID + side * (15 + i * 11.6), 4.4, 215], CREAM, { sides: 8 }); // prettier-ignore
      }
      b.box([84, 2.2, 0.08], [MID + side * 56, 1.2, 215], [0.05, 0.05, 0.05], { wall: JALI });
    }
  },
};

/** The two houses of ministries on the way up to it, one the mirror of the other. recess: x of the court with the dome, front: 1 looks south */
const secretariat = (x, z, outline, recess, wall, front) => ({
  ...{ x, z, angle: front < 0 ? Math.PI : 0, room: [370, 160] },
  boxes: [
    [0, -18, 330, 60, 19],
    [(recess - x) * front, (wall - z) * front - 18, 20, 20, 52],
  ],
  make(b) {
    const place = { x, z, angle: front < 0 ? Math.PI : 0 };
    palace(b, fromMap(outline, place), { high: 14, wall: ARCADE, bay: 5 });
    const [cx, back] = fromMap([[recess, wall]], place)[0];
    // the middle: an arch three floors high under the dome, columns to both sides
    b.box([40, 20, 20], [cx, 0, back - 6], CREAM, { wall: NICHES, bay: 6, storey: 10 });
    part.portal(b, { wide: 15, high: 25, thick: 6, deep: 5, open: 8, spring: 11, rise: 4, kind: 'round', at: [cx, 0, back + 3], colour: CREAM, trim: PALE, frame: 0.5, door: [4.4, 6, 2] }); // prettier-ignore
    rim(b, block(15, 6, cx, back + 3), 24, CHUJJA, PALE);
    b.box([26, 9, 26], [cx, 19, back - 18], CREAM, { wall: NICHES, bay: 5.2, storey: 9 });
    rim(b, block(26, 26, cx, back - 18), 27.4, CHUJJA, PALE);
    greatDome(b, [cx, 28.4, back - 18], 9.4);
    for (const [sx, sz] of corners) chhatri(b, 2, 6.6, [cx + sx * 11, 28.4, back - 18 + sz * 11], CREAM, { dome: PALE });
    for (const side of [-1, 1]) {
      part.colonnade(b, [cx + side * 10, back + 1.6], [cx + side * 36, back + 1.6], { y: 5, high: 11.6, radius: 0.55, every: 4.3, colour: CREAM }); // prettier-ignore
      // porticoes at the ends of the court, with turrets on them
      const px = cx + side * 45,
        end = back + 48;
      b.box([13, 5, 8], [px, 0, end], RED);
      part.colonnade(b, [px - 5, end + 2.4], [px + 5, end + 2.4], { y: 5, high: 12, radius: 0.62, every: 3.3, colour: CREAM });
      b.box([14, 2, 9], [px, 17, end], CREAM);
      rim(b, block(14, 9, px, end), 19, CHUJJA, PALE);
      b.box([8, 4.4, 8], [px, 20, end - 4], CREAM, { wall: NICHES, bay: 2.7, storey: 4.4 });
      chhatri(b, 3, 8.4, [px, 24.4, end - 4], CREAM, { dome: PALE });
      chhatri(b, 2.2, 6.4, [cx + side * 116, 21, back - 22], CREAM, { dome: PALE });
      chhatri(b, 2.2, 6.4, [cx + side * 78, 21, back - 22], CREAM, { dome: PALE });
      // columns of the Dominions
      b.round([[1.3, 0], [1.3, 1.4], [0.55, 1.8], [0.48, 9], [0.9, 9.4], [0.9, 9.9], [0.3, 10.2], [0.5, 11], [0, 11.8]], [cx + side * 20, 0, back + 34], RED, { sides: 12 }); // prettier-ignore
    }
    part.pond(b, block(9, 40, cx, back + 26), 0.3, RED, { colour: WET, wall: WATER, wide: 3 });
  },
  trees: [-1, 1].flatMap((side) => [
    ...rowOfTrees([-150, side * 70], [150, side * 70], 16, { high: 9 }),
    ...rowOfTrees([side * 176, -60], [side * 176, 60], 14, { high: 10, kind: 'umbrella' }),
  ]),
});

const oldParliament = {
  ...{ x: -831, z: 1588, angle: 0, room: [196, 196] },
  boxes: [[0, 0, 122, 122, 18], [0, 0, 158, 70, 18], [0, 0, 70, 158, 18]], // prettier-ignore
  trees: Array.from({ length: 40 }, (_, i) => [
    Math.cos(i * 0.157) * 101,
    Math.sin(i * 0.157) * 101,
    i % 4 ? 'round' : 'palm',
    8 + (i % 3),
  ]),
  make(b) {
    // 144 columns all the way round, on a red foot; a third floor set back above them
    b.round([[88, 0], [87, 0.4], [87, 4.6], [87.8, 5], [84, 5.2], [79, 5.2]], [0, 0, 0], RED, { sides: 96 }); // prettier-ignore
    b.round([[79, 0], [79, 9.6]], [0, 5.2, 0], CREAM, { sides: 96, wall: ARCADE, windows: 96 }); // prettier-ignore
    for (let i = 0; i < 144; i++) {
      const turn = ((i + 0.5) / 144) * 2 * Math.PI;
      b.round([[0.72, 0], [0.72, 0.5], [0.52, 0.8], [0.45, 8], [0.72, 8.4], [0.72, 8.8]], [Math.cos(turn) * 84.4, 5.2, Math.sin(turn) * 84.4], CREAM, { sides: 8 }); // prettier-ignore
    }
    b.round([[79, 0], [85.4, 0], [85.4, 1.5], [87.2, 1.8], [87.2, 2.2], [85, 2.5], [85, 3.3], [80, 3.3], [80, 3.4]], [0, 14, 0], PALE, { sides: 96 }); // prettier-ignore
    b.round([[80, 0], [80, 4.4], [81.4, 4.7], [81.4, 5.1], [80, 5.3], [80, 6], [66, 6.1], [66, -8]], [0, 17.4, 0], CREAM, { sides: 96, wall: JALI }); // prettier-ignore
    b.round([[79.6, 0], [66.4, 0.1]], [0, 23.56, 0], ROOF, { sides: 64 }); // prettier-ignore
    // the round hall in the middle, the three chambers, gardens between them
    b.round([[18, 0], [18, 17], [19.6, 17.4], [19.6, 18], [16.6, 18.6], [16.6, 22], [17.4, 22.4], [16.4, 23]], [0, 0, 0], CREAM, { sides: 40, wall: ARCADE, windows: 24 }); // prettier-ignore
    b.round(part.domeLine(16.4, 7.4, true), [0, 23, 0], PALE, { sides: 40 });
    chhatri(b, 1.6, 5, [0, 30, 0], CREAM, { columns: 6 });
    for (let i = 0; i < 3; i++) {
      const turn = (i / 3) * 2 * Math.PI + 0.5,
        [px, pz] = [Math.cos(turn) * 45, Math.sin(turn) * 45];
      b.round([[19, 0], [19, 16], [20.4, 16.4], [20.4, 17], [18, 17.4], [17, 19.4], [11, 21.4], [0, 22]], [px, 0, pz], CREAM, { sides: 36, wall: ARCADE, windows: 24 }); // prettier-ignore
      const out = turn + Math.PI / 3;
      b.moveTo(oldParliament.x, oldParliament.z);
      part.pond(b, oval(11, 11, 20, Math.cos(out) * 44, Math.sin(out) * 44), 0.3, RED, { colour: WET, wall: WATER });
      // a porch with columns at each of three gates
      b.moveTo(oldParliament.x, oldParliament.z, out - Math.PI / 2);
      b.box([30, 5, 10], [0, 0, 89], RED);
      part.flight(b, 26, 5, [0, 0, 94], [0.3, 0.22, 0.17], { going: 0.6, rise: 0.4 });
      b.moveTo(oldParliament.x, oldParliament.z);
    }
  },
};

/* Connaught Place: an inner ring of six blocks behind white columns, and the outer blocks as they stand */
const CP = { x: 293, z: -143 },
  LIME = [0.6, 0.585, 0.55],
  LIME_ROOF = [0.36, 0.34, 0.31];
const ROADS = [-147, -92, -36, 24, 90, 152, 213].map((turn) => (turn * Math.PI) / 180);
const arcOf = (radius, from, to, step = 0.05) => {
  const count = Math.max(2, Math.ceil((to - from) / step));
  return Array.from({ length: count + 1 }, (_, i) => between(from, to, i / count)).map((turn) => [Math.cos(turn) * radius, Math.sin(turn) * radius]); // prettier-ignore
};
const signs = [[0.42, 0.05, 0.04], [0.04, 0.12, 0.3], [0.5, 0.33, 0.03], [0.03, 0.2, 0.1], [0.07, 0.07, 0.08], [0.45, 0.42, 0.38]]; // prettier-ignore
/** A curved house with shops behind a row of columns. inner: the radius of its front, columns look to the middle of the circus */
const terrace = (b, from, to, front, deep, high) => {
  const isInner = deep > 0,
    outline = [...arcOf(front + deep, from, to), ...arcOf(front, from, to).reverse()],
    long = Math.abs(front) * (to - from),
    walk = Math.sign(deep) * 4.2,
    arcade = [...arcOf(front + deep, from, to), ...arcOf(front + walk, from, to).reverse()];
  b.walls(arcade, 0, 5.4, [0.07, 0.085, 0.095], { wall: CURTAIN, bay: 4.4, storey: 5.4 }, false);
  b.walls(arcade, 5.4, high - 5.4, LIME, { wall: ARCADE, bay: 4.4, storey: high - 5.4 }, false);
  // boards of the shops, each in its colour
  const count = Math.round(long / 8.8);
  for (let i = 0; i < count; i++) {
    const [a, c] = [i + 0.08, i + 0.92].map((k) => between(from, to, k / count)),
      r = front + walk - Math.sign(deep) * 0.15,
      at = (turn, y) => [Math.cos(turn) * r, y, Math.sin(turn) * r];
    b.quad(isInner ? [at(c, 4.1), at(a, 4.1), at(a, 5.1), at(c, 5.1)] : [at(a, 4.1), at(c, 4.1), at(c, 5.1), at(a, 5.1)], signs[(i * 7) % signs.length]); // prettier-ignore
  }
  // two storeys of columns in one, in pairs
  const pairs = Math.round(long / 5.4);
  for (let i = 0; i <= pairs; i++)
    for (const side of [-0.45, 0.45]) {
      const turn = between(from, to, i / pairs) + side / front,
        r = front + Math.sign(deep) * 0.8;
      b.round([[0.52, 0], [0.52, 0.6], [0.38, 0.8], [0.33, high - 1.2], [0.5, high - 0.8], [0.5, high - 0.4]], [Math.cos(turn) * r, 0, Math.sin(turn) * r], LIME, { sides: 7 }); // prettier-ignore
    }
  rim(b, outline, high - 0.4, [[0, 0], [0.5, 0.1], [0.5, 0.7], [1, 0.9], [1, 1.2], [0.1, 1.4], [0.1, 2.5], [-0.5, 2.5], [-0.5, 1]], LIME); // prettier-ignore
  level(b, outline, high + 0.5, LIME_ROOF);
};
const connaughtPlace = {
  ...CP,
  ...{ angle: 0, room: [660, 660] },
  boxes: OUTLINES.connaughtPlace.flatMap(([floors, outline]) =>
    // shadows of small blocks in a row along each long wall, just inside it
    outline.flatMap(([ax, az], i) => {
      const [bx, bz] = outline[(i + 1) % outline.length],
        long = Math.hypot(bx - ax, bz - az);
      if (long < 14) return [];
      const count = Math.round(long / 7),
        [nx, nz] = [((bz - az) / long) * 4.6, (-(bx - ax) / long) * 4.6],
        sign = isWithin(outline, (ax + bx) / 2 + nx, (az + bz) / 2 + nz) ? 1 : -1;
      return Array.from({ length: count }, (_, k) => {
        const t = (k + 0.5) / count;
        return [ax + (bx - ax) * t - CP.x + nx * sign, az + (bz - az) * t - CP.z + nz * sign, 6.4, 6.4, floors * 4];
      });
    }),
  ),
  people: crowd([-150, -150, 150, 150], 70, { isFree: (x, z) => Math.hypot(x, z) < 108 }),
  trees: [
    ...Array.from({ length: 60 }, (_, i) => [Math.cos(i * 0.1047) * 118, Math.sin(i * 0.1047) * 118, ['round', 'pink', 'round', 'palm'][i % 4], 6 + (i % 4)]), // prettier-ignore
    ...Array.from({ length: 70 }, (_, i) => [
      Math.cos(i * 0.0898) * 236,
      Math.sin(i * 0.0898) * 236,
      i % 3 ? 'round' : 'umbrella',
      8 + (i % 4),
    ]),
    ...scatterTrees([-90, -90, 90, 90], 60, { kinds: ['round', 'palm', 'bush', 'pink'], high: [3, 8], isFree: (x, z) => Math.hypot(x, z) > 45 && Math.hypot(x, z) < 92 }), // prettier-ignore
  ],
  make(b) {
    for (let i = 1; i < ROADS.length; i++) {
      const cut = 9 / 165,
        [from, to] = [ROADS[i - 1] + cut, ROADS[i] - cut];
      terrace(b, from, to, 164, 17, 11.4);
      terrace(b, from, to, 222, -16, 11.4);
      // wings between the two, around a yard
      for (const [near, far] of [
        [from, from + 0.075],
        [to - 0.075, to],
      ]) {
        const wing = [...arcOf(206, near, far), ...arcOf(181, near, far).reverse()];
        b.walls(wing, 0, 11, LIME, { wall: ARCADE, bay: 4.4, storey: 5.5 }, LIME_ROOF);
        rim(b, wing, 11, [[0, 0], [0.5, 0.2], [0.5, 0.6], [0, 0.8], [0, 1.4]], LIME); // prettier-ignore
      }
    }
    b.moveTo(0, 0);
    for (const [floors, outline] of OUTLINES.connaughtPlace) {
      const [mx, mz] = [0, 1].map((k) => outline.reduce((sum, p) => sum + p[k], 0) / outline.length);
      if (Math.hypot(mx - CP.x, mz - CP.z) < 226) continue; // the inner ring is there already
      const high = floors * 4.1;
      b.walls(outline, 0, 4.6, [0.1, 0.11, 0.115], { wall: CURTAIN, bay: 4.4, storey: 4.6 }, false);
      b.walls(outline, 4.6, high - 4.6, floors > 4 ? PALE : LIME, { wall: floors > 4 ? PIERS : ARCADE, bay: 4.2, storey: 4 }, false); // prettier-ignore
      rim(b, outline, 4.4, [[0, 0], [1.6, 0.1], [1.6, 0.5], [0, 0.6]], LIME); // prettier-ignore
      rim(b, outline, high, [[0, 0], [0.7, 0.2], [0.7, 0.6], [0.1, 0.8], [0.1, 1.8], [-0.4, 1.8], [-0.4, 0.6]], LIME); // prettier-ignore
      level(b, outline, high + 0.6, LIME_ROOF);
    }
    // the outer blocks the map does not have, in the south-west and the east
    b.moveTo(CP.x, CP.z);
    for (const [from, to] of [[1.98, 2.5], [2.66, 2.98], [-0.3, 0.14]]) terrace(b, from, to, 262, 18, 13); // prettier-ignore
    // the flag in the park, one of the largest of the country, on steps with water around
    b.round([[9, 0], [9, 0.5], [6, 0.5], [6, 1], [3, 1], [3, 1.6], [0, 1.6]], [30, 0, 10], RED, { sides: 32 }); // prettier-ignore
    b.round([[0.5, 0], [0.24, 61]], [30, 1.6, 10], [0.7, 0.7, 0.71], { sides: 10 }); // prettier-ignore
    [
      [0.62, 0.2, 0.02],
      [0.78, 0.78, 0.78],
      [0.02, 0.22, 0.05],
    ].forEach((c, i) => {
      // it waves
      const wave = (k) => Math.sin(k * 0.9) * 0.9;
      for (let k = 0; k < 9; k++) b.quad([[30.3 + k * 3, 57 - i * 6, 10 + wave(k)], [33.3 + k * 3, 57 - i * 6, 10 + wave(k + 1)], [33.3 + k * 3, 63 - i * 6, 10 + wave(k + 1)], [30.3 + k * 3, 63 - i * 6, 10 + wave(k)]], c); // prettier-ignore
    });
    // an open theatre in the park, ponds, and the entrances of the metro
    for (let i = 0; i < 5; i++) b.walls([...arcOf(20 + i * 2.2, 2.4, 4), ...arcOf(17.8 + i * 2.2, 2.4, 4).reverse()], 0, 0.5 + i * 0.5, [0.32, 0.27, 0.22]); // prettier-ignore
    for (const [turn, r] of [[0.5, 62], [2, 66], [4.4, 60]]) part.pond(b, oval(24, 12, 24, Math.cos(turn) * r, Math.sin(turn) * r), 0.3, WHITE, { colour: WET, wall: WATER }); // prettier-ignore
    for (const turn of [0.2, 1.4, 2.7, 3.6, 5.2]) {
      b.moveTo(CP.x + Math.cos(turn) * 134, CP.z + Math.sin(turn) * 134, turn + Math.PI / 2);
      b.box([9, 3.2, 4], [0, 0, 0], [0.09, 0.11, 0.12], { wall: CURTAIN, bay: 1.5, storey: 3.2 });
      b.box([10, 0.4, 5], [0, 3.2, 0], [0.42, 0.43, 0.44]);
    }
    b.moveTo(CP.x, CP.z);
  },
};

const supremeCourt = {
  ...{ x: 2220, z: 1016, angle: 1.62, room: [200, 180] },
  boxes: [[0, 0, 44, 60, 18], [0, 6, 22, 22, 34], [-55, -4, 62, 22, 14], [55, -4, 62, 22, 14]], // prettier-ignore
  trees: [...rowOfTrees([-84, 62], [84, 62], 13, { high: 9 }), ...scatterTrees([-80, 24, 80, 58], 24, { high: [4, 8] })],
  make(b) {
    // like a balance: a hall with a dome in the middle, an arm to each side
    palace(b, block(48, 56), { foot: 2, high: 13 });
    part.flight(b, 44, 2, [0, 0, 38], [0.3, 0.22, 0.17], { going: 0.7, rise: 0.3 });
    b.box([48, 2, 10], [0, 0, 33], RED);
    part.colonnade(b, [-21, 35], [21, 35], { y: 2, high: 11, radius: 0.66, every: 4.2, colour: CREAM });
    b.box([48, 2, 10], [0, 13, 32], CREAM);
    rim(b, block(48, 10, 0, 32), 15, CHUJJA, PALE);
    greatDome(b, [0, 16, 6], 11, { dome: [0.33, 0.25, 0.19], high: 10 });
    for (const side of [-1, 1]) {
      palace(b, block(60, 22, side * 54, -4), { foot: 1.6, high: 11, roof: ROOF });
      palace(b, block(20, 58, side * 92, -14), { foot: 1.6, high: 11, roof: ROOF });
      chhatri(b, 2.6, 7, [side * 19, 16, 24], CREAM, { dome: PALE });
    }
    part.pond(b, block(40, 10, 0, 56), 0.3, RED, { colour: WET, wall: WATER });
  },
};

const open = (x, z, angle, wide, deep) => ({ x, z, angle, room: [wide, deep], boxes: [], make() {} });
/** Along Kartavya Path: rows of jamun trees, lamps, and families on the grass */
const kartavyaPath = {
  ...open(130, 2003, 0.049, 1960, 250),
  trees: [-86, -66, 66, 86].flatMap((z) =>
    rowOfTrees([-960, z], [960, z], 17, { high: 11, kind: Math.abs(z) > 70 ? 'umbrella' : 'round' }),
  ),
  people: [...crowd([-900, 28, 960, 60], 60), ...crowd([-900, -60, 960, -28], 60, { seed: 9 })],
  make(b) {
    for (let i = 0; i < 48; i++)
      for (const side of [-1, 1]) {
        b.round([[0.4, 0], [0.4, 0.8], [0.14, 1], [0.1, 6.4]], [-940 + i * 40, 0, side * 17], [0.1, 0.09, 0.08], { sides: 6 }); // prettier-ignore
        b.round([[0.2, 0], [0.42, 0.4], [0.3, 0.9], [0, 1.1]], [-940 + i * 40, 6.4, side * 17], [0.75, 0.7, 0.6], { sides: 8 }); // prettier-ignore
      }
  },
};

export const LUTYENS = [
  open(1290, 2060, 0.049, 520, 420),
  open(-1450, 1905, 0.049, 330, 230),
  open(-760, 1600, 0.2, 420, 260),
  kartavyaPath,
  indiaGate,
  rashtrapatiBhavan,
  secretariat(-1068, 1814, OUTLINES.northBlock, -1056, 1838, 1),
  secretariat(-1082, 2052, OUTLINES.southBlock, -1066, 2025, -1),
  oldParliament,
  connaughtPlace,
  supremeCourt,
];
