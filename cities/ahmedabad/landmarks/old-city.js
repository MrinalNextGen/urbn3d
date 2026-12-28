import { level, rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, scatterTrees } from '../../../src/engine/city/gardens.js';
import { ARCADE, ARCHES, CARVED, JALI, NICHES, PANELS, STONE } from '../../../src/engine/city/landmark-builder.js';
import { chhatri, dome } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { finial, plot, shikhara } from '../../../src/engine/city/palace-parts.js';
import { railYard } from '../../../src/engine/city/rail-yard.js';

/* The walled city that Ahmad Shah founded in 1411, and what lies around it. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

export const SAND = [0.44, 0.28, 0.165],
  PALE = [0.53, 0.37, 0.235],
  DARK = [0.045, 0.04, 0.035],
  OLD = [0.27, 0.23, 0.185], // domes, black with rain
  MARBLE = [0.6, 0.56, 0.48],
  FLOOR = [0.44, 0.34, 0.24];
export const EAVE = [[0, 0], [0.9, 0.12], [0.9, 0.42], [0, 0.8]]; // prettier-ignore

/** A low dome of stone with a pot of brass or stone on it */
export const lowDome = (b, radius, [x, y, z], colour = OLD) => {
  b.round([[radius * 1.06, 0], [radius * 1.06, radius * 0.16], [radius, radius * 0.18]], [x, y, z], SAND, { sides: 20 }); // prettier-ignore
  b.round(part.domeLine(radius, radius * 0.86, true), [x, y + radius * 0.16, z], colour, { sides: 22 });
  b.round([[0.24, 0], [0.3, 0.05], [0.1, 0.16], [0.17, 0.3], [0.05, 0.42], [0, 0.6]].map(([r, h]) => [r * radius * 0.6, h * radius]), [x, y + radius * 1, z], SAND, { sides: 8 }); // prettier-ignore
};
/** The minarets of Gujarat: a carved foot in many mouldings, then slim floors with galleries on brackets. floors: how many galleries */
export const shaft = (b, radius, high, [x, y, z], colour, { foot = 0.45, floors = 3, cap = true } = {}) => {
  const low = high * foot;
  for (let i = 0; i < 7; i++) {
    const up = (low * i) / 7,
      r = radius * (1 - i * 0.018);
    b.round([[r, 0], [r * 1.1, low * 0.02], [r * 1.1, low * 0.045], [r, low * 0.06], [r, low / 7]], [x, y + up, z], colour, { sides: 12, wall: CARVED }); // prettier-ignore
  }
  for (let i = 0; i < floors; i++) {
    const tall = (high - low) / floors,
      up = y + low + tall * i,
      r = radius * (0.74 - i * 0.07);
    b.round([[r * 1.1, 0], [r * 1.7, tall * 0.13], [r * 1.7, tall * 0.2], [r * 1.62, tall * 0.2], [r * 1.62, tall * 0.34], [r * 1.5, tall * 0.34], [r * 1.5, tall * 0.21], [r, tall * 0.21], [r * 0.94, tall]], [x, up, z], colour, { sides: 12 }); // prettier-ignore
  }
  if (cap) b.round([[0.62, 0], [0.72, 0.12], [0.5, 0.6], [0.16, 0.9], [0.2, 1.05], [0, 1.5]].map(([r, h]) => [r * radius, h * radius]), [x, y + high, z], colour, { sides: 12 }); // prettier-ignore
};
/** Half a circle of stone lattice in a wall that looks to +z, with a band around it. fill: spokes of a tree in it */
const lunette = (b, [x, y, z], radius, trim, hasTree) => {
  const at = (k, r, out) => [x + Math.cos((k / 14) * Math.PI) * r, y + Math.sin((k / 14) * Math.PI) * r * 1.12, z + out];
  for (let k = 0; k < 14; k++) {
    b.quad([[x, y, z + 0.03], at(k, radius, 0.03), at(k + 1, radius, 0.03), at(k + 1, radius, 0.03)], [0.13, 0.095, 0.06]);
    b.quad([at(k, radius, 0.14), at(k, radius * 1.16, 0.14), at(k + 1, radius * 1.16, 0.14), at(k + 1, radius, 0.14)], trim);
  }
  const bar = (from, to, wide) => {
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]],
      long = Math.hypot(dx, dy) || 1,
      [ox, oy] = [(-dy / long) * wide, (dx / long) * wide];
    b.quad([[x + from[0] + ox, y + from[1] + oy, z + 0.09], [x + from[0] - ox, y + from[1] - oy, z + 0.09], [x + to[0] - ox, y + to[1] - oy, z + 0.09], [x + to[0] + ox, y + to[1] + oy, z + 0.09]], trim); // prettier-ignore
  };
  if (!hasTree) {
    for (let i = -3; i <= 3; i++) {
      const u = (i / 4) * radius,
        top = Math.sqrt(1 - (i / 4) ** 2) * radius * 1.12;
      bar([u, 0], [u, top], radius * 0.035);
      if (i >= 0) bar([-Math.sqrt(1 - (i / 4) ** 2) * radius, u * 1.12], [Math.sqrt(1 - (i / 4) ** 2) * radius, u * 1.12], radius * 0.035); // prettier-ignore
    }
    return;
  }
  // the tree of life: a stem that divides, with branches that curl over the whole window
  bar([0, 0], [radius * 0.05, radius * 0.5], radius * 0.05);
  bar([radius * 0.05, radius * 0.5], [0, radius * 1.05], radius * 0.035);
  for (const side of [-1, 1])
    for (let i = 0; i < 5; i++) {
      const foot = [side * 0.02 * radius, radius * (0.12 + i * 0.17)];
      let last = foot;
      for (let k = 1; k <= 7; k++) {
        const turn = 0.2 + i * 0.14 + k * 0.33,
          reach = radius * (0.88 - i * 0.12) * Math.sin((k / 7) * 1.7),
          to = [side * reach, foot[1] + Math.sin(turn) * radius * 0.3 * (1 - i * 0.1)];
        if (Math.hypot(to[0], to[1] / 1.12) < radius * 0.97) bar(last, to, radius * 0.022);
        last = to;
      }
    }
};

/** The Jama Masjid, 1424: 260 columns below fifteen domes, and a yard of marble 75 metres long */
const JAMA = { x: 1608, z: -147.5, angle: -Math.PI / 2 + 0.022 };
const jama = {
  ...{ ...JAMA, room: [86, 128], isClear: true },
  boxes: [
    [0, -58, 64, 30, 12],
    [0, -47, 22, 6, 17],
  ],
  people: crowd([-28, -34, 28, 38], 70, { isFree: (x, z) => Math.hypot(x, z) > 9 }),
  make(b) {
    level(b, plot(78, 82, 0, 2), 0.35, [0.5, 0.45, 0.37]);
    const [back, front] = [-73, -44],
      middle = (back + front) / 2,
      hallHigh = 9.4;
    b.box([65, 0.9, 30], [0, 0, middle], SAND);
    // the hall: closed behind, a forest of columns before it, higher in the middle
    b.box([64, hallHigh, 0.8], [0, 0.9, back + 0.4], SAND, { wall: STONE });
    // the deep shade of the hall, or its columns would not be seen
    b.box([62, hallHigh - 0.4, 0.3], [0, 0.9, front - 13], [0.075, 0.055, 0.04]);
    b.box([62, 0.06, 13], [0, 0.9, front - 6.5], [0.17, 0.13, 0.095]);
    for (const side of [-1, 1]) {
      b.box([0.8, hallHigh, 29], [side * 31.6, 0.9, middle], SAND, { wall: STONE });
      for (const row of [0, 5, 10]) part.colonnade(b, [side * 14.5, front - 1 - row], [side * 31, front - 1 - row], { y: 0.9, high: 5.6, radius: 0.34, every: 3.1, colour: SAND, sides: 8 }); // prettier-ignore
      b.box([18, 4.2, 28], [side * 23, 6.6, middle], SAND, { wall: PANELS, bay: 3, storey: 4.2 });
      rim(b, plot(18, 28.6, side * 23, middle), 6.4, EAVE, PALE);
      part.merlons(b, plot(18, 28, side * 23, middle), 10.8, SAND, { high: 1.2, every: 1.2 });
      for (const row of [-9.4, 0, 9.4]) lowDome(b, 3.3, [side * 24.5, 10.8, middle + row]);
      // the arches beside the middle one
      part.portal(b, { wide: 9.6, high: 12.4, thick: 3, deep: 2, open: 5.6, spring: 5.2, rise: 3.6, at: [side * 10.6, 0.9, front - 0.8], colour: SAND, trim: PALE, isOpen: true, wall: STONE }); // prettier-ignore
      part.merlons(b, [[side * 10.6 - 4.8, front + 0.7], [side * 10.6 + 4.8, front + 0.7]], 13.3, SAND, { high: 1.2, every: 1.1, isLine: true }); // prettier-ignore
      b.box([9, 3, 26], [side * 9.6, 9.6, middle - 1], SAND, { wall: PANELS, bay: 3, storey: 3 });
      for (const row of [-9.4, 0, 9.4]) lowDome(b, 3, [side * 9.6, 12.6, middle - 1 + row]);
      // the feet of the two minarets that fell in the earthquake of 1819
      shaft(b, 2, 15.4, [side * 5, 0.9, front + 0.8], SAND, { foot: 0.98, floors: 1, cap: false });
      b.round(
        [
          [2.4, 0],
          [2.4, 0.5],
          [2.1, 0.7],
          [2.1, 1.6],
          [0, 1.6],
        ],
        [side * 5, 16, front + 0.8],
        PALE,
        { sides: 12 },
      );
    }
    b.box([15, 6, 24], [0, 9.4, middle - 2], SAND, { wall: JALI, bay: 3, storey: 3 });
    for (const row of [-9.4, 0, 9]) lowDome(b, 4, [0, 15.4, middle - 1.6 + row]);
    part.portal(b, { wide: 8.6, high: 16.6, thick: 3.6, deep: 2.6, open: 6.6, spring: 8, rise: 4.6, at: [0, 0.9, front - 0.2], colour: SAND, trim: PALE, isOpen: true, wall: STONE }); // prettier-ignore
    part.merlons(b, [[-4.3, front + 1.6], [4.3, front + 1.6]], 17.5, SAND, { high: 1.3, every: 1.1, isLine: true }); // prettier-ignore
    // covered walks around the other three sides, with a gate in each
    for (const side of [-1, 1]) {
      b.box([4.6, 5, 84], [side * 37.4, 0, 2], SAND, { wall: STONE });
      part.colonnade(b, [side * 34.6, -40], [side * 34.6, 41], {
        y: 0.35,
        high: 4,
        radius: 0.3,
        every: 4.4,
        colour: SAND,
        sides: 8,
      });
      b.box([7.6, 0.5, 84], [side * 36, 4.9, 2], PALE);
      part.merlons(b, [[side * 39.6, 44], [side * 39.6, -40]], 5.4, SAND, { high: 1, every: 1.4, isLine: true }); // prettier-ignore
      b.box([6, 8.6, 8], [side * 38.6, 0, 0], SAND, { wall: ARCHES, bay: 8, storey: 8.6 });
    }
    b.box([80, 5, 4.6], [0, 0, 43], SAND, { wall: STONE });
    part.colonnade(b, [-34, 40.2], [34, 40.2], { y: 0.35, high: 4, radius: 0.3, every: 4.2, colour: SAND, sides: 8 });
    b.box([80, 0.5, 7.6], [0, 4.9, 41.6], PALE);
    // the tank in the middle of the yard
    part.pond(b, plot(9.6, 16), 0.35, MARBLE, { deep: 0.6 });
    for (const side of [-1, 1]) part.colonnade(b, [side * 5.8, -8.8], [side * 5.8, 8.8], { y: 0.35, high: 3.6, radius: 0.24, every: 4.4, colour: SAND, sides: 8 }); // prettier-ignore
    b.box([13, 0.45, 19.4], [0, 3.95, 0], PALE);
    rim(b, plot(12.6, 19), 4.3, [[0, 0], [0.2, 0], [0.2, 0.6], [0, 0.6]], SAND); // prettier-ignore
  },
};
/** Behind it the tomb of the founder, with a dome over a square of columns */
const founder = {
  ...{ x: 1693, z: -145, angle: -Math.PI / 2, room: [38, 40] },
  boxes: [[0, 0, 26, 26, 11]],
  make(b) {
    b.box([30, 1.2, 30], [0, 0, 0], SAND);
    b.box([20, 7.4, 20], [0, 1.2, 0], SAND, { wall: JALI, bay: 4, storey: 7.4 });
    for (const side of [0, 1, 2, 3]) {
      b.moveTo(1693, -145, (side * Math.PI) / 2);
      part.colonnade(b, [-13, 12.6], [13, 12.6], { y: 1.2, high: 5, radius: 0.32, every: 4.3, colour: SAND, sides: 8 });
    }
    b.moveTo(1693, -145, 0);
    b.box([27, 0.8, 27], [0, 6.8, 0], SAND);
    part.eaves(b, plot(27, 27), 7.6, PALE, { out: 1.4 });
    part.merlons(b, plot(26, 26), 7.6, SAND, { high: 1, every: 1.2 });
    b.box([14, 2.6, 14], [0, 7.6, 0], SAND, { wall: JALI, bay: 2.3, storey: 2.6 });
    lowDome(b, 6, [0, 10.2, 0]);
    for (const [px, pz] of plot(20, 20)) lowDome(b, 2.1, [px, 7.6, pz]);
  },
};

/** The mosque of Sidi Saiyyed, 1573, with the trees of stone in its windows */
const SIDI = { x: 985.6, z: -500, angle: -Math.PI / 2 };
const sidi = {
  ...{ ...SIDI, room: [48, 42], isClear: true },
  boxes: [[0, 0, 20.6, 15.2, 10]],
  people: crowd([-14, 10, 14, 20], 14),
  trees: [
    [-19, 12, 'round', 9],
    [19, 12, 'round', 9],
    [-19, -14, 'tall', 11],
    [20, -15, 'round', 8],
  ],
  make(b) {
    b.box([24, 1, 19], [0, 0, 0], SAND);
    const [wide, deep, high] = [20.6, 15.2, 8.4];
    for (const [k, long, away] of [
      [0, wide, deep],
      [1, deep, wide],
      [2, wide, deep],
      [3, deep, wide],
    ]) {
      // prettier-ignore
      b.moveTo(SIDI.x, SIDI.z, SIDI.angle + (k * Math.PI) / 2);
      if (!k) {
        // open to the yard in five arches
        part.arcade(b, { long: wide, high: high - 1.4, deep: 3, bays: 5, at: [0, 1, away / 2 - 1.5], colour: SAND, trim: PALE, share: 0.8, spring: 0.5, rise: 0.34, roof: 0 }); // prettier-ignore
        b.box([wide, 1.6, 0.8], [0, high - 0.4, away / 2 - 0.4], SAND);
      } else {
        b.box([long, high, 0.7], [0, 1, away / 2 - 0.35], SAND, { wall: STONE });
        const count = k == 2 ? 5 : 3;
        for (let i = 0; i < count; i++) lunette(b, [((i + 0.5) / count - 0.5) * long, 4.7, away / 2], (long / count) * 0.38, PALE, k == 2 && (i == 1 || i == 3)); // prettier-ignore
        for (let i = 0; i <= count; i++) b.tier([1.1, 1.3], [0.7, 0.4], 5.4, [(i / count - 0.5) * long, 0, away / 2 + 0.5], SAND);
      }
      b.box([long + 0.6, 0.35, 0.5], [0, 4.1, away / 2 + 0.15], PALE);
    }
    b.moveTo(SIDI.x, SIDI.z, SIDI.angle);
    level(b, plot(wide, deep), 9.4, OLD);
    rim(b, plot(wide, deep), 8.8, EAVE, PALE);
    part.merlons(b, plot(wide, deep), 9.5, SAND, { high: 1.1, every: 0.95 });
    for (const px of [-7, 0, 7]) for (const pz of [-3.6, 3.6]) b.round(part.domeLine(2.6, 0.9, true), [px, 9.4, pz], OLD, { sides: 18 }); // prettier-ignore
    for (const side of [-1, 1]) shaft(b, 0.9, 9.4, [side * 10.6, 0.6, 7.6], SAND, { foot: 0.9, floors: 1 });
  },
};

/** The citadel of Bhadra, 1411, with its round towers and the clock of 1878 */
const BHADRA = { x: 1003, z: -164, angle: -Math.PI / 2 };
const bhadra = {
  ...{ ...BHADRA, room: [100, 90] },
  boxes: [
    [0, 2, 86, 66, 9],
    [-9, 40, 14, 14, 18],
    [9, 40, 14, 14, 18],
  ],
  people: crowd([-40, 50, 40, 90], 110),
  make(b) {
    const brick = [0.36, 0.215, 0.135];
    b.walls(plot(88, 68, 0, 0), 0, 9.6, brick, { wall: STONE }, false);
    level(b, plot(87, 67), 8.6, [0.38, 0.31, 0.24]);
    part.merlons(b, plot(88, 68), 9.6, brick, { high: 1.4, every: 1.6 });
    // yards inside
    for (const [px, pz, w, d] of [
      [-20, -8, 26, 30],
      [20, -8, 26, 30],
    ]) {
      // prettier-ignore
      level(b, plot(w, d, px, pz), 8.7, [0.16, 0.13, 0.1]);
      b.walls(plot(w + 4, d + 4, px, pz), 8.6, 3.2, PALE, { wall: ARCADE, bay: 3.4, storey: 3.2 }, false);
    }
    for (const side of [-1, 1]) {
      b.round([[7.4, 0], [6.8, 16.6], [7.4, 16.9], [7.4, 17.5], [6.6, 17.5]], [side * 10.4, 0, 38], brick, { sides: 24, wall: STONE }); // prettier-ignore
      part.merlons(b, Array.from({ length: 16 }, (_, i) => [side * 10.4 + Math.cos((i / 16) * 6.283) * 7, 38 + Math.sin((i / 16) * 6.283) * 7]), 17.5, brick, { high: 1.4, every: 1.4 }); // prettier-ignore
      b.round(
        [
          [4.4, 0],
          [4.1, 11.4],
          [4.6, 11.8],
          [0, 12],
        ],
        [side * 43, 0, 33],
        brick,
        { sides: 16, wall: STONE },
      );
    }
    part.portal(b, { wide: 15, high: 14, thick: 7, deep: 4, open: 5.4, spring: 5, rise: 3.4, at: [0, 0, 36.5], colour: PALE, trim: SAND, wall: NICHES, door: [4, 4.4, 2.6] }); // prettier-ignore
    b.box([7, 8, 6], [0, 14, 36], PALE, { wall: ARCHES, bay: 3.5, storey: 4 });
    for (const pz of [39.05]) {
      const ring = (r, k) => [Math.cos((k / 20) * 6.2832) * r, 18.6 + Math.sin((k / 20) * 6.2832) * r];
      for (let k = 0; k < 20; k++) b.quad([[0, 18.6, pz], [...ring(1.3, k), pz], [...ring(1.3, k + 1), pz], [...ring(1.3, k + 1), pz]], [0.75, 0.72, 0.62]); // prettier-ignore
      b.box([0.12, 1.1, 0.06], [0, 18.6, pz + 0.04], DARK);
      b.box([0.8, 0.12, 0.06], [0.36, 18.55, pz + 0.04], DARK);
    }
    b.tier([7.6, 6.6], [1.2, 1.2], 2.6, [0, 22, 36], SAND);
    // the temple of Bhadra Kali behind the gate
    shikhara(b, [16, 8.6, 18], 5.4, 11, [0.58, 0.38, 0.12], { copies: 0 });
  },
};

/** Teen Darwaza, the three arches of the sultans on the way from the citadel, 1415 */
const TEEN = { x: 1348.5, z: -204.8, angle: -Math.PI / 2 };
const teen = {
  ...{ ...TEEN, room: [32, 18] },
  boxes: [[0, 0, 27, 11, 13]],
  make(b) {
    for (const [px, wide, open, spring, high] of [[-8.6, 8.4, 4.2, 4.6, 11.6], [0, 8.8, 5.4, 4.8, 12.4], [8.6, 8.4, 4.2, 4.6, 11.6]]) // prettier-ignore
      part.portal(b, { wide, high, thick: 10.4, open, spring, rise: 3, at: [px, 0, 0], colour: SAND, trim: PALE, isOpen: true, wall: STONE }); // prettier-ignore
    for (const pz of [-5.4, 5.4])
      for (const px of [-12.6, -4.3, 4.3, 12.6]) {
        shaft(b, 1.15, 10.8, [px, 0, pz], SAND, { foot: 0.96, floors: 1, cap: false });
        b.round(
          [
            [1.3, 0],
            [1.3, 0.6],
            [0.9, 1.5],
            [0, 2],
          ],
          [px, 11, pz],
          PALE,
          { sides: 10 },
        );
      }
    part.eaves(b, plot(26, 11), 11, PALE, { out: 1.2 });
    part.merlons(b, plot(26, 10.6), 12.4, SAND, { high: 1.3, every: 1.2 });
    level(b, plot(26, 10.6), 12.4, OLD);
  },
};
/** The gates that are left of the wall around the old city. angle: which way they look out */
const cityGate = (x, z, angle, isLarge = true) => ({
  ...{ x, z, angle, room: [30, 16] },
  boxes: [[0, 0, 22, 9, 11]],
  make(b) {
    const brick = [0.38, 0.24, 0.155];
    part.portal(b, { wide: 11, high: 11.4, thick: 9, open: 5, spring: 4.8, rise: 3.2, at: [0, 0, 0], colour: brick, trim: PALE, isOpen: true, wall: STONE }); // prettier-ignore
    for (const side of [-1, 1]) {
      b.box([6.6, 9.6, 8], [side * 8.4, 0, 0], brick, { wall: ARCHES, bay: 6.6, storey: 9.6 });
      part.merlons(b, plot(6.6, 8, side * 8.4, 0), 9.6, brick, { high: 1.2, every: 1.3 });
      if (isLarge) shaft(b, 1, 10.6, [side * 5.6, 0, 4.8], brick, { foot: 0.96, floors: 1, cap: false });
    }
    part.merlons(b, plot(11, 9), 11.4, brick, { high: 1.2, every: 1.3 });
    if (isLarge) for (const [px, pz] of plot(8.6, 6.6)) chhatri(b, 1, 3, [px, 11.4, pz], PALE, { kind: 'half', columns: 6 });
  },
});

/** The Jain temple of Hutheesing, 1848: white marble in a yard of 52 small shrines, and a tower of honour */
const HUTHEESING = { x: 1872, z: -2030, angle: Math.PI / 2 + 0.285 };
const hutheesing = {
  ...{ ...HUTHEESING, room: [64, 84], isClear: true },
  boxes: [
    [0, -11, 22, 15, 17],
    [0, 6, 14, 16, 12],
    [-17, 0, 3, 48, 7],
    [17, 0, 3, 48, 7],
    [0, -23, 34, 3, 7],
  ],
  people: crowd([-22, 34, 22, 42], 24),
  trees: scatterTrees([-34, 28, 34, 44], 10, { high: [5, 8], isFree: (x) => Math.abs(x) > 12 }),
  make(b) {
    const y = 1.6,
      shade = [0.52, 0.45, 0.36];
    b.box([38, y, 50], [0, 0, 0], shade, { wall: CARVED });
    level(b, plot(60, 26, 0, 38), 0.3, [0.48, 0.42, 0.35]);
    // the small shrines around the yard, each under a tower of its own
    const shrines = [
      ...[-1, 1].flatMap((side) => Array.from({ length: 17 }, (_, i) => [side * 16.9, -21.6 + i * 2.72])),
      ...Array.from({ length: 11 }, (_, i) => [-13.6 + i * 2.72, -22.8]),
      ...[-1, 1].flatMap((side) => [0, 1, 2, 3].map((i) => [side * (6 + i * 2.72), 23])),
    ];
    for (const [size, x, z] of [
      [[4, 48], -17, 0],
      [[4, 48], 17, 0],
      [[38, 4], 0, -23],
      [[13, 4], -12, 23],
      [[13, 4], 12, 23],
    ]) {
      // prettier-ignore
      b.box([size[0], 4.6, size[1]], [x, y, z], MARBLE, { wall: CARVED, bay: 2.7, storey: 4.6 });
      rim(b, plot(...size, x, z), y + 4, [[0, 0], [0.4, 0.1], [0.4, 0.4], [0, 0.6]], shade); // prettier-ignore
    }
    for (const [x, z] of shrines) shikhara(b, [x, y + 4.6, z], 2.1, 4.8, MARBLE, { copies: 0, shade });
    // the great temple: a porch, two halls with domes, and three towers over the shrines at the back
    b.box([24, 1.5, 38], [0, y, -2.4], MARBLE, { wall: CARVED });
    b.box([21, 7.4, 13], [0, y + 1.5, -13.4], MARBLE, { wall: CARVED });
    for (const [x, w, h] of [[-7.4, 6.2, 12.4], [7.4, 6.2, 12.4], [0, 7.6, 16.4]]) shikhara(b, [x, y + 8.4, -14], w, h, MARBLE, { copies: 1, shade }); // prettier-ignore
    for (const [size, z, high] of [
      [17, 0, 5.6],
      [11, 11.4, 4.8],
    ]) {
      // prettier-ignore
      for (const [px, pz] of [...plot(size, size * 0.8, 0, z), ...plot(size * 0.5, size * 0.8, 0, z), ...plot(size, size * 0.3, 0, z)]) part.column(b, [px, y + 1.5, pz], high, 0.42, MARBLE, 8); // prettier-ignore
      b.box([size + 1.4, 0.9, size * 0.8 + 1.4], [0, y + 1.5 + high, z], shade);
      part.eaves(b, plot(size + 1.4, size * 0.8 + 1.4, 0, z), y + 2.4 + high, MARBLE, { out: 1, drop: 0.5 });
      part.ribbed(b, part.domeLine(size * 0.35, size * 0.27, true), [0, y + 2.4 + high, z], [MARBLE, shade], { ribs: 18 });
      finial(b, [0, y + 2.3 + high + size * 0.27, z], 1.5);
      for (const [px, pz] of plot(size * 0.9, size * 0.7, 0, z))
        dome(b, 1.3, 1.2, [px, y + 2.4 + high, pz], MARBLE, { sides: 12 });
    }
    // the gate house of two floors with balconies
    b.box([12, 5.6, 9], [0, y, 25], MARBLE, { wall: CARVED });
    for (const [up, w] of [
      [y, 13],
      [y + 5.6, 11],
    ]) {
      // prettier-ignore
      for (const [px, pz] of [...plot(w, 6, 0, 29), ...plot(w * 0.45, 6, 0, 29)]) part.column(b, [px, up, pz], 4.6, 0.4, MARBLE, 8);
      b.box([w + 1.4, 1, 8], [0, up + 4.6, 29], shade);
      part.eaves(b, plot(w + 1.4, 8, 0, 29), up + 5.5, MARBLE, { out: 1, drop: 0.5 });
    }
    for (const px of [-4, 4]) part.bulb(b, 1.6, 2.2, [px, y + 11.2, 29], MARBLE, { isLow: true });
    part.bulb(b, 2.3, 3, [0, y + 11.2, 28], MARBLE, { isLow: true });
    part.flight(b, 9, y, [0, 0, 33], shade, { going: 0.4 });
    // the tower of honour, built after the famous one at Chittor
    const gold = [0.55, 0.36, 0.13];
    let up = 0;
    for (const [size, high] of [
      [6.4, 2.4],
      [4.4, 4],
      [4.2, 4],
      [4, 4],
      [3.8, 4],
      [3.6, 3.4],
    ]) {
      // prettier-ignore
      b.box([size, high, size], [-22, up, 42], gold, { wall: ARCHES, bay: size, storey: high });
      up += high;
      b.box([size + 1.3, 0.4, size + 1.3], [-22, up - 0.2, 42], gold);
    }
    chhatri(b, 1.9, 4.4, [-22, up, 42], gold, { kind: 'half' });
  },
};

/** The shaking minarets of Sidi Bashir, 1452: push one and the other trembles too. The mosque itself is gone, one arch still joins them */
const jhulta = {
  ...{ x: 2986, z: -528, angle: Math.PI / 2, room: [64, 52], isClear: true },
  boxes: [
    [-6.4, 0, 5, 5, 21],
    [6.4, 0, 5, 5, 21],
  ],
  trees: scatterTrees([-26, -14, 26, 14], 16, { high: [7, 11], isFree: (x, z) => z < -7 || (z < 2 && Math.abs(x) > 15) }),
  people: crowd([-10, 6, 10, 12], 8),
  make(b) {
    const stone = [0.42, 0.255, 0.155];
    b.box([20, 0.6, 9], [0, 0, 0], stone);
    for (const px of [-6.4, 6.4]) shaft(b, 2.3, 20.8, [px, 0.6, 0], stone, { foot: 0.5, floors: 3 });
    part.portal(b, { wide: 9, high: 10.2, thick: 2.6, open: 6, spring: 4.8, rise: 3.4, at: [0, 0.6, -0.4], colour: stone, trim: PALE, isOpen: true, wall: STONE }); // prettier-ignore
    part.merlons(b, [[-4.5, 0.9], [4.5, 0.9]], 10.8, stone, { high: 1, every: 1, isLine: true }); // prettier-ignore
  },
};

/** The mosque of Rani Sipri, 1514, small and fine like a jewel, with the tomb of the queen before it */
const sipri = {
  ...{ x: 1688, z: 612, angle: -Math.PI / 2, room: [40, 46], isClear: true },
  boxes: [
    [0, -12, 17, 7, 8],
    [0, 8, 11, 11, 9],
  ],
  make(b) {
    level(b, plot(34, 42), 0.3, FLOOR);
    b.box([19, 1, 8.6], [0, 0, -12], SAND);
    b.box([17, 5.4, 0.7], [0, 1, -15.4], SAND, { wall: JALI, bay: 2.8, storey: 5.4 });
    for (const pz of [-8.6, -12]) part.colonnade(b, [-8.2, pz], [8.2, pz], { y: 1, high: 4.4, radius: 0.27, every: 2.7, colour: SAND, sides: 8 }); // prettier-ignore
    b.box([17.4, 1.2, 7.6], [0, 6, -12], SAND, { wall: PANELS, bay: 1.2, storey: 1.2 });
    part.eaves(b, plot(17.4, 7.6, 0, -12), 6.4, PALE, { out: 1.3, every: 1.4 });
    part.merlons(b, plot(17, 7.2, 0, -12), 7.2, SAND, { high: 0.9, every: 0.9 });
    for (const px of [-5.6, 0, 5.6]) lowDome(b, 1.9, [px, 7.2, -12]);
    for (const side of [-1, 1]) shaft(b, 0.85, 15, [side * 9.2, 0, -8.4], SAND, { foot: 0.5, floors: 4 });
    b.box([13, 1, 13], [0, 0, 8], SAND);
    b.box([7.4, 4.4, 7.4], [0, 1, 8], SAND, { wall: JALI, bay: 2.4, storey: 4.4 });
    for (const [px, pz] of [...plot(11, 11, 0, 8), ...plot(3.8, 11, 0, 8), ...plot(11, 3.8, 0, 8)]) part.column(b, [px, 1, pz], 4.2, 0.26, SAND, 8); // prettier-ignore
    b.box([12, 0.7, 12], [0, 5.2, 8], SAND);
    part.eaves(b, plot(12, 12, 0, 8), 5.8, PALE, { out: 1.1 });
    b.box([7, 1.6, 7], [0, 5.9, 8], SAND, { wall: JALI, bay: 1.7, storey: 1.6 });
    lowDome(b, 3.1, [0, 7.5, 8], [0.5, 0.46, 0.36]);
    for (const [px, pz] of plot(9.4, 9.4, 0, 8)) lowDome(b, 1, [px, 5.9, pz], [0.5, 0.46, 0.36]);
  },
};

/** The first temple of the Swaminarayan movement at Kalupur, 1822, of carved and painted teak */
const swaminarayan = {
  ...{ x: 2036, z: -828, angle: Math.PI, room: [112, 104] },
  boxes: [
    [0, 0, 30, 34, 13],
    [-46, 0, 14, 96, 12],
    [46, 0, 14, 96, 12],
    [0, -43, 78, 12, 12],
  ],
  people: crowd([-32, 24, 32, 42], 60),
  make(b) {
    const wood = [0.42, 0.24, 0.08],
      green = [0.05, 0.2, 0.15],
      red = [0.34, 0.06, 0.04],
      cream = [0.58, 0.44, 0.26];
    level(b, plot(80, 88), 0.3, [0.55, 0.53, 0.48]);
    for (const [size, x, z] of [
      [[14, 98], -47, 0],
      [[14, 98], 47, 0],
      [[80, 12], 0, -43],
      [[30, 10], -25, 44],
      [[30, 10], 25, 44],
    ]) {
      // prettier-ignore
      let y = 0;
      for (const high of [4.4, 3.8, 3.6]) {
        b.walls(plot(...size, x, z), y, high, cream, { wall: ARCADE, bay: 3, storey: high }, [0.45, 0.4, 0.33]);
        y += high;
        rim(b, plot(...size, x, z), y - 0.4, [[0, 0], [0.9, 0.1], [0.9, 0.35], [0, 0.5]], wood); // prettier-ignore
      }
    }
    // the gate with its colours
    part.portal(b, { wide: 18, high: 15, thick: 9, open: 7, spring: 6, rise: 3.6, at: [0, 0, 44], colour: [0.55, 0.4, 0.2], trim: red, isOpen: true, kind: 'cusped' }); // prettier-ignore
    for (const px of [-7, 0, 7]) chhatri(b, px ? 1.8 : 2.5, px ? 5 : 6.6, [px, 15, 44], cream, { dome: px ? green : red });
    // the temple: a hall of carved columns on a high floor, five towers in white and gold
    b.box([32, 2, 38], [0, 0, 0], [0.55, 0.52, 0.46], { wall: CARVED });
    b.box([22, 7, 16], [0, 2, -9], cream, { wall: CARVED });
    for (const [px, pz] of [...plot(26, 16, 0, 9), ...plot(9, 16, 0, 9), ...plot(26, 5.4, 0, 9), ...plot(17.5, 16, 0, 9)]) part.column(b, [px, 2, pz], 5.6, 0.48, wood, 8); // prettier-ignore
    b.box([28, 1.4, 34], [0, 7.6, 0], wood, { wall: CARVED });
    part.eaves(b, plot(28, 34), 9, green, { out: 1.4 });
    for (const [px, w, h] of [[-8.6, 6, 11], [8.6, 6, 11], [0, 7.4, 15]]) shikhara(b, [px, 9, -8.6], w, h, [0.62, 0.56, 0.44], { copies: 1, shade: [0.55, 0.36, 0.12] }); // prettier-ignore
    part.ribbed(b, part.domeLine(4.4, 4, true), [0, 9, 9], [red, cream], { ribs: 18 });
    for (const px of [-9, 9]) part.ribbed(b, part.domeLine(3, 3, true), [px, 9, 9], [green, cream], { ribs: 14 });
    for (const px of [-9, 0, 9]) finial(b, [px, px ? 11.9 : 12.9, 9], 1.5);
    part.flight(b, 12, 2, [0, 0, 19], [0.55, 0.52, 0.46], { going: 0.45 });
  },
};

/* Kalupur, the main station: a long house of cream and red, trains from north to south behind it */
const kalupur = {
  ...{ x: 3006, z: -330, angle: Math.PI / 2, room: [210, 40] },
  boxes: [[0, 0, 170, 20, 13]],
  people: crowd([-60, 14, 60, 30], 80),
  make(b) {
    const cream = [0.56, 0.46, 0.32],
      red = [0.3, 0.1, 0.075];
    b.box([170, 11, 20], [0, 0, 0], cream, { wall: NICHES, bay: 4, storey: 5.5 });
    for (const y of [5, 10.5]) b.box([171, 0.7, 21], [0, y, 0], red);
    b.box([171, 0.3, 21], [0, 11.2, 0], [0.42, 0.4, 0.36]);
    for (const px of [-80, 80]) b.box([10, 16, 22], [px, 0, 0], cream, { wall: ARCHES, bay: 5, storey: 5.3 });
    b.box([34, 17, 24], [0, 0, 0], cream, { wall: ARCHES, bay: 5.6, storey: 8.5 });
    b.box([35, 0.9, 25], [0, 17, 0], red);
    b.box([130, 0.5, 9], [0, 4.8, 14], [0.45, 0.46, 0.46]);
    for (let x = -62; x <= 62; x += 8) b.box([0.4, 4.8, 0.4], [x, 0, 17.6], [0.5, 0.5, 0.5]);
  },
};
const kalupurYard = railYard({
  ...{ x: 3121, z: -372, angle: Math.PI / 2, long: 620, platforms: 7, beyond: 70 },
  trains: [[0, -40, 20], [2, 30, 18], [3, -20, 22], [6, 20, 20], [8, 0, 16], [9, 40, 21], [12, -30, 18]], // prettier-ignore
});

export const OLD_CITY = [
  jama,
  founder,
  sidi,
  bhadra,
  teen,
  cityGate(1599, -1717, Math.PI),
  cityGate(2006.1, 626.6, 0),
  cityGate(2645, -294.4, -Math.PI / 2),
  cityGate(2612.7, -1384.6, -2.4, false),
  cityGate(1031.3, 1115.7, 0.35, false),
  hutheesing,
  jhulta,
  sipri,
  swaminarayan,
  kalupur,
  kalupurYard,
];
