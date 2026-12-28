import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { ARCADE, JALI, NICHES, STONE as BLOCKS } from '../../../src/engine/city/landmark-builder.js';
import { chhatri } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { bangla, finial, jharokha, paintedPanels, plot } from '../../../src/engine/city/palace-parts.js';
import OUTLINES from './outlines.json';
import { CREAM, DARK, DEEP, PINK, STONE, TILT, WHITE, cityGate, open, wing } from './pink.js';

/* The city of Sawai Jai Singh II. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

/* Hawa Mahal: five floors of bays with lattice windows, one behind the other like a honeycomb, narrower at the top like a crown */
const HAWA = { x: 781, z: -934, angle: TILT - Math.PI / 2 },
  BAY = 3.3, // metres from one bay to the next: wide ones and narrow ones by turns
  ROWS = [5.4, 9.9, 14.4, 18.7, 22.6]; // where each row of bays begins
const hawaMahal = {
  ...{ ...HAWA, room: [52, 62], isClear: true },
  boxes: [
    [0, 4, 37, 9, 17],
    [0, 4, 20, 9, 25],
    [0, -19, 38, 32, 9],
  ],
  people: crowd([-22, 13, 22, 20], 34),
  make(b) {
    const { x, z, angle } = HAWA,
      front = 8,
      wide = BAY * 11,
      // how many rows each bay has, from the middle outwards
      tops = [5, 5, 4, 4, 3, 3];
    // the wall behind the bays rises in steps
    for (let i = -5; i <= 5; i++) {
      const rows = tops[Math.abs(i)],
        high = ROWS[rows - 1] + 4.4;
      b.box([BAY + 0.02, high, 5], [i * BAY, 0, front - 2.5], PINK);
      b.box([BAY + 0.3, 0.3, 5.4], [i * BAY, high, front - 2.5], WHITE);
      if (rows == 5) continue;
      bangla(b, [BAY * 1.05, 2.6], 1.1, [i * BAY, high + 0.3, front - 1.6], PINK, { finials: 1 });
    }
    // the ground floor: niches in white lines under a wide ledge
    b.box([wide + 1.4, 0.9, 7], [0, 0, front - 2.6], DEEP);
    paintedPanels(b, [-wide / 2, 0.9, front], wide, 3.5, WHITE, { columns: 22, rows: 1, fill: DEEP });
    for (const [y, out] of [[4.5, 0.9], [5.1, 0.4]]) b.box([wide + out, 0.24, 1.2 + out], [0, y, front], WHITE); // prettier-ignore
    for (let i = -5; i <= 5; i++) {
      const rows = tops[Math.abs(i)],
        isWide = i % 2 == 0;
      for (let row = 0; row < rows; row++) {
        const y = ROWS[row],
          next = ROWS[row + 1] ?? y + 4,
          isTop = row == rows - 1,
          high = (next - y) * 0.7;
        jharokha(b, {
          at: [i * BAY, y + 0.35, front],
          wide: isWide ? BAY * 1.12 : BAY * 0.74,
          out: isWide ? 1.7 - row * 0.12 : 1.05,
          high,
          colour: PINK,
          trim: WHITE,
          glass: isWide && row % 2 ? [0.02, 0.09, 0.07] : [0.06, 0.045, 0.04],
          foot: 0.9,
          roof: isWide ? 'bangla' : 'dome',
          crown: isTop ? 1.35 : 0.95,
        });
      }
    }
    // white ledges from floor to floor
    ROWS.forEach((y, row) => {
      const count = tops.filter((rows) => rows > row).length * 2 - 1;
      b.box([count * BAY + 0.5, 0.2, 0.9], [0, y - 0.1, front + 0.1], WHITE);
    });
    for (let i = -2; i <= 2; i++) finial(b, [i * BAY * 0.45, ROWS[4] + 5.6 - Math.abs(i) * 0.35, front - 1], 1.7);
    // the rooms and yards behind it
    for (const [px, pz, w, d, h] of [
      [-14.5, -14, 9, 26, 10],
      [14.5, -14, 9, 26, 10],
      [0, -29, 38, 8, 9],
      [0, -9, 20, 5, 13],
    ]) {
      const line = plot(w, d, px, pz);
      wing(b, line, h, { bay: 3 });
    }
    for (const side of [-1, 1]) {
      // a plain wing with a pavilion, back from the street, and shops along it
      b.box([9, 15, 7], [side * 23.5, 0, 0], PINK, { wall: NICHES, bay: 3, storey: 5 });
      b.box([9.6, 0.4, 7.6], [side * 23.5, 15, 0], WHITE);
      chhatri(b, 1.9, 6.2, [side * 24.5, 15.4, 0], PINK);
      part.arcade(b, { long: 9.4, high: 4.4, deep: 5, bays: 3, at: [side * 23.4, 0, 5.5], colour: PINK, trim: WHITE, share: 0.78, kind: 'cusped' }); // prettier-ignore
      part.merlons(b, [[side * 23.4 - 4.7, 8], [side * 23.4 + 4.7, 8]], 4.9, PINK, { high: 1, every: 1, isLine: true }); // prettier-ignore
      // the striped cloth over the shops
      for (let k = 0; k < 9; k++) {
        const px = side * 23.4 - 4.5 + k;
        b.quad([[px, 2.7, 10.4], [px + 1, 2.7, 10.4], [px + 1, 3.5, 8.1], [px, 3.5, 8.1]], k % 2 ? [0.6, 0.57, 0.5] : [0.42, 0.06, 0.045]); // prettier-ignore
      }
    }
    b.moveTo(x, z, angle);
  },
};

/* The City Palace, where the family of the Maharaja still lives */
const PALACE = { x: 470, z: -1190, angle: 0 };
/** Chandra Mahal: seven floors, each smaller than the one below, in cream with red doors */
const chandraMahal = (b) => {
  const at = { x: 447, z: -1267, angle: TILT + 0.015 },
    red = [0.34, 0.05, 0.045];
  const floors = [
    [48, 23, 0, 5.2, 13],
    [48, 23, 5.2, 4.4, 13],
    [47, 21, 9.6, 4.4, 13],
    [47, 19, 14, 4.2, 13],
    [27, 16, 18.2, 4.2, 7],
    [18, 13, 22.4, 4, 5],
  ];
  floors.forEach(([wide, deep, y, high, bays], i) => {
    for (const turn of [0, Math.PI]) {
      b.moveTo(at.x, at.z, at.angle + turn);
      b.quad([[-wide / 2, y, deep / 2 - 1.9], [wide / 2, y, deep / 2 - 1.9], [wide / 2, y + high, deep / 2 - 1.9], [-wide / 2, y + high, deep / 2 - 1.9]], i % 2 ? red : [0.3, 0.25, 0.17]); // prettier-ignore
      part.arcade(b, { long: wide, high: high - 0.5, deep: 1.9, bays, at: [0, y, deep / 2 - 0.95], colour: CREAM, trim: WHITE, kind: 'cusped', share: i ? 0.7 : 0.5, roof: 0.4 }); // prettier-ignore
      // the bays in the middle, with a curved roof
      if (i > 0 && i < 5) {
        const middle = i < 4 ? 12 : 9;
        b.box([middle, 0.5, 2.2], [0, y, deep / 2 + 0.7], WHITE);
        part.arcade(b, { long: middle, high: high - 0.7, deep: 1.8, bays: 5, at: [0, y + 0.3, deep / 2 + 0.8], colour: CREAM, trim: WHITE, kind: 'cusped', share: 0.72, roof: 0.3 }); // prettier-ignore
      }
      part.balustrade(b, [-wide / 2, deep / 2 + 0.3], [wide / 2, deep / 2 + 0.3], y + high, [0.4, 0.09, 0.07], { high: 0.9, every: 1.5 }); // prettier-ignore
    }
    b.moveTo(at.x, at.z, at.angle);
    for (const side of [-1, 1]) b.box([0.6, high, deep - 1], [side * (wide / 2 - 0.3), y, 0], CREAM, { wall: ARCADE, bay: 3, storey: high }); // prettier-ignore
    level(b, plot(wide, deep), y + high, [0.5, 0.42, 0.3]);
    rim(b, plot(wide, deep), y + high - 0.3, [[0, 0], [1.1, -0.35], [1.1, -0.2], [0, 0.35]], CREAM); // prettier-ignore
  });
  // the pavilion on top with the flags of the house
  part.arcade(b, { long: 11, high: 3.4, deep: 6, bays: 5, at: [0, 26.4, 0], colour: WHITE, trim: CREAM, kind: 'cusped', isOpen: true, columns: 0.2 }); // prettier-ignore
  bangla(b, [12.4, 7.4], 2.6, [0, 30.2, 0], WHITE, { finials: 3 });
  for (const side of [-1, 1]) chhatri(b, 1.5, 4.6, [side * 7.4, 26.4, 3], WHITE, { columns: 6 });
  b.round([[0.09, 0], [0.05, 7]], [0, 32.6, 0], [0.6, 0.6, 0.6], { sides: 5 }); // prettier-ignore
  [[0.5, 0.05, 0.04], [0.62, 0.4, 0.05], [0.62, 0.6, 0.55], [0.05, 0.2, 0.07], [0.04, 0.07, 0.3]].forEach((colour, i) => b.box([2.6, 0.32, 0.05], [1.3, 39 - i * 0.32, 0], colour)); // prettier-ignore
};
/** Mubarak Mahal, the house of welcome in the first yard: white, with a carved veranda upstairs */
const mubarakMahal = (b) => {
  const plan = OUTLINES.palace.mubarak,
    ivory = [0.6, 0.53, 0.42];
  b.moveTo(0, 0);
  b.walls(grown(plan, 1.6), 0, 0.9, STONE);
  b.walls(grown(plan, -1.6), 0.9, 10, ivory, { wall: NICHES, bay: 2.4, storey: 5 });
  for (let side = 0; side < 4; side++) {
    b.moveTo(461, -1133.5, TILT + (side * Math.PI) / 2);
    part.arcade(b, { long: 20, high: 4.4, deep: 2.6, bays: 9, at: [0, 0.9, 10], colour: ivory, trim: WHITE, kind: 'cusped', roof: 0.4, columns: 0.2, hasEnds: false }); // prettier-ignore
    part.arcade(b, { long: 20, high: 4.2, deep: 2.6, bays: 9, at: [0, 6.1, 10], colour: WHITE, trim: ivory, kind: 'cusped', roof: 0.4, columns: 0.16, hasEnds: false }); // prettier-ignore
    part.balustrade(b, [-10, 11.3], [10, 11.3], 6.1, WHITE, { high: 1, every: 0.6 });
    part.arcade(b, { long: 8, high: 4.6, deep: 3, bays: 3, at: [0, 0.9, 12.2], colour: ivory, trim: WHITE, kind: 'cusped', roof: 0.5 }); // prettier-ignore
    b.box([8.6, 0.4, 3.6], [0, 6, 12.2], WHITE);
    part.arcade(b, { long: 8, high: 4.2, deep: 2.6, bays: 3, at: [0, 6.4, 12.2], colour: WHITE, trim: ivory, kind: 'cusped', roof: 0.4, columns: 0.18 }); // prettier-ignore
    part.balustrade(b, [-10.4, 11.6], [10.4, 11.6], 10.8, WHITE, { high: 1.1, every: 1 });
  }
  b.moveTo(461, -1133.5, TILT);
  level(b, plot(21, 21), 10.7, [0.46, 0.4, 0.31]);
};
const palace = {
  ...{ ...PALACE, room: [1, 1] },
  boxes: [
    [-23, -77, 46, 23, 20],
    [-23, -77, 24, 16, 27],
    [-9, 56, 24, 24, 11],
    [13, -20, 28, 28, 9],
    [76, 0, 30, 26, 10],
  ],
  people: [
    ...crowd([-40, 25, 45, 95], 34, { isFree: (x, z) => Math.hypot(x + 9, z - 56) > 20 }),
    ...crowd([-20, -45, 45, 5], 30, { seed: 5, isFree: (x, z) => Math.hypot(x - 13, z + 24) > 22 }),
  ],
  make(b) {
    b.moveTo(0, 0);
    // the wall around it all, painted in panels
    const line = OUTLINES.palace.wall;
    b.walls(line, 0, 7.4, PINK, { wall: BLOCKS }, false);
    b.walls(grown(line, -1.2), 0, 7.4, PINK, { wall: BLOCKS }, false);
    rim(b, line, 7.4, [[0, 0], [0.3, 0], [0.3, 0.3], [-1.2, 0.3]], WHITE); // prettier-ignore
    part.merlons(b, line, 7.7, PINK, { high: 1.3, every: 1.3 });
    line.forEach((from, i) => {
      const to = line[(i + 1) % line.length],
        long = Math.hypot(to[0] - from[0], to[1] - from[1]);
      if (long < 12) return;
      for (const turn of [0, Math.PI]) {
        b.moveTo((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, Math.atan2(to[1] - from[1], to[0] - from[0]) + turn);
        paintedPanels(b, [-long / 2 + 0.5, 0.6, turn ? 0.02 : 1.24], long - 1, 6.4, WHITE, { columns: Math.round(long / 2.6), rows: 2, line: 0.07 }); // prettier-ignore
      }
    });
    b.moveTo(0, 0);
    // the first yard, with the museum of textiles in its middle
    wing(b, OUTLINES.palace.court, 9.6);
    wing(b, OUTLINES.palace.west, 9.6);
    wing(b, OUTLINES.palace.northWest, 9.6);
    mubarakMahal(b);
    // the gate to the second yard: white marble, two elephants and a balcony
    b.moveTo(488, -1171, TILT - 0.02);
    for (const turn of [0, Math.PI]) {
      b.moveTo(488, -1171, TILT - 0.02 + turn);
      part.portal(b, { wide: 12, high: 12, thick: 6.4, open: 4.6, spring: 4, rise: 2.4, at: [0, 0, 0], colour: PINK, trim: WHITE, isOpen: true, kind: 'cusped', frame: 0.3 }); // prettier-ignore
      jharokha(b, { at: [0, 7.4, 3.2], wide: 4.4, out: 1.5, high: 3.4, colour: PINK, trim: WHITE });
      for (const side of [-1, 1]) {
        jharokha(b, { at: [side * 4.4, 6.6, 3.2], wide: 2.2, out: 1, high: 3, colour: PINK, trim: WHITE, roof: 'dome' });
        const grey = [0.55, 0.53, 0.5];
        b.round([[0.5, 0], [0.72, 0.5], [0.7, 1.1], [0.4, 1.5], [0, 1.6]], [side * 3.4, 0.7, 4.6], grey, { sides: 10 }); // prettier-ignore
        b.box([1.5, 0.7, 2.2], [side * 3.4, 0, 4.4], WHITE);
      }
      chhatri(b, 1.2, 4, [-5, 12, 0], PINK);
    }
    // the hall of private audience with the silver jars, open on all sides
    part.hall(b, { x: 483, z: -1214.4, angle: TILT, size: [24, 24], high: 6, bays: [5, 5], colour: PINK, trim: WHITE, roof: PINK, plinth: 1.3, columns: 0.34, inner: 5 }); // prettier-ignore
    b.box([15, 1.4, 15], [0, 8.6, 0], PINK, { wall: ARCADE, bay: 1, storey: 1.4 });
    part.balustrade(b, [-7.5, 7.5], [7.5, 7.5], 10, WHITE, { high: 0.8 });
    // the hall of public audience
    wing(b, plot(29, 25), 0.01);
    b.moveTo(546, -1189, TILT - 0.02);
    wing(b, plot(29, 25), 9.4, { storeys: 1, bay: 4.2 });
    // the carriages, and the ranges at the peacock yard
    b.moveTo(572, -1212, TILT - 0.02);
    wing(b, plot(8.6, 28), 7.2, { storeys: 2 });
    b.moveTo(0, 0);
    chandraMahal(b);
    // the wall of the peacock yard before it
    b.moveTo(451, -1246, TILT + 0.015);
    b.box([52, 8, 5], [0, 0, 0], PINK, { wall: ARCADE, bay: 3.2, storey: 4 });
    for (const px of [-16, 0, 16]) jharokha(b, { at: [px, 5, 2.5], wide: 4, out: 1.4, high: 2.8, colour: PINK, trim: WHITE });
    part.merlons(b, plot(52, 5), 8, PINK, { high: 1, every: 1.2 });
  },
};

/* Jantar Mantar: nineteen instruments of stone, finished in 1734. The largest sundial of the world is 27 metres high */
const YARD = { x: 545, z: -1020, angle: 0 },
  PLASTER = [0.6, 0.46, 0.24],
  SCALE = [0.62, 0.58, 0.5];
/** A sundial of the equator: a wall whose edge points to the pole star, stairs on it, and an arc on each side. high: of the wall */
const sundial = (b, [x, z], high, { thick = high * 0.13, turn = 0, tilt = 0.47, hasHouse = false, scale = 0.55 } = {}) => {
  const long = high / Math.tan(tilt),
    at = (u, y, w) => [x + w * Math.cos(turn) - u * Math.sin(turn), y, z + w * Math.sin(turn) + u * Math.cos(turn)]; // u: to the south
  const [south, north, half] = [long / 2, -long / 2, thick / 2];
  for (const side of [-1, 1]) b.quad([at(south, 0, side * half), at(north, 0, side * half), at(north, high, side * half), at(south, 0.1, side * half)], PLASTER); // prettier-ignore
  b.quad([at(north, 0, -half), at(north, 0, half), at(north, high, half), at(north, high, -half)], PLASTER);
  // steps between two raised edges
  const count = Math.round(high * 2.6);
  for (let i = 0; i < count; i++) {
    const [low, up] = [i / count, (i + 1) / count],
      inner = half * 0.62;
    b.quad([at(south - long * low, high * low, -inner), at(south - long * low, high * low, inner), at(south - long * low, high * up, inner), at(south - long * low, high * up, -inner)], [0.4, 0.31, 0.17]); // prettier-ignore
    b.quad([at(south - long * low, high * up, -inner), at(south - long * low, high * up, inner), at(south - long * up, high * up, inner), at(south - long * up, high * up, -inner)], [0.5, 0.4, 0.23]); // prettier-ignore
  }
  for (const side of [-1, 1]) {
    const lift = high * 0.02;
    b.quad([at(south, 0.1 + lift, side * half), at(north, high + lift, side * half), at(north, high + lift, side * half * 0.6), at(south, 0.1 + lift, side * half * 0.6)], SCALE); // prettier-ignore
    // openings with arches in its sides
    if (high > 8)
      for (const [u, y, w, h] of [
        [0.3, 0.03, 0.05, 0.12],
        [0.36, 0.2, 0.045, 0.1],
        [0.36, 0.36, 0.045, 0.1],
        [0.18, 0.03, 0.05, 0.12],
        [0.2, 0.19, 0.045, 0.1],
        [0.02, 0.04, 0.05, 0.1],
        [0.04, 0.17, 0.04, 0.06],
        [-0.13, 0.04, 0.05, 0.09],
      ]) {
        // prettier-ignore
        const arch = part.archLine(w * long, h * high * 0.7, h * high * 0.4, 'round'),
          middle = Math.floor(arch.length / 2);
        for (let i = 0; i < middle; i++) {
          const ring = [arch[i], arch[arch.length - 1 - i], arch[arch.length - 2 - i], arch[i + 1]];
          b.quad(
            ring.map(([pu, py]) => at(-u * long + pu, y * high + py, side * (half + 0.04))),
            [0.16, 0.11, 0.055],
          );
        }
      }
    // the arc: a quarter of a ring, as steep as the sky turns here
    const radius = high * scale,
      pieces = 14,
      broad = radius * 0.2;
    const ring = (k, r, w) => {
      const angle = (k / pieces) * (Math.PI / 2),
        [out, down] = [Math.sin(angle) * r, Math.cos(angle) * r];
      return at(-w * Math.cos(tilt) - down * Math.sin(tilt) * 0.55, radius * 1.03 - down * Math.cos(tilt) * 1.12 + w * 0.12, side * (half + out)); // prettier-ignore
    };
    for (let k = 0; k < pieces; k++) {
      b.quad([ring(k, radius, broad / 2), ring(k, radius, -broad / 2), ring(k + 1, radius, -broad / 2), ring(k + 1, radius, broad / 2)], SCALE); // prettier-ignore
      for (const w of [-broad / 2, broad / 2]) {
        const [p, q] = [ring(k, radius, w), ring(k + 1, radius, w)];
        b.quad([[p[0], 0, p[2]], [q[0], 0, q[2]], q, p], PLASTER);
      }
      if (k == pieces - 1) {
        const [p, q] = [ring(pieces, radius, broad / 2), ring(pieces, radius, -broad / 2)];
        b.quad([[p[0], 0, p[2]], [q[0], 0, q[2]], q, p], PLASTER);
      }
    }
  }
  if (hasHouse) chhatri(b, half * 1.05, half * 3.4, at(north + half, high, 0), PLASTER, { columns: 8 });
};
const jantarMantar = {
  ...{ ...YARD, room: [180, 120], isClear: true },
  boxes: [
    [40, 25, 5, 44, 20],
    [-55, 5, 9, 9, 6],
    [-79, 5, 9, 9, 6],
  ],
  people: crowd([-70, -10, 85, 40], 60, { isFree: (x, z) => Math.abs(x - 40) > 20 && Math.hypot(x + 55, z - 5) > 7 }),
  trees: [...rowOfTrees([-92, 22], [70, 60], 11, { high: 7 }), ...scatterTrees([-10, -62, 90, -48], 10, { high: [6, 10] })],
  make(b) {
    b.moveTo(0, 0);
    // the wall around the yard
    const wall = [[650, -1065], [624, -953.5], [444.5, -997], [461.9, -1073], [530, -1062], [539, -1090.6]]; // prettier-ignore
    b.walls(wall, 0, 4, PINK, { wall: BLOCKS }, false);
    b.walls(grown(wall, -0.8), 0, 4, PINK, { wall: BLOCKS }, false);
    part.merlons(b, wall, 4, PINK, { high: 1, every: 1.2 });
    sundial(b, [585.4, -995], 26, { hasHouse: true });
    sundial(b, [503.5, -1036], 6.2, { thick: 1.6 });
    // twelve small ones, one for each sign of the zodiac
    for (let i = 0; i < 12; i++) {
      const [px, pz] = [516 + (i % 4) * 9.6, -1001 + Math.floor(i / 4) * 9 - (i % 4) * 0.6 + (i % 2) * 2];
      b.box([5.6, 0.5, 6.4], [px, 0, pz], STONE);
      sundial(b, [px, pz], 3.3 + (i % 3) * 0.5, { thick: 0.7, turn: ((i * 37) % 11) * 0.09 - 0.45, tilt: 0.42 + ((i * 5) % 4) * 0.12 }); // prettier-ignore
    }
    // Ram Yantra: two round buildings, open between their pillars, for the height of the stars
    for (const [px, pz] of [
      [490.2, -1015],
      [466.4, -1015.4],
    ]) {
      b.round(
        [
          [4.6, 0],
          [4.6, 0.9],
          [0, 0.9],
        ],
        [px, 0, pz],
        STONE,
        { sides: 24 },
      );
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * 2 * Math.PI;
        b.moveTo(px + Math.cos(angle) * 4, pz + Math.sin(angle) * 4, angle + Math.PI / 2);
        for (const y of [0.9, 2.9, 4.9]) part.arcade(b, { long: 1.5, high: 2, deep: 0.7, bays: 1, at: [0, y, 0], colour: PLASTER, isOpen: true, share: 0.5, roof: 0.18 }); // prettier-ignore
      }
      b.moveTo(0, 0);
      b.round(
        [
          [0.16, 0.9],
          [0.16, 7],
        ],
        [px, 0, pz],
        DARK,
        { sides: 6 },
      );
    }
    // Jai Prakash: two bowls of marble in the ground, maps of the sky
    for (const [px, pz] of [
      [552, -1050],
      [570, -1046],
    ]) {
      b.round(
        [
          [4.6, 0],
          [4.6, 0.7],
          [3.9, 0.7],
          [3.3, 0.3],
          [2, 0.06],
          [0, 0.03],
        ],
        [px, 0, pz],
        SCALE,
        { sides: 24 },
      );
      for (let i = 0; i < 6; i++) b.box([0.6, 0.35, 3.4], [px + Math.cos(i * 1.047) * 2, 0.1, pz + Math.sin(i * 1.047) * 2], [0.3, 0.26, 0.2]); // prettier-ignore
    }
    // Narivalaya, the round plates that lean, and Dakshinottara Bhitti, the wall of the meridian
    b.moveTo(541, -1042, 0);
    b.box([5, 2.4, 4], [0, 0, 0], PLASTER);
    b.box([6.6, 0.4, 7], [0, 0, 0], STONE);
    for (const side of [-1, 1])
      b.round(
        [
          [1.7, 0],
          [1.7, 0.3],
          [0, 0.3],
        ],
        [0, 2.4, side * 1.4],
        SCALE,
        { sides: 20 },
      );
    b.moveTo(603, -1036, TILT);
    b.box([12, 5.6, 1.4], [0, 0, 0], PLASTER);
    part.flight(b, 3, 4.6, [-7.6, 0, -2], PLASTER, { going: 0.4 });
  },
};

/* Isarlat, the minaret to heaven: a tower of victory of 1749 */
const isarlat = {
  ...{ x: 179.2, z: -991.3, angle: 0, room: [12, 12] },
  boxes: [[0, 0, 8, 8, 40]],
  make(b) {
    const lime = [0.6, 0.52, 0.38],
      brown = [0.22, 0.085, 0.06];
    let y = 0;
    [
      [4.3, 11],
      [3.6, 10.6],
      [3, 9.2],
    ].forEach(([radius, high]) => {
      // prettier-ignore
      b.round([[radius, 0], [radius * 0.9, high * 0.48], [radius * 0.94, high * 0.49], [radius * 0.94, high * 0.51], [radius * 0.89, high * 0.52], [radius * 0.84, high - 1.6]], [0, y, 0], lime, { sides: 8, wall: NICHES, windows: 8 }); // prettier-ignore
      b.round(
        [
          [radius * 0.84, high - 1.6],
          [radius * 1.22, high - 0.5],
          [radius * 1.22, high],
        ],
        [0, y, 0],
        lime,
        { sides: 8 },
      );
      b.round(
        [
          [radius * 1.26, high],
          [radius * 1.26, high + 0.25],
          [0, high + 0.25],
        ],
        [0, y, 0],
        brown,
        { sides: 8 },
      );
      const edge = Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4) * radius * 1.2, Math.sin((i * Math.PI) / 4) * radius * 1.2]); // prettier-ignore
      edge.forEach((from, i) => part.balustrade(b, from, edge[(i + 1) % 8], y + high + 0.2, brown, { high: 0.9, every: 0.8 }));
      y += high;
    });
    b.round(
      [
        [2.4, 0],
        [2.3, 3],
      ],
      [0, y, 0],
      lime,
      { sides: 8, wall: NICHES, windows: 8 },
    );
    chhatri(b, 2.5, 7.4, [0, y + 3, 0], lime, { columns: 8, kind: 'half' });
    finial(b, [0, y + 10.2, 0], 2.2);
  },
};

/* The temple of Govind Dev Ji in the garden of the palace: a wide hall where thousands stand */
const govindDev = {
  ...{ x: 492, z: -1493, angle: TILT, room: [70, 66] },
  boxes: [[0, 0, 50, 44, 9]],
  trees: [...rowOfTrees([-44, -60], [-44, 40], 13, { high: 9 }), ...rowOfTrees([40, -60], [40, 40], 13, { high: 9 })],
  people: crowd([-26, 24, 26, 34], 30),
  make(b) {
    const { x, z, angle } = govindDev;
    part.hall(b, { x, z, angle, size: [48, 30], high: 6.4, bays: [11, 7], colour: PINK, trim: WHITE, plinth: 0.9, columns: 0.3, inner: 5, chhatri: (px, y, pz) => chhatri(b, 1.8, 5.4, [px, y, pz], PINK) }); // prettier-ignore
    b.box([26, 3.4, 16], [0, 8, -5], CREAM, { wall: JALI, bay: 2.4, storey: 3.4 });
    bangla(b, [28, 18], 4, [0, 11.4, -5], CREAM, { finials: 5 });
  },
};

const gates = [
  cityGate({ x: -238.5, z: -238, arches: 2, wings: 8, room: [54, 26] }), // Ajmeri Gate
  cityGate({ x: 167.5, z: -137, arches: 2, arch: 5.4, wings: 2, high: 12, room: [32, 18] }), // New Gate
  cityGate({ x: 577, z: -41, arches: 3, wings: 9 }), // Sanganeri Gate
  cityGate({ x: -972, z: -1224, angle: TILT - Math.PI / 2, arches: 2, wings: 8, room: [44, 22] }), // Chandpole
  cityGate({ x: 372, z: -954, arches: 1, arch: 5.2, wings: 18, high: 13, room: [64, 34], tall: 5 }), // Tripolia Gate, only for the family
];

export const OLD_CITY = [
  hawaMahal,
  open(PALACE.x + 10, PALACE.z + 3, TILT, 170, 215),
  palace,
  jantarMantar,
  isarlat,
  govindDev,
  ...gates,
];
