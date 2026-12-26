import { level, rim } from '../../../src/engine/city/airport-parts.js';
import { rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { ARCHES, NICHES, PANELS } from '../../../src/engine/city/landmark-builder.js';
import { chhatri } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { seated } from '../../../src/engine/city/statue-parts.js';

/* The Legislative Assembly of 1913, once the town hall. Its front looks to the north-east. Outline from OpenStreetMap, looks after Wikimedia Commons */

const WHITE = [0.63, 0.625, 0.61],
  TRIM = [0.72, 0.715, 0.7],
  SHADE = [0.5, 0.495, 0.48],
  ROOF = [0.42, 0.41, 0.39],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]], // prettier-ignore
  block = (width, depth, x = 0, z = 0) => corners.map(([sx, sz]) => [x + (sx * width) / 2, z + (sz * depth) / 2]);
const FLOOR = 6.4; // metres of a storey

const assembly = {
  ...{ x: 824, z: 2062, angle: -2.274, room: [90, 160] },
  boxes: [[0, 34, 62, 38, 15], [0, -26, 46, 80, 13], [0, 47, 12, 12, 38]], // prettier-ignore
  trees: [
    ...[-1, 1].flatMap((side) => rowOfTrees([side * 13, 59], [side * 31, 59], 4.6, { kind: 'tall', high: 9 })),
    ...scatterTrees([-62, 74, 62, 104], 30, { high: [6, 11], seed: 4, isFree: (x) => Math.abs(x) > 32 }),
    ...scatterTrees([-78, -80, -38, 70], 26, { high: [8, 14], seed: 7 }),
    ...scatterTrees([38, -80, 78, 60], 22, { high: [8, 14], seed: 9 }),
  ],
  make(b) {
    const { x, z, angle } = assembly,
      [cosine, sine] = [Math.cos(angle), Math.sin(angle)],
      turnTo = (px, pz, turn = 0) => b.moveTo(x + px * cosine - pz * sine, z + px * sine + pz * cosine, angle + turn);

    /** Two storeys of round arches with windows behind them, along the x of turnTo */
    const front = (long, bays, at) => {
      const [px, pz, turn] = at;
      turnTo(px, pz, turn);
      for (let i = 0; i < 2; i++) {
        part.arcade(b, { long, high: FLOOR, deep: 1.1, bays, at: [0, 0.8 + i * (FLOOR + 0.5), -0.55], colour: WHITE, trim: TRIM, kind: 'round', share: 0.56, spring: 0.52, rise: 0.17, roof: 0.5, hasEnds: false }); // prettier-ignore
        // bars of the windows, a low railing before each
        for (let k = 0; k < bays; k++) {
          const middle = (k + 0.5) * (long / bays) - long / 2,
            low = 0.8 + i * (FLOOR + 0.5);
          b.box([0.14, FLOOR * 0.64, 0.12], [middle, low, -0.72], TRIM);
          b.box([(long / bays) * 0.56, 0.14, 0.12], [middle, low + FLOOR * 0.5, -0.72], TRIM);
          b.box([(long / bays) * 0.56, 1, 0.16], [middle, low, -0.5], TRIM, { wall: PANELS, bay: 1, storey: 1 });
        }
      }
      part.balustrade(b, [-long / 2, -0.2], [long / 2, -0.2], 1.8 + FLOOR * 2, TRIM, { high: 1.3, every: 1.1 });
    };
    /** A square turret, open on all sides, with a dome */
    const turret = (px, pz, y, wide, high) => {
      for (let side = 0; side < 4; side++) {
        turnTo(px, pz, (side * Math.PI) / 2);
        part.portal(b, { wide, high, thick: 0.6, open: wide * 0.5, spring: high * 0.42, rise: high * 0.26, kind: 'cusped', at: [0, y, wide / 2 - 0.3], colour: WHITE, trim: TRIM, frame: 0.14, isOpen: true }); // prettier-ignore
      }
      turnTo(px, pz);
      part.eaves(b, block(wide, wide), y + high, TRIM, { out: 0.9, drop: 0.25, every: 0.9 });
      level(b, block(wide, wide), y + high + 0.2, ROOF);
      for (let side = 0; side < 4; side++) {
        const [from, to] = [corners[side], corners[(side + 1) % 4]].map((c) => c.map((value) => value * wide * 0.5));
        part.balustrade(b, from, to, y + high + 0.2, TRIM, { high: 0.9, every: 0.8 });
      }
      b.round([[wide * 0.43, 0], [wide * 0.43, 0.9], [wide * 0.46, 1]], [0, y + high + 0.2, 0], WHITE, { sides: 16 }); // prettier-ignore
      part.bulb(b, wide * 0.43, wide * 0.5, [0, y + high + 1.2, 0], WHITE, { isLow: true, sides: 20, finial: wide * 0.34 });
    };

    // the halls behind, then the wide head with its front
    b.box([68, 0.8, 42], [0, 0, 33.4], SHADE);
    b.box([50, 0.8, 84], [0, 0, -26], SHADE);
    b.walls(block(48, 82, 0, -27), 0.8, 12.6, WHITE, { wall: ARCHES, bay: 3.6, storey: 6.3 }, ROOF);
    rim(b, block(48, 82, 0, -27), 12.8, [[0, 0], [0.8, 0.2], [0.8, 0.6], [0.1, 0.8], [0.1, 1.8], [-0.4, 1.8], [-0.4, 0.6]], TRIM); // prettier-ignore
    b.tier([26, 58], [18, 50], 4, [0, 13.4, -30], SHADE, { wall: NICHES, bay: 3, storey: 4 }, ROOF);
    b.walls(block(62.6, 37.6, 0, 33.6), 0.8, 13.4, WHITE, {}, ROOF);
    for (const side of [-1, 1]) {
      front(20.5, 6, [side * 19.5, 53.4, 0]);
      front(34, 9, [side * 32, 34, (-side * Math.PI) / 2]);
      // a tower on each corner of the front
      turnTo(side * 30.4, 51.6);
      b.box([6.4, 15, 6.4], [0, 0.4, 0], WHITE);
      for (const y of [7.4, 14.6]) rim(b, block(6.4, 6.4), y, [[0, 0], [0.5, 0.2], [0.5, 0.6], [0, 0.8]], TRIM); // prettier-ignore
      for (const y of [1.8, 8.6]) part.portal(b, { wide: 3.4, high: 5, thick: 0.4, deep: 0.3, open: 1.9, spring: 2.9, rise: 0.9, kind: 'round', at: [0, y, 3.4], colour: WHITE, trim: TRIM, frame: 0.16, door: false, inside: [0.13, 0.15, 0.17] }); // prettier-ignore
      turret(side * 30.4, 51.6, 15.6, 5.4, 5);
      turret(side * 30.4, 17.6, 14.6, 4.6, 4.2);
      turnTo(0, 0);
      chhatri(b, 1.3, 4.6, [side * 19.4, 15.2, 52.4], WHITE, { dome: TRIM, kind: 'half' });
    }
    // the porch and the great tower above it, in steps
    turnTo(0, 0);
    b.box([19, 15.6, 9], [0, 0.4, 51.4], WHITE);
    rim(b, block(19, 9, 0, 51.4), 15, [[0, 0], [1, 0.3], [1, 0.8], [0.2, 1]], TRIM); // prettier-ignore
    turnTo(0, 58.4);
    part.arcade(b, { long: 13, high: 6.4, deep: 5, bays: 3, at: [0, 0.4, 0], colour: WHITE, trim: TRIM, kind: 'cusped', share: 0.72, spring: 0.52, rise: 0.27, isOpen: true, roof: 0.7 }); // prettier-ignore
    for (const [from, to] of [[[-6.6, 2.6], [6.6, 2.6]], [[-6.6, -2.4], [-6.6, 2.6]], [[6.6, 2.6], [6.6, -2.4]]]) part.balustrade(b, from, to, 7.5, TRIM); // prettier-ignore
    for (const side of [-1, 1]) chhatri(b, 1.1, 3.8, [side * 5.6, 7.5, 1.6], WHITE, { dome: TRIM, kind: 'half' });
    part.flight(b, 13, 0.8, [0, 0, 2.8], SHADE);
    turnTo(0, 56);
    part.portal(b, { wide: 9.4, high: 7.6, thick: 0.6, deep: 0.5, open: 5, spring: 3.4, rise: 1.9, kind: 'cusped', at: [0, 7.6, 0], colour: WHITE, trim: TRIM, frame: 0.3, door: false, inside: [0.3, 0.31, 0.31] }); // prettier-ignore
    for (const side of [-1, 1]) {
      turret(side * 7, 52, 16, 4.8, 6);
      turret(side * 7, 46, 16, 4.8, 6);
    }
    turnTo(0, 49);
    b.box([9.6, 13.4, 9.6], [0, 16, 0], WHITE, {}, ROOF);
    for (let side = 0; side < 4; side++) {
      turnTo(0, 49, (side * Math.PI) / 2);
      part.portal(b, { wide: 6.2, high: 7.6, thick: 0.6, deep: 0.5, open: 3.2, spring: 3.7, rise: 1.9, kind: 'cusped', at: [0, 17.4, 5.1], colour: WHITE, trim: TRIM, frame: 0.22, door: false, inside: [0.14, 0.145, 0.15] }); // prettier-ignore
      part.balustrade(b, [-2.6, 6.2], [2.6, 6.2], 17.4, TRIM);
    }
    turnTo(0, 49);
    rim(b, block(9.6, 9.6), 28.8, [[0, 0], [0.9, 0.4], [0.9, 0.9], [0, 1]], TRIM); // prettier-ignore
    for (let side = 0; side < 4; side++) {
      const [from, to] = [corners[side], corners[(side + 1) % 4]].map((c) => c.map((value) => value * 5));
      part.balustrade(b, from, to, 29.7, TRIM);
    }
    // eight open arches, a balcony on brackets, the dome
    for (let side = 0; side < 8; side++) {
      turnTo(0, 49, (side * Math.PI) / 4);
      part.portal(b, { wide: 3.1, high: 5.2, thick: 0.6, open: 1.7, spring: 2.6, rise: 1.2, kind: 'cusped', at: [0, 29.8, 3.45], colour: WHITE, trim: TRIM, frame: 0.12, isOpen: true }); // prettier-ignore
    }
    turnTo(0, 49);
    b.round([[3.9, 0], [4.2, 0.2], [5.2, 1], [5.2, 1.5], [3, 1.5]], [0, 35, 0], TRIM, { sides: 8 }); // prettier-ignore
    b.round([[5, 0], [5, 1]], [0, 36.5, 0], TRIM, { sides: 8, wall: PANELS, windows: 32 }); // prettier-ignore
    b.round([[3.7, 0], [3.7, 1.5], [3.9, 1.6]], [0, 36.5, 0], WHITE, { sides: 24 }); // prettier-ignore
    part.bulb(b, 3.7, 5, [0, 38.1, 0], WHITE, { sides: 28, finial: 2.8 });

    // Gandhi in bronze before the house
    turnTo(0, 84);
    b.box([16, 0.5, 13], [0, 0, 0], [0.1, 0.1, 0.105]);
    b.box([8.4, 0.9, 6.6], [0, 0.5, 0], [0.15, 0.055, 0.045]);
    b.box([6.6, 2.4, 4.8], [0, 1.4, 0], [0.15, 0.055, 0.045]);
    b.box([5.4, 0.9, 4.2], [0, 3.8, 0], [0.09, 0.085, 0.085]);
    seated(b, [0, 4.7, 0], 5.2, [0.085, 0.078, 0.075]);
  },
};

/** No tree grows where the taxis of the offices stand */
const taxiStand = { x: -8275, z: -3335, angle: -2.138 + Math.PI, room: [30, 8], isClear: true, boxes: [], make() {} };

export const ASSEMBLY = [assembly, taxiStand];
