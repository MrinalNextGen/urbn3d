import { level, rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { cable } from '../../../src/engine/city/bridge-model.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { CURTAIN, GLOW, NICHES, PANELS, PLAIN, SLATS, STONE } from '../../../src/engine/city/landmark-builder.js';
import { dome, floodlights, stadium, strut } from '../../../src/engine/city/landmark-parts.js';
import { plot } from '../../../src/engine/city/palace-parts.js';
import { railYard } from '../../../src/engine/city/rail-yard.js';
import OUTLINES from './outlines.json';

/* Stadiums, the Maidan with its trams and its fort, and the new city in the east. Outlines from OpenStreetMap, looks after photos */

const WHITE = [0.62, 0.62, 0.6],
  GREY = [0.42, 0.42, 0.41],
  BRICK = [0.33, 0.13, 0.09],
  GLASS = [0.045, 0.075, 0.09],
  STEEL = [0.5, 0.52, 0.53];
const circle = (radius, up, count = 72) =>
  Array.from({ length: count + 1 }, (_, i) => [
    Math.cos((i / count) * 2 * Math.PI) * radius,
    up,
    Math.sin((i / count) * 2 * Math.PI) * radius,
  ]);

const eden = {
  ...{ x: -2119, z: 886, angle: 0.36, room: [260, 256], isClear: true },
  boxes: [
    [-108, 0, 24, 170, 24],
    [108, 0, 24, 170, 24],
    [0, -106, 170, 24, 24],
    [0, 106, 170, 24, 24],
  ],
  trees: rowOfTrees([-120, -146], [120, -146], 14, { high: 12 }),
  make(b) {
    stadium(b, {
      ...{ field: [146, 146], outside: [246, 242], height: 23, tiers: 2 },
      seats: [
        [0.07, 0.13, 0.3],
        [0.32, 0.06, 0.05],
        [0.45, 0.34, 0.1],
        [0.1, 0.23, 0.12],
      ],
      colour: [0.55, 0.54, 0.5],
      roof: { colour: [0.6, 0.61, 0.62], reach: 0.3, rise: 7, parts: [[0, 0.2], [0.28, 0.47], [0.53, 0.72], [0.79, 1]] }, // prettier-ignore
      pitch: [0.42, 0.33, 0.2],
    });
    floodlights(b, [246, 242], 62);
  },
};
const saltLake = {
  ...{ x: 4638.6, z: 386.8, angle: 0.116, room: [250, 318], isClear: true },
  boxes: [
    [-104, 0, 26, 230, 30],
    [104, 0, 26, 230, 30],
    [0, -138, 170, 26, 30],
    [0, 138, 170, 26, 30],
  ],
  people: crowd([-60, 160, 60, 176], 40),
  make(b) {
    stadium(b, {
      ...{ field: [142, 210], outside: [236, 304], height: 28, tiers: 3 },
      seats: [
        [0.05, 0.16, 0.4],
        [0.5, 0.5, 0.49],
      ],
      roof: { colour: [0.6, 0.61, 0.62], reach: 0.26, rise: 8 },
      grass: [0.07, 0.19, 0.035],
    });
    // the running track around the pitch
    const at = (share) => Array.from({ length: 65 }, (_, i) => [Math.cos((i / 64) * 6.2832) * 71 * share, 0.46, Math.sin((i / 64) * 6.2832) * 105 * share]); // prettier-ignore
    const [inner, outer] = [0.84, 0.97].map(at);
    for (let i = 0; i < 64; i++) b.quad([inner[i], inner[i + 1], outer[i + 1], outer[i]].toReversed(), [0.36, 0.09, 0.06]);
    b.walls(plot(68, 105), 0.4, 0.06, [0.6, 0.6, 0.58], {}, false);
  },
};
const netaji = {
  ...{ x: -2314, z: 725, angle: 0.36, room: [104, 104] },
  boxes: [[0, 0, 80, 80, 22]],
  make(b) {
    b.round([[46, 0], [46, 11], [47.6, 11.4], [47.6, 14], [46, 14.4]], [0, 0, 0], [0.5, 0.46, 0.4], { sides: 48, wall: NICHES, windows: 48 }); // prettier-ignore
    b.round([[47, 14.2], [38, 18.6], [24, 21.8], [9, 23.4], [8, 25], [0, 25.6]], [0, 0, 0], [0.5, 0.53, 0.55], { sides: 48 }); // prettier-ignore
    for (let i = 0; i < 24; i++) {
      const at = (i / 24) * 6.2832,
        [c, s] = [Math.cos(at), Math.sin(at)];
      strut(b, [c * 48, 0, s * 48], [c * 47.4, 15, s * 47.4], 0.7, 0.5, WHITE, 4);
      strut(b, [c * 47.4, 14.6, s * 47.4], [c * 9, 23.8, s * 9], 0.35, 0.3, WHITE, 4);
    }
  },
};

/** The 42 on Chowringhee, 2019: 65 floors of glass in a white frame, two floors to a box */
const fortyTwo = {
  ...{ x: -1455, z: 2682, angle: 0.93, room: [56, 56] },
  boxes: [[0, 0, 24, 30, 200]],
  make(b) {
    const [wide, deep, floor, foot] = [24, 32, 7.8, 17],
      top = foot + floor * 32;
    b.box([40, foot, 44], [0, 0, 0], WHITE, { wall: PANELS, bay: 5, storey: 8.5 });
    b.box([wide, top - foot, deep], [0, foot, 0], GLASS, { wall: CURTAIN, bay: 2.6, storey: 3.9 });
    for (const [px, pz] of plot(wide, deep)) b.box([1.5, top - foot + 7, 1.5], [px, foot, pz], WHITE);
    for (const side of [-1, 1]) {
      for (const share of [-0.18, 0.18]) b.box([0.9, top - foot, 0.9], [wide * share, foot, (side * deep) / 2], WHITE);
      for (const share of [-0.25, 0, 0.25]) b.box([0.9, top - foot, 0.9], [(side * wide) / 2, foot, deep * share], WHITE);
    }
    for (let i = 0; i <= 32; i++) b.box([wide + 1.3, 0.75, deep + 1.3], [0, foot + i * floor - 0.4, 0], WHITE);
    b.box([wide * 0.6, 6, deep * 0.6], [0, top, 0], GREY, { wall: SLATS });
    for (const side of [-1, 1]) {
      b.box([wide + 1.4, 0.9, 1.2], [0, top + 6, (side * deep) / 2], WHITE);
      b.box([1.2, 0.9, deep + 1.4], [(side * wide) / 2, top + 6, 0], WHITE);
    }
  },
};
/** The dark office tower beside it */
const chatterjee = {
  ...{ x: -1396, z: 2432, angle: 0.13, room: [44, 40] },
  boxes: [[0, 0, 34, 26, 90]],
  make(b) {
    b.box([34, 88, 26], [0, 0, 0], [0.09, 0.075, 0.065], { wall: CURTAIN, bay: 1.7, storey: 3.7 });
    b.box([35, 5, 27], [0, 88, 0], [0.42, 0.36, 0.28]);
    b.box([36, 5, 28], [0, 0, 0], [0.42, 0.36, 0.28], { wall: PANELS, bay: 4, storey: 5 });
  },
};

/** Biswa Bangla Gate, 2019: a ring of glass at 25 metres, held by two arches that cross above it */
const gate = {
  ...{ x: 11097, z: -668, angle: 0.4, room: [70, 70], isClear: true },
  boxes: [
    [0, 29, 60, 6, 30],
    [0, -29, 60, 6, 30],
    [29, 0, 6, 60, 30],
    [-29, 0, 6, 60, 30],
  ],
  make(b) {
    const [low, high] = [24, 29.5];
    // the ring: white below, green glass outside and inside, a flat white roof
    const rows = [[26.4, low], [28.8, low - 1.4], [32, low]]; // prettier-ignore
    sheet(b, rows.map(([r, y]) => circle(r, y)), WHITE); // prettier-ignore
    const glass = [0.03, 0.17, 0.14];
    for (let i = 0; i < 72; i++) {
      const [out, up, inn, over] = [circle(32, low), circle(32.8, high), circle(26.4, low), circle(26, high)];
      b.quad([out[i + 1], out[i], up[i], up[i + 1]], glass, { wall: i % 2 ? CURTAIN : GLOW, across: 1, up: 1 });
      b.quad([inn[i], inn[i + 1], over[i + 1], over[i]], glass, { wall: CURTAIN, across: 1, up: 1 });
      b.quad([up[i + 1], up[i], over[i], over[i + 1]].toReversed(), WHITE);
      if (i % 3 == 0) strut(b, out[i], up[(i + 3) % 72], 0.18, 0.18, WHITE, 4);
      strut(b, up[i], up[i + 1], 0.42, 0.42, WHITE, 4);
      strut(b, out[i], out[i + 1], 0.42, 0.42, WHITE, 4);
    }
    // the arches, thinner towards the top
    const HIGH = 52;
    for (const turn of [0.785, 2.356]) {
      const [c, s] = [Math.cos(turn), Math.sin(turn)],
        at = (u) => [c * 40 * u, HIGH * (1 - Math.abs(u) ** 2.5), s * 40 * u],
        thick = (u) => 0.9 + 1.9 * Math.abs(u);
      const COUNT = 26;
      for (let i = 0; i < COUNT; i++) {
        const [u, w] = [i, i + 1].map((k) => (k / COUNT) * 2 - 1);
        strut(b, at(u), at(w), thick(u), thick(w), WHITE, 8);
      }
      for (const side of [-1, 1]) {
        b.box([7, 1.6, 7], [c * 40 * side, 0, s * 40 * side], GREY);
        for (const u of [0.18, 0.4, 0.6])
          cable(b, at(u * side), [c * 29.4 * side, high + 0.2, s * 29.4 * side], [0.6, 0.6, 0.6], 0.09);
      }
    }
    // the lifts
    b.box([5, 27, 5], [-37, 0, 4], glass, { wall: CURTAIN, bay: 2.5, storey: 3.4 });
    b.box([6, 1, 6], [-37, 27, 4], WHITE);
    b.box([8, 3.6, 3], [-33.4, 23.6, 3], glass, { wall: CURTAIN, bay: 2, storey: 3.6 });
  },
};

/** Science City: the great dome of the hall, the round theatre and the cable car */
const scienceCity = {
  ...{ x: 3229, z: 3515, angle: 0 },
  boxes: [
    [0, 0, 58, 58, 26],
    [164, 96, 46, 62, 14],
    [164, 45, 28, 28, 24],
  ],
  people: [...crowd([-30, 60, 90, 130], 70), ...crowd([50, -20, 120, 20], 40, { seed: 3 })],
  trees: scatterTrees([60, -50, 140, 190], 46, { high: [5, 9] }),
  make(b) {
    const tan = [0.44, 0.31, 0.19];
    // tiles in rings of slightly different browns
    const line = [[1, 0], [0.995, 0.12], [0.97, 0.26], [0.92, 0.41], [0.84, 0.56], [0.72, 0.7], [0.57, 0.82], [0.4, 0.91], [0.21, 0.975], [0, 1]].map(([r, h]) => [r * 36.5, h * 31 + 3]); // prettier-ignore
    b.round(
      [
        [40, 0],
        [40, 1.6],
        [37.4, 3.2],
      ],
      [0, 0, 0],
      [0.5, 0.49, 0.46],
      { sides: 48 },
    );
    b.round(
      [
        [38.4, 1.4],
        [37.6, 3.4],
      ],
      [0, 0, 0],
      [0.12, 0.12, 0.12],
      { sides: 48, wall: PANELS, windows: 48 },
    );
    for (let k = 1; k < line.length; k++) b.round([line[k - 1], line[k]], [0, 0, 0], tan.map((v) => v * (k % 2 ? 1 : 0.92)), { sides: 48, wall: STONE }); // prettier-ignore
    strut(b, [0, 33, 0], [0, 46, 0], 0.35, 0.12, STEEL, 6);
    // the smaller halls that lean on it
    for (const [px, pz, r, h] of [[31, 28, 22, 17], [28, -29, 17, 13]]) dome(b, r, h, [px, 0, pz], tan.map((v) => v * 0.95), { sides: 32 }); // prettier-ignore
    b.box([22, 5, 14], [-8, 0, -42], [0.5, 0.48, 0.44], { wall: PANELS, bay: 3, storey: 5 });
    // the halls to the east from the map
    b.moveTo(0, 0);
    b.walls(OUTLINES.scienceHall, 0, 13, [0.5, 0.42, 0.33], { wall: NICHES, bay: 5, storey: 6.5 }, [0.4, 0.38, 0.35]);
    rim(b, OUTLINES.scienceHall, 12.4, [[0, 0], [0.8, 0.2], [0.8, 1], [0, 1.2]], WHITE); // prettier-ignore
    b.walls(OUTLINES.scienceLong, 0, 9, WHITE, { wall: NICHES, bay: 4.4, storey: 4.5 }, [0.42, 0.42, 0.4]);
    b.round(
      [
        [16.4, 0],
        [16.4, 9],
        [17, 9.4],
        [16.2, 10.4],
      ],
      [3393, 0, 3560],
      [0.5, 0.5, 0.5],
      { sides: 36 },
    );
    dome(b, 16.2, 13.6, [3393, 10, 3560], [0.36, 0.38, 0.4], { sides: 36 });
    // the round theatre of the evolution park
    b.round(
      [
        [24, 0],
        [24, 8],
        [24.8, 8.3],
        [24.8, 9.4],
        [0, 13],
      ],
      [3294, 0, 3722],
      [0.5, 0.34, 0.22],
      { sides: 36, wall: NICHES, windows: 24 },
    );
    // the cable car over the garden
    const posts = [[3170, 3640], [3250, 3600], [3330, 3565], [3440, 3500]]; // prettier-ignore
    posts.forEach(([px, pz], i) => {
      b.round(
        [
          [1, 0],
          [0.5, 18],
        ],
        [px, 0, pz],
        [0.5, 0.33, 0.05],
        { sides: 10 },
      );
      b.box([1.2, 0.7, 7], [px, 17.6, pz], [0.5, 0.33, 0.05]);
      const next = posts[i + 1];
      if (!next) return;
      for (const side of [-3, 3]) {
        cable(b, [px, 18, pz + side], [next[0], 18, next[1] + side], [0.1, 0.1, 0.1], 0.06);
        const mid = [(px + next[0]) / 2, (pz + next[1]) / 2 + side];
        b.box([1.8, 2, 1.6], [mid[0], 14.6, mid[1]], [[0.5, 0.06, 0.05], [0.06, 0.2, 0.5], [0.6, 0.42, 0.04]][i % 3], { wall: PANELS, bay: 0.9, storey: 2 }); // prettier-ignore
        b.box([0.1, 1.5, 0.1], [mid[0], 16.5, mid[1]], [0.1, 0.1, 0.1]);
      }
    });
  },
};

/* The trams of Calcutta, the last in India: light blue, two cars, on their rails across the Maidan to Esplanade */
const TRAM = [0.13, 0.36, 0.55];
const makeTram = (b, x, z, angle, paint = TRAM) => {
  b.moveTo(x, z, angle);
  const cream = [0.55, 0.5, 0.38],
    dark = [0.05, 0.05, 0.05],
    glass = [0.04, 0.05, 0.055];
  for (const [mid, long] of [
    [4.4, 8.2],
    [-4.5, 8.2],
  ]) {
    b.box([long * 0.7, 0.5, 1.7], [mid, 0.25, 0], dark);
    b.box([long, 1.15, 2.2], [mid, 0.72, 0], paint);
    b.box([long, 0.12, 2.24], [mid, 1.1, 0], cream);
    b.box([long - 0.16, 0.9, 2.08], [mid, 1.87, 0], glass);
    for (let k = 0; k <= 8; k++) for (const side of [-1, 1]) b.box([0.12, 0.9, 0.08], [mid - long / 2 + 0.1 + (k * (long - 0.2)) / 8, 1.87, side * 1.05], paint); // prettier-ignore
    for (const end of [-1, 1]) for (const side of [-0.95, 0, 0.95]) b.box([0.08, 0.9, 0.16], [mid + end * (long / 2 - 0.04), 1.87, side], paint); // prettier-ignore
    b.box([long + 0.1, 0.32, 2.26], [mid, 2.77, 0], paint);
    b.box([long - 0.4, 0.22, 1.8], [mid, 3.09, 0], [0.4, 0.42, 0.42]);
  }
  b.box([1.6, 0.4, 1.2], [4.4, 3.3, 0], [0.4, 0.42, 0.42]);
  strut(b, [4.2, 3.6, 0], [0.4, 5.5, 0], 0.05, 0.03, dark, 4);
  b.box([0.06, 0.34, 1.2], [8.54, 2.8, 0], cream, { wall: GLOW });
  for (const side of [-0.7, 0.7]) b.box([0.08, 0.24, 0.24], [8.54, 1.1, side], [0.9, 0.85, 0.7], { wall: GLOW });
};
/** Where one is that has gone `away` metres along a line, and which way it looks */
const along = (line, away) => {
  let left = away;
  for (let i = 1; i < line.length; i++) {
    const [ax, az] = line[i - 1],
      [bx, bz] = line[i],
      long = Math.hypot(bx - ax, bz - az);
    if (left <= long) return [ax + ((bx - ax) * left) / long, az + ((bz - az) * left) / long, Math.atan2(bz - az, bx - ax)];
    left -= long;
  }
  const [end, last] = [line.at(-2), line.at(-1)];
  return [...last, Math.atan2(last[1] - end[1], last[0] - end[0])];
};
const trams = {
  ...{ x: 0, z: 0 },
  make(b) {
    const [out, home, loop] = OUTLINES.trams;
    for (const line of [out, home, loop])
      for (let i = 1; i < line.length; i++) {
        const [ax, az] = line[i - 1],
          [bx, bz] = line[i],
          long = Math.hypot(bx - ax, bz - az);
        if (long < 0.5) continue;
        const [nx, nz] = [-(bz - az) / long, (bx - ax) / long];
        for (const aside of [-0.72, 0.72]) {
          const [ox, oz, w] = [nx * aside, nz * aside, 0.07];
          b.quad([[ax + ox - nx * w, 0.27, az + oz - nz * w], [ax + ox + nx * w, 0.27, az + oz + nz * w], [bx + ox + nx * w, 0.27, bz + oz + nz * w], [bx + ox - nx * w, 0.27, bz + oz - nz * w]], [0.2, 0.19, 0.18], { wall: PLAIN }); // prettier-ignore
        }
      }
    for (const [line, away, paint] of [
      [out, 700],
      [out, 1500, [0.5, 0.5, 0.46]],
      [out, 2240],
      [home, 1100],
      [home, 1900, [0.45, 0.07, 0.05]],
      [loop, 26],
      [loop, 76, [0.08, 0.3, 0.2]],
      [loop, 118],
    ])
      makeTram(b, ...along(line, away), paint);
  },
};

/** Fort William, 1781, now Vijay Durg: walls in the shape of a star, low behind a dry moat */
const fort = {
  ...{ x: 0, z: 0 },
  make(b) {
    const line = OUTLINES.fort,
      area = line.reduce((sum, [x, z], i) => sum + x * line[(i + 1) % line.length][1] - line[(i + 1) % line.length][0] * z, 0),
      ring = area > 0 ? line : line.toReversed();
    rim(b, ring, 0, [[0, 0], [-1.6, 5.4], [-1.6, 6.2]], BRICK, { wall: STONE }); // prettier-ignore
    rim(b, ring, 0, [[-1.6, 6.2], [-7, 5.6], [-19, 0.2]], [0.1, 0.17, 0.05]); // prettier-ignore
  },
};

/* Sealdah, the busiest station of the suburbs: its front to the west and two bundles of platforms */
const sealdah = {
  ...{ x: 704, z: 500, angle: 1.105, room: [190, 60] },
  boxes: [[0, -8, 150, 24, 17]],
  people: crowd([-60, 16, 60, 32], 80),
  make(b) {
    const cream = [0.58, 0.5, 0.38],
      red = [0.28, 0.1, 0.075];
    b.box([150, 14, 24], [0, 0, -8], cream, { wall: NICHES, bay: 4.2, storey: 4.7 });
    for (const y of [4.4, 9.1, 13.6]) b.box([151, 0.7, 25], [0, y, -8], red);
    b.box([44, 19, 27], [0, 0, -8], cream, { wall: PANELS, bay: 4.4, storey: 6.3 });
    b.box([46, 1.2, 29], [0, 19, -8], red);
    b.box([149, 0.3, 23], [0, 14.2, -8], [0.42, 0.4, 0.37]);
    b.box([120, 0.6, 9], [0, 4.6, 8], [0.4, 0.42, 0.43]);
    for (let x = -56; x <= 56; x += 8) b.box([0.5, 4.6, 0.5], [x, 0, 11.6], WHITE);
    b.box([26, 2.4, 0.4], [0, 14.6, 5.7], [0.7, 0.66, 0.5], { wall: GLOW });
  },
};
const sealdahYard = railYard({
  ...{ x: 970, z: 396, angle: -0.466, long: 440, platforms: 7, beyond: 60 },
  trains: [[1, -20, 13], [3, 10, 12], [4, -30, 14], [8, 0, 13], [10, 20, 12], [13, -10, 14]], // prettier-ignore
});

/* Boats on the Hooghly: the ferries to Howrah, long wooden boats, and lighters at anchor */
const boat = (b, x, z, angle, long, wide, hull, cabin) => {
  b.moveTo(x, z, angle);
  const side = (y, grow) => [[-0.5, 0.3], [-0.42, 0.46], [0.2, 0.5], [0.4, 0.34], [0.54, 0]].map(([u, v]) => [u * long * grow, y, v * wide * grow]); // prettier-ignore
  const [low, up] = [side(0.05, 0.92), side(wide * 0.3, 1)];
  for (let i = 1; i < 5; i++)
    for (const way of [1, -1]) {
      const at = ([px, y, pz]) => [px, y, pz * way],
        ring = [at(low[i - 1]), at(low[i]), at(up[i]), at(up[i - 1])];
      b.quad(way > 0 ? ring : ring.toReversed(), hull);
    }
  const deckLine = [...up.map(([px, , pz]) => [px, pz]), ...up.toReversed().slice(1).map(([px, , pz]) => [px, -pz])]; // prettier-ignore
  level(b, deckLine.toReversed(), wide * 0.26, [0.3, 0.2, 0.12]);
  b.box([wide * 0.1, wide * 0.3, wide * 0.6], [-long * 0.49, 0.05, 0], hull);
  cabin?.(long, wide);
};
const boats = {
  ...{ x: 0, z: 0 },
  make(b) {
    const ferry = (long, wide) => {
      const y = wide * 0.27;
      b.box([long * 0.62, 2.3, wide * 0.72], [-long * 0.06, y, 0], [0.6, 0.6, 0.58], { wall: PANELS, bay: 1.4, storey: 2.3 });
      b.box([long * 0.72, 0.2, wide * 0.86], [-long * 0.05, y + 2.3, 0], [0.12, 0.32, 0.5]);
      b.box([2.8, 2, 2.4], [long * 0.16, y + 2.5, 0], [0.6, 0.6, 0.58], { wall: PANELS, bay: 1.2, storey: 2 });
    };
    const hut = (long, wide) => {
      const y = wide * 0.26,
        half = wide * 0.4;
      for (let i = 0; i < 6; i++) {
        const [p, q] = [i, i + 1].map((k) => (k / 6) * Math.PI);
        b.quad([[-long * 0.3, y + Math.sin(p) * 1.5, Math.cos(p) * half], [long * 0.06, y + Math.sin(p) * 1.5, Math.cos(p) * half], [long * 0.06, y + Math.sin(q) * 1.5, Math.cos(q) * half], [-long * 0.3, y + Math.sin(q) * 1.5, Math.cos(q) * half]], [0.33, 0.24, 0.13]); // prettier-ignore
      }
    };
    for (const [x, z, angle] of [[-1880, -1180, 1.9], [-1990, -640, -1.2], [-2180, -90, 1.8], [-2380, 420, -1.3], [-950, -7300, 1.4], [-3150, 1560, 2.5]]) boat(b, x, z, angle, 24, 6, [0.08, 0.2, 0.32], ferry); // prettier-ignore
    for (const [x, z, angle] of [[-1760, -1290, 1.5], [-1960, -900, 2], [-2120, -350, 1.6], [-2500, 700, 2.1], [-2730, 1100, 2.3], [-3330, 1740, 2.6], [-3420, 1620, 2.4], [-790, -9110, 1.4], [-820, -9020, 1.7], [-1000, -8500, 1.4], [-900, -6650, 1.5]]) boat(b, x, z, angle, 12, 2.6, [0.06, 0.045, 0.035], hut); // prettier-ignore
    for (const [x, z, angle] of [[-2650, 820, 2.2], [-2900, 1240, 2.35], [-3700, 1960, 2.7]]) boat(b, x, z, angle, 46, 10, [0.2, 0.07, 0.04], (long, wide) => { // prettier-ignore
      b.box([long * 0.5, 1.4, wide * 0.7], [0, wide * 0.27, 0], [0.24, 0.14, 0.09]);
      b.box([6, 4.4, wide * 0.6], [-long * 0.36, wide * 0.27, 0], WHITE, { wall: PANELS, bay: 1.6, storey: 2.2 });
    }); // prettier-ignore
  },
};

export const NEW_CITY = [
  eden,
  saltLake,
  netaji,
  fortyTwo,
  chatterjee,
  gate,
  scienceCity,
  { x: 3229, z: 3520, angle: 0, room: [120, 130], make() {} },
  { x: 3393, z: 3590, angle: 0, room: [60, 130], make() {} },
  { x: 3328, z: 3431, angle: 0, room: [136, 28], make() {} },
  { x: 3297, z: 3724, angle: 0, room: [50, 76], make() {} },
  trams,
  fort,
  sealdah,
  sealdahYard,
  boats,
];
