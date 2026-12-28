import { rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { cable } from '../../../src/engine/city/bridge-model.js';
import { crowd, rowOfTrees } from '../../../src/engine/city/gardens.js';
import {
  ARCHES,
  CARVED,
  CURTAIN,
  HOMES,
  NICHES,
  PANELS,
  PIERS,
  SLATS,
  STONE,
} from '../../../src/engine/city/landmark-builder.js';
import { chhatri, dome, strut } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { finial, jharokha, plot } from '../../../src/engine/city/palace-parts.js';
import OUTLINES from './outlines.json';

/* The capital of the state, built from 1965 on, and the towers of GIFT City. Outlines from OpenStreetMap, looks after photos */

const WHITE = [0.62, 0.62, 0.6],
  CONCRETE = [0.42, 0.41, 0.38],
  PINK = [0.58, 0.34, 0.21],
  ROSE = [0.66, 0.44, 0.3],
  GLASS = [0.045, 0.085, 0.12];
const middleOf = (line) => [0, 1].map((k) => line.reduce((sum, p) => sum + p[k], 0) / line.length);

/** Akshardham, 1992: 6000 tonnes of pink sandstone from Rajasthan, without any steel, 33 metres high, in a garden */
const akshardham = {
  ...{ x: 10525.6, z: -22913.3, angle: Math.PI + 0.178, room: [96, 170], isClear: true },
  boxes: [
    [0, 0, 41, 42, 17],
    [0, 0, 20, 20, 30],
  ],
  people: [
    ...crowd([-24, 32, 24, 74], 100, { isFree: (x, z) => Math.abs(x) > 5 || z < 40 }),
    ...crowd([-5, 26, 5, 30], 6, { y: 2 }),
  ],
  trees: [
    ...[-1, 1].flatMap((side) => rowOfTrees([side * 12, 40], [side * 12, 82], 3.4, { kind: 'bush', high: 2.2 })),
    ...[-1, 1].flatMap((side) => rowOfTrees([side * 40, -30], [side * 40, 80], 9, { kind: 'tall', high: 8 })),
  ],
  make(b) {
    const y = 5.2; // the terrace
    b.walls(plot(47, 46), 0, y, PINK, { wall: CARVED, bay: 3, storey: y }, ROSE);
    part.balustrade(b, [-23, 22.6], [-10, 22.6], y, ROSE);
    part.balustrade(b, [10, 22.6], [23, 22.6], y, ROSE);
    for (const side of [-1, 1]) part.balustrade(b, [side * 23, -22.6], [side * 23, 22.6], y, ROSE);
    part.flight(b, 19, y, [0, 0, 23], ROSE, { going: 0.62, rise: 0.27, splay: 0.06 });
    // the hall, wider in the middle of each side
    for (const [w, d] of [
      [37, 26],
      [26, 37],
      [32, 32],
    ]) {
      // prettier-ignore
      b.walls(plot(w, d), y, 12.2, PINK, { wall: PANELS, bay: 4.4, storey: 6.1 }, ROSE);
      part.eaves(b, plot(w, d), y + 12.2, ROSE, { out: 1.7 });
      part.balustrade(b, [-w / 2, d / 2], [w / 2, d / 2], y + 12.4, ROSE);
      part.balustrade(b, [-w / 2, -d / 2], [w / 2, -d / 2], y + 12.4, ROSE);
      part.balustrade(b, [-w / 2, -d / 2], [-w / 2, d / 2], y + 12.4, ROSE);
      part.balustrade(b, [w / 2, -d / 2], [w / 2, d / 2], y + 12.4, ROSE);
    }
    // porches on all four sides, the one in front deepest
    for (const k of [0, 1, 2, 3]) {
      b.moveTo(10525.6, -22913.3, Math.PI + 0.178 + (k * Math.PI) / 2);
      part.arcade(b, { long: 14, high: 6.6, deep: 3.6, bays: 3, at: [0, y, 19.8], colour: PINK, trim: ROSE, kind: 'cusped', columns: 0.42, roof: 0.6 }); // prettier-ignore
      part.eaves(b, plot(14.6, 4.4, 0, 19.8), y + 7.2, ROSE, { out: 1.2 });
      b.box([11, 1.2, 3], [0, y + 7.2, 19.6], PINK, { wall: CARVED });
      for (const side of [-1, 1]) {
        jharokha(b, { at: [side * 11.4, y + 7.2, 16.1], wide: 3, out: 1.3, high: 3.2, colour: ROSE, trim: PINK });
        chhatri(b, 1, 2.6, [side * 6.6, y + 8.3, 20], ROSE, { kind: 'half', columns: 6 });
        // pavilions on the corners of the roof
        chhatri(b, 2.1, 5.6, [side * 15.6, y + 12.6, 11.4], ROSE, { kind: 'half' });
      }
      // the dome over each porch
      b.box([9, 3, 5], [0, y + 12.4, 14], PINK, { wall: ARCHES, bay: 3, storey: 3 });
      part.ribbed(b, part.domeLine(4, 4, true), [0, y + 15.4, 13], [ROSE, PINK], { ribs: 20 });
      finial(b, [0, y + 19.2, 13], 1.9);
    }
    b.moveTo(10525.6, -22913.3, Math.PI + 0.178);
    for (const [px, pz] of plot(22, 22)) {
      b.box([7, 2.4, 7], [px, y + 12.4, pz], PINK, { wall: ARCHES, bay: 2.3, storey: 2.4 });
      part.ribbed(b, part.domeLine(3.4, 3.6, true), [px, y + 14.8, pz], [ROSE, PINK], { ribs: 18 });
      finial(b, [px, y + 18.2, pz], 1.8);
    }
    // the roof in the middle, a pyramid of steps
    b.box([19, 6, 19], [0, y + 12.4, 0], PINK, { wall: ARCHES, bay: 3.2, storey: 6 });
    part.eaves(b, plot(19, 19), y + 18.4, ROSE, { out: 1.4 });
    for (let k = 0; k < 9; k++) {
      const size = 18.4 * (1 - (k / 9) ** 1.1 * 0.82);
      b.box([size, 0.85, size], [0, y + 18.4 + k * 0.95, 0], ROSE);
      b.box([size * 0.95, 0.12, size * 0.95], [0, y + 19.25 + k * 0.95, 0], PINK);
      if (k < 7) for (const [px, pz] of plot(size * 0.9, size * 0.9)) b.tier([1, 1], [0.1, 0.1], 1.2, [px, y + 19.2 + k * 0.95, pz], PINK); // prettier-ignore
    }
    part.ribbed(b, part.domeLine(1.7, 1.6), [0, y + 26.8, 0], [ROSE, PINK], { ribs: 14 });
    finial(b, [0, y + 28.2, 0], 2.8);
    // the colonnade around the garden
    b.moveTo(10525.6, -22913.3, Math.PI + 0.178);
    for (const side of [-1, 1]) {
      part.colonnade(b, [side * 45, -36], [side * 45, 84], { y: 0.2, high: 4, radius: 0.28, every: 4.6, colour: PINK, sides: 8 });
      b.box([5.4, 0.6, 121], [side * 46.6, 4.6, 24], ROSE);
      b.box([0.5, 4.4, 120], [side * 49, 0.2, 24], PINK, { wall: PANELS, bay: 4.6, storey: 4.4 });
    }
    // the pool with lotus fountains on the way to the stairs
    part.pond(b, plot(7, 34, 0, 58), 0.3, ROSE, { deep: 0.4 });
  },
};

/** The assembly of Gujarat, 1982, cased in stone in 2017 */
const [HOUSE_X, HOUSE_Z] = middleOf(OUTLINES.assembly);
const TURN = -Math.PI / 3; // the axis of the capital runs to the south-east
const assembly = {
  ...{ x: HOUSE_X, z: HOUSE_Z, angle: TURN, room: [170, 190] },
  boxes: [[0, 0, 120, 110, 26]],
  make(b) {
    const stone = [0.44, 0.31, 0.22],
      pale = [0.55, 0.44, 0.33];
    b.moveTo(0, 0);
    b.walls(OUTLINES.assembly, 0, 25, stone, { wall: PANELS, bay: 5, storey: 6.25 }, CONCRETE);
    rim(b, OUTLINES.assembly, 22.4, [[0, 0], [1, 0.4], [1, 3], [0, 3.6]], pale); // prettier-ignore
    rim(b, OUTLINES.assembly, 0, [[0, 0], [1.4, 0], [1.4, 3], [0, 3.4]], pale); // prettier-ignore
    b.moveTo(HOUSE_X, HOUSE_Z, TURN);
    // the round hall that rises from the roof, held by frames of concrete
    b.round([[24, 0], [24, 5], [25, 5.4], [25, 6.4]], [0, 25, 0], pale, { sides: 40, wall: NICHES, windows: 30 }); // prettier-ignore
    b.round([[25, 0], [18, 3.4], [9, 5.4], [0, 6]], [0, 31.4, 0], CONCRETE, { sides: 40 }); // prettier-ignore
    for (let i = 0; i < 12; i++) {
      const turn = (i / 12) * 6.2832,
        [c, s] = [Math.cos(turn), Math.sin(turn)];
      strut(b, [c * 27, 25, s * 27], [c * 27, 34, s * 27], 1, 0.8, CONCRETE, 4);
      strut(b, [c * 27, 34, s * 27], [c * 8, 37.4, s * 8], 0.8, 0.6, CONCRETE, 4);
    }
    // on both long sides a front of glass between columns, and wide stairs
    for (const side of [-1, 1]) {
      b.box([62, 16, 30], [0, 6, side * 76], GLASS, { wall: CURTAIN, bay: 3, storey: 4 });
      for (let i = 0; i <= 12; i++) part.column(b, [-31 + i * 5.2, 6, side * 93.4], 16, 0.7, pale, 12);
      b.box([68, 4, 35], [0, 22, side * 78], pale);
      for (let k = 0; k < 18; k++) b.box([58, 6 - k * 0.33, 0.9], [0, 0, side * (96 + k * 0.9)], [0.48, 0.34, 0.25]);
      b.box([66, 6, 34], [0, 0, side * 79], [0.48, 0.34, 0.25]);
    }
  },
};
/** Swarnim Sankul and the blocks of the secretariat beside it */
const secretariat = {
  ...{ x: 0, z: 0 },
  make(b) {
    const cream = [0.55, 0.47, 0.36],
      red = [0.4, 0.2, 0.13];
    for (const line of OUTLINES.sankul) {
      b.walls(line, 0, 17, cream, { wall: ARCHES, bay: 4.4, storey: 5.7 }, CONCRETE);
      for (const y of [4.4, 16]) rim(b, line, y, [[0, 0], [0.9, 0.2], [0.9, 1], [0, 1.3]], red); // prettier-ignore
      const [x, z] = middleOf(line);
      dome(b, 6, 6, [x, 17, z], cream);
    }
    for (const line of OUTLINES.secretariat) {
      b.walls(line, 0, 33, CONCRETE, { wall: HOMES, bay: 4, storey: 3.7 }, [0.36, 0.35, 0.32]);
      for (let y = 7.2; y < 33; y += 7.4) rim(b, line, y, [[0, 0], [0.7, 0.1], [0.7, 0.6], [0, 0.7]], [0.5, 0.48, 0.44]); // prettier-ignore
      b.walls(line, 33, 1.4, [0.5, 0.48, 0.44], {}, false);
    }
  },
};

/** Mahatma Mandir, 2011: long halls whose white roofs lift like sails, and a bent mast with two wind wheels */
const mahatma = {
  ...{ x: 0, z: 0 },
  boxes: [
    [6430, -23035, 190, 120, 20],
    [6385, -23195, 90, 120, 18],
  ],
  people: crowd([6310, -23140, 6350, -23120], 20),
  make(b) {
    const line = OUTLINES.mahatma;
    b.walls(line, 0, 15, [0.46, 0.45, 0.42], { wall: STONE }, WHITE);
    rim(b, line, 9, [[0, 0], [0.1, 0], [0.1, 3], [0, 3]], GLASS, { wall: SLATS }); // prettier-ignore
    rim(b, line, 14, [[0, 0], [5, 2.2], [5.4, 3], [0, 2.4]], WHITE); // prettier-ignore
    /** A roof that rises towards one corner. from, to: its low edge on the map, deep: metres to the high one */
    const sail = ([ax, az], [bx, bz], [dx, dz], low, high) => {
      const rows = (thick) =>
        Array.from({ length: 9 }, (_, j) =>
          Array.from({ length: 13 }, (_, i) => {
            const [u, v] = [i / 12, j / 8];
            return [ax + (bx - ax) * u + dx * v, low + (high - low) * v ** 1.6 + 3 * u * v - thick, az + (bz - az) * u + dz * v];
          }),
        );
      sheet(b, rows(0), WHITE);
      sheet(b, rows(0).map((row) => row.toReversed()), [0.5, 0.5, 0.49]); // prettier-ignore
      sheet(b, rows(1.1), [0.52, 0.52, 0.5]);
      sheet(b, rows(1.1).map((row) => row.toReversed()), [0.5, 0.5, 0.49]); // prettier-ignore
    };
    sail([6398, -23040], [6534, -22962], [84, 145], 17, 26);
    sail([6300, -23162], [6268, -23056], [102, -60], 16.6, 22);
    sail([6331, -23212], [6371, -23280], [100, 30], 16.6, 23);
    // the mast: two legs of concrete that lean, cables to the road behind it
    const [mx, mz] = [6290, -23205],
      lean = [16, 6];
    for (const side of [-1, 1]) {
      const [ox, oz] = [side * 4.2, side * -7];
      strut(b, [mx + ox * 1.7, 0, mz + oz * 1.7], [mx + ox * 0.5 + lean[0], 56 + side * 3, mz + oz * 0.5 + lean[1]], 3.2, 1.5, CONCRETE, 4); // prettier-ignore
      const [hx, hy, hz] = [mx + ox * 0.5 + lean[0], 58.4 + side * 3, mz + oz * 0.5 + lean[1]];
      b.box([2.4, 1.6, 1.6], [hx, hy, hz], WHITE);
      for (let k = 0; k < 3; k++) {
        const turn = 0.5 + side * 0.4 + (k * 2 * Math.PI) / 3;
        strut(
          b,
          [hx - 1.6, hy + 0.8, hz],
          [hx - 1.6, hy + 0.8 + Math.sin(turn) * 9, hz + Math.cos(turn) * 9],
          0.45,
          0.14,
          WHITE,
          5,
        );
      }
      for (let k = 0; k < 7; k++) cable(b, [mx + ox * 0.6 + lean[0] * 0.9, 50 - k * 4, mz + oz * 0.6 + lean[1] * 0.9], [mx - 34 - k * 7, 1, mz + side * 8 - k * 5], [0.6, 0.6, 0.6], 0.1); // prettier-ignore
    }
    for (const y of [16, 28, 40]) strut(b, [mx - 5 + y * 0.28, y, mz + 8], [mx + 5 + y * 0.28, y, mz - 7], 1, 1, CONCRETE, 4);
  },
};
/** Dandi Kutir, 2015: a museum in a heap of salt, 41 metres high, for the march of 1930 */
const dandi = {
  ...{ x: 6129, z: -23290, angle: 0, room: [100, 100], isClear: true },
  boxes: [[0, 0, 60, 60, 26]],
  people: crowd([46, -20, 60, 40], 20),
  make(b) {
    const salt = [0.68, 0.68, 0.66];
    b.round([[44.6, 0], [42, 1.4], [33, 11.5], [22, 23.6], [12, 33.6], [5, 39.2], [1.8, 40.8], [0, 41]], [0, 0, 0], salt, { sides: 56 }); // prettier-ignore
    b.box([14, 7, 12], [38, 0, 6], GLASS, { wall: CURTAIN, bay: 2.4, storey: 3.5 });
    b.box([17, 0.9, 15], [38.6, 7, 6], WHITE);
    b.moveTo(0, 0);
  },
};

/** The station of the capital with a hotel of three petals above its tracks, 2021 */
const [LEELA_X, LEELA_Z] = middleOf(OUTLINES.leela);
const leela = {
  ...{ x: LEELA_X, z: LEELA_Z, angle: 0, room: [150, 150] },
  boxes: [[0, 0, 60, 60, 66]],
  make(b) {
    b.moveTo(0, 0);
    const base = [[5833.6, -23411], [5880.1, -23490.1], [5996.1, -23422.8], [5949.6, -23343.7]]; // prettier-ignore
    b.walls(base, 0, 20, [0.5, 0.48, 0.44], { wall: PIERS, bay: 7, storey: 20 }, [0.38, 0.4, 0.34]);
    rim(b, base, 18.6, [[0, 0], [3, 0.6], [3, 1.6], [0, 2]], WHITE); // prettier-ignore
    b.walls(OUTLINES.leela, 20, 44, WHITE, { wall: HOMES, bay: 4, storey: 4 }, CONCRETE);
    for (let y = 24; y < 64; y += 4) rim(b, OUTLINES.leela, y, [[0, 0], [1.1, 0.1], [1.1, 0.6], [0, 0.7]], WHITE); // prettier-ignore
    b.walls(OUTLINES.leela, 64, 5, GLASS, { wall: CURTAIN, bay: 2.5, storey: 5 }, WHITE);
    rim(b, OUTLINES.leela, 68, [[0, 0], [2.6, 0.5], [2.6, 1.4], [0, 1.8]], WHITE); // prettier-ignore
    // the hall over the platforms, a vault of steel
    b.moveTo(5885, -23340, -0.523);
    b.vault([106, 70, 15], [0, 8, 0], [0.55, 0.56, 0.56], { wall: SLATS });
    for (let i = 0; i < 9; i++) for (const side of [-1, 1]) b.box([1, 8, 1], [-52 + i * 13, 0, side * 34.4], CONCRETE);
  },
};

/** The two towers with which GIFT City began: 29 floors of blue glass between fins of white */
const giftTower = (x, z, wide, deep, angle) => ({
  ...{ x, z, angle, room: [wide + 14, deep + 14] },
  boxes: [[0, 0, wide, deep, 120]],
  make(b) {
    b.box([wide + 6, 9, deep + 6], [0, 0, 0], [0.5, 0.48, 0.45], { wall: PIERS, bay: 5, storey: 9 });
    b.box([wide, 108, deep], [0, 9, 0], GLASS, { wall: CURTAIN, bay: 2.2, storey: 3.8 });
    for (const side of [-1, 1]) {
      for (const share of [-0.5, -0.17, 0.17, 0.5]) b.box([2.4, 113, 1.2], [wide * share, 9, (side * deep) / 2], WHITE);
      b.box([1.4, 116, deep * 0.44], [(side * wide) / 2, 9, 0], [0.5, 0.47, 0.42], { wall: HOMES, bay: 3, storey: 3.8 });
      // the crown is a comb of fins
      for (let i = 0; i <= 12; i++) b.box([0.7, 7, 1], [(i / 12 - 0.5) * wide * 0.96, 117, (side * deep) / 2 - side], WHITE);
    }
    for (const y of [45, 81]) b.box([wide + 0.8, 3, deep + 0.8], [0, y, 0], [0.2, 0.24, 0.27], { wall: SLATS });
    b.box([wide * 0.5, 7, deep * 0.5], [0, 117, 0], [0.4, 0.4, 0.4], { wall: SLATS });
  },
});
const officeBlock = (x, z, wide, deep, angle, high, colour, wall) => ({
  ...{ x, z, angle, room: [wide + 6, deep + 6] },
  boxes: [[0, 0, wide, deep, high]],
  make(b) {
    b.box([wide + 3, 7, deep + 3], [0, 0, 0], WHITE, { wall: PIERS, bay: 5, storey: 7 });
    b.box([wide, high - 7, deep], [0, 7, 0], colour, { wall, bay: 3, storey: 3.8 });
    for (let y = 7 + 15.2; y < high; y += 15.2) b.box([wide + 0.8, 0.9, deep + 0.8], [0, y, 0], WHITE);
    b.box([wide + 1, 1.6, deep + 1], [0, high, 0], WHITE);
    b.box([wide * 0.3, 5, deep * 0.4], [0, high + 1, 0], CONCRETE, { wall: SLATS });
  },
});

export const CAPITAL = [
  akshardham,
  assembly,
  secretariat,
  mahatma,
  dandi,
  leela,
  giftTower(11148.5, -15749.7, 65, 44, -0.241),
  giftTower(11230.5, -15741.4, 65, 38.5, 1.302),
  officeBlock(115, -70, 69, 33, 1.57, 76, [0.42, 0.42, 0.4], HOMES), // Sakar II at Ellis Bridge
  officeBlock(11027, -15587.6, 56.6, 33.7, -0.244, 64, GLASS, CURTAIN),
  officeBlock(11239.6, -15538.4, 68.7, 26.2, -0.251, 56, [0.5, 0.46, 0.4], HOMES),
  officeBlock(11379.5, -15452.3, 53.4, 37.8, 1.302, 88, [0.06, 0.1, 0.12], CURTAIN),
];
