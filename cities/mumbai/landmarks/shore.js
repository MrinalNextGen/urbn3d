import { grown, rim } from '../../../src/engine/city/airport-parts.js';
import { ARCHES, CARVED, GILDED, NICHES, SCRIPT } from '../../../src/engine/city/landmark-builder.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { GOLD, chhatri } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { seededRandom } from '../../../src/engine/math.js';

/* Beside the sea, and the houses of prayer. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

const WHITE = [0.6, 0.585, 0.55],
  LIME = [0.52, 0.5, 0.46],
  ROCK = [0.095, 0.085, 0.072],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; // prettier-ignore
const block = (width, depth, x = 0, z = 0) => corners.map(([sx, sz]) => [x + (sx * width) / 2, z + (sz * depth) / 2]);

/* Haji Ali: a small island, white halls around a yard, the tomb and the mosque, a minaret of 26 metres */
const HAJI = { x: -6434, z: 8551, angle: 0 },
  ISLAND = [[-26, -36], [-31, 35], [32, 43], [32, -43], [-5, -42], [-6, -36]]; // prettier-ignore
const hajiAli = {
  ...HAJI,
  ...{ room: [96, 100], isClear: true },
  boxes: [
    [-8, -2, 11, 42, 8],
    [13, -7, 13, 14, 16],
    [13, -26, 11, 14, 11],
    [5, 12, 5, 5, 26],
  ],
  trees: [[24, 12, 'palm', 9], [22, 20, 'palm', 8], [-20, 24, 'palm', 9], [0, 28, 'palm', 7]], // prettier-ignore
  people: [...crowd([-2, -40, 28, 34], 40, { y: 2.6, isFree: (x, z) => z > 4 }), ...crowd([-7, 46, 1, 96], 34, { seed: 4 })],
  make(b) {
    b.walls(grown(ISLAND, 2.4), 0, 1.2, ROCK);
    b.walls(ISLAND, 0, 2.6, [0.22, 0.2, 0.175], {}, [0.46, 0.445, 0.41]);
    // rocks the sea breaks on
    const random = seededRandom(1431),
      edge = grown(ISLAND, 4.4);
    edge.forEach(([ax, az], i) => {
      const [bx, bz] = edge[(i + 1) % edge.length],
        count = Math.round(Math.hypot(bx - ax, bz - az) / 2.2);
      for (let k = 0; k < count; k++) {
        const [px, pz] = [ax + ((bx - ax) * k) / count + random() * 2 - 1, az + ((bz - az) * k) / count + random() * 2 - 1],
          size = 0.8 + random() * 1.3;
        b.round([[size, -0.4], [size * 0.8, size * 0.5], [size * 0.3, size * 0.8], [0, size * 0.85]], [px, 0, pz], ROCK, { sides: 5 }); // prettier-ignore
      }
    });
    // the wall around the yard, with small arches and points
    const line = grown(ISLAND, -0.8);
    line.forEach((from, i) => {
      const to = line[(i + 1) % line.length],
        long = Math.hypot(to[0] - from[0], to[1] - from[1]);
      b.moveTo(HAJI.x + (from[0] + to[0]) / 2, HAJI.z + (from[1] + to[1]) / 2, Math.atan2(to[1] - from[1], to[0] - from[0]));
      if (long < 8) return;
      b.box([long, 3.4, 0.5], [0, 2.6, 0], WHITE, { wall: ARCHES, bay: 2.6, storey: 3.4 });
      part.merlons(b, [[-long / 2, 0], [long / 2, 0]], 6, WHITE, { high: 0.7, every: 0.9, isLine: true }); // prettier-ignore
    });
    b.moveTo(HAJI.x, HAJI.z);
    // the long hall for pilgrims on two floors
    const hall = block(11, 42, -8, -2);
    b.walls(hall, 2.6, 7.4, WHITE, { wall: ARCHES, bay: 3.2, storey: 3.7 }, LIME);
    rim(b, hall, 9.6, [[0, 0], [1.1, 0], [1.1, 0.35], [0, 0.4], [0, 1.2]], WHITE); // prettier-ignore
    for (const pz of [-22, -9, 5, 18]) chhatri(b, 1.1, 3.8, [-3.4, 10, pz], WHITE);
    // the gate: a high arch between two slim towers, small domes on it
    for (const front of [0, Math.PI]) {
      b.moveTo(HAJI.x - 3, HAJI.z + 38.4, 0.126 + front);
      part.portal(b, { wide: 9, high: 9.4, thick: 2.2, open: 4.4, spring: 4, rise: 2.6, kind: 'cusped', at: [0, 2.6, 1.1], colour: WHITE, trim: LIME, frame: 0.2, isOpen: true }); // prettier-ignore
      for (const side of [-1, 1]) {
        b.round([[0.8, 0], [0.75, 10], [1.1, 10.3], [1.1, 10.8], [0.7, 11]], [side * 5, 2.6, 1], WHITE, { sides: 10 }); // prettier-ignore
        chhatri(b, 0.9, 3.2, [side * 5, 13.6, 1], WHITE);
      }
    }
    b.moveTo(HAJI.x - 3, HAJI.z + 38.4, 0.126);
    chhatri(b, 1.7, 5, [0, 12, 0], WHITE);
    part.flight(b, 9, 2.6, [0, 0, 1.4], LIME, { going: 0.5 });
    b.moveTo(HAJI.x, HAJI.z);
    // the tomb of the saint, white marble under a great dome
    for (const [px, pz, wide, deep, high, radius] of [
      [13, -7, 13, 14, 7.4, 4.9],
      [13, -26, 11, 14, 6.4, 3.4],
    ]) {
      const foot = block(wide, deep, px, pz);
      b.walls(foot, 2.6, high, WHITE, { wall: ARCHES, bay: 3.2, storey: high }, LIME);
      part.eaves(b, foot, 2.6 + high, WHITE, { out: 1.1, drop: 0.35, every: 1.8 });
      part.merlons(b, foot, 2.9 + high, WHITE, { high: 0.8, every: 0.8 });
      b.round([[radius * 0.92, 0], [radius * 0.92, 1.6], [radius, 1.8], [radius, 2.1]], [px, 2.8 + high, pz], WHITE, { sides: 24, wall: NICHES }); // prettier-ignore
      part.bulb(b, radius, radius * 1.45, [px, 4.8 + high, pz], WHITE, { sides: 28 });
      for (const [cx, cz] of foot) {
        b.round([[0.42, 0], [0.4, high + 1.6], [0.62, high + 1.9], [0.62, high + 2.3]], [cx, 2.6, cz], WHITE, { sides: 8 }); // prettier-ignore
        chhatri(b, 0.62, 2.4, [cx, 4.9 + high, cz], WHITE, { columns: 6 });
      }
    }
    // the minaret with three galleries
    b.round([[1.7, 0], [1.6, 7], [2.3, 7.6], [2.3, 8.3], [1.4, 8.5], [1.3, 14], [2, 14.6], [2, 15.3], [1.2, 15.5], [1.1, 19.4], [1.7, 19.9], [1.7, 20.5], [0, 20.6]], [5, 2.6, 12], WHITE, { sides: 16 }); // prettier-ignore
    chhatri(b, 1.2, 4.6, [5, 23.1, 12], WHITE, { dome: [0.4, 0.55, 0.5] });
  },
};

/* Marine Drive: the walk along the bay, 3.6 km. The line of its wall */
const SEAWALL = [
  [-5396, 12255], [-5355, 12304], [-5285, 12395], [-5178, 12545], [-5106, 12658], [-5039, 12786], [-4976, 12926], [-4937, 13014], [-4901, 13124],
  [-4869, 13285], [-4855, 13420], [-4853, 13550], [-4858, 13679], [-4871, 13791], [-4891, 13902], [-4910, 13982], [-4934, 14062], [-4988, 14204],
  [-5018, 14269], [-5050, 14335], [-5116, 14446], [-5173, 14540], [-5276, 14665], [-5478, 14897],
]; // prettier-ignore
/** Points every so many metres along the wall, moved to the side by `out` metres: above 0 to the sea */
const beside = (out, every) => {
  const line = [];
  let left = 0;
  for (let i = 1; i < SEAWALL.length; i++) {
    const [[ax, az], [bx, bz]] = [SEAWALL[i - 1], SEAWALL[i]],
      long = Math.hypot(bx - ax, bz - az),
      [ux, uz] = [(bx - ax) / long, (bz - az) / long];
    for (; left < long; left += every) line.push([ax + ux * left - uz * out, az + uz * left + ux * out, Math.atan2(uz, ux)]);
    left -= long;
  }
  return line;
};
export const PROMENADE = [...beside(0.4, 40), ...beside(-15, 40).toReversed()].map(([x, z]) => [x, z]);
const marineDrive = {
  ...{ x: 0, z: 0 },
  boxes: [],
  trees: beside(-12.4, 22).map(([x, z], i) => [x, z, i % 5 ? 'palm' : 'round', i % 5 ? 9 : 6]),
  people: beside(-5, 9)
    .filter((_, i) => i % 3 != 1)
    .map(([x, z], i) => [x + ((i * 7) % 5) - 2, z + ((i * 3) % 5) - 2, 0, i * 1.7]),
  make(b) {
    b.moveTo(0, 0);
    // a broad wall to sit on, and below it four-legged blocks of concrete against the waves
    const [inner, outer] = [beside(-0.7, 20), beside(0.7, 20)];
    for (let i = 1; i < inner.length; i++) {
      const at = ([x, z], y) => [x, y, z],
        [p, q, r, s] = [inner[i - 1], inner[i], outer[i], outer[i - 1]],
        grey = [0.3, 0.285, 0.26];
      b.quad([at(q, 0), at(p, 0), at(p, 0.95), at(q, 0.95)], grey);
      b.quad([at(s, -2), at(r, -2), at(r, 0.95), at(s, 0.95)], grey);
      b.quad([at(p, 0.95), at(s, 0.95), at(r, 0.95), at(q, 0.95)], [0.38, 0.36, 0.33]);
    }
    const random = seededRandom(3600);
    for (const row of [2, 4.2, 6.6])
      for (const [x, z] of beside(row, 3)) {
        const size = 1.5 + random() * 0.8,
          turn = random() * 6.28,
          shade = 0.8 + random() * 0.4,
          top = [x + random() - 0.5, 1.2 - row * 0.12 + random() * 0.5, z + random() - 0.5],
          foot = [0, 1, 2].map((k) => [x + Math.cos(turn + k * 2.0944) * size, -0.5, z + Math.sin(turn + k * 2.0944) * size]);
        foot.forEach((corner, k) => b.quad([foot[(k + 1) % 3], corner, top, top], [0.2 * shade, 0.19 * shade, 0.17 * shade]));
      }
    // the lamps that make the Queen's Necklace
    for (const [x, z, angle] of beside(-13.6, 30)) {
      b.moveTo(x, z, angle);
      b.round([[0.24, 0], [0.24, 1], [0.11, 1.2], [0.08, 9.6]], [0, 0, 0], [0.12, 0.13, 0.13], { sides: 6 }); // prettier-ignore
      for (const side of [-1, 1]) b.box([0.3, 0.16, 1.7], [0, 9.5, side * 0.9], [0.8, 0.72, 0.55]);
    }
    b.moveTo(0, 0);
  },
};

/** The Global Vipassana Pagoda: 99 metres, after the Shwedagon in Yangon */
const PAGODA = { x: -6741, z: -18618, angle: 0.1 },
  LEAF = [0.44, 0.29, 0.085];
/** From the ground: terraces with eight sides, rings, the bell, the bowl, the lotus, the bud, the crown */
const TERRACES = [[1, 0], [1, 0.045], [0.94, 0.05], [0.94, 0.09], [0.87, 0.095], [0.87, 0.135], [0.8, 0.14], [0.8, 0.18], [0.72, 0.185], [0.72, 0.215]], // prettier-ignore
  BELL = [[0.66, 0.215], [0.66, 0.23], [0.62, 0.235], [0.62, 0.25], [0.57, 0.255], [0.57, 0.27], [0.52, 0.275], [0.5, 0.29], [0.46, 0.31], [0.41, 0.335], [0.36, 0.365], [0.32, 0.4], [0.315, 0.405], [0.315, 0.42], [0.29, 0.425], [0.27, 0.45], [0.24, 0.48], [0.205, 0.505], [0.215, 0.51], [0.215, 0.52], [0.19, 0.525], [0.195, 0.54], [0.17, 0.545], [0.175, 0.56], [0.15, 0.565], [0.155, 0.58], [0.13, 0.59], [0.145, 0.61], [0.15, 0.62], [0.11, 0.635], [0.13, 0.65], [0.095, 0.67], [0.1, 0.7], [0.102, 0.73], [0.09, 0.78], [0.068, 0.83], [0.05, 0.87]], // prettier-ignore
  CROWN = [[0.05, 0.87], [0.062, 0.872], [0.05, 0.89], [0.055, 0.892], [0.04, 0.91], [0.044, 0.912], [0.028, 0.93], [0.03, 0.932], [0.01, 0.955], [0.006, 0.985], [0.014, 0.99], [0, 1]]; // prettier-ignore
const stupa = (b, radius, high, [x, y, z], sides = 48) => {
  const sized = (rows) => rows.map(([r, h]) => [r * radius, h * high]);
  b.round(sized(TERRACES), [x, y, z], LEAF, { sides: 8, wall: GILDED });
  b.round(sized(BELL), [x, y, z], LEAF, { sides, wall: GILDED });
  b.round(sized(CROWN), [x, y, z], GOLD, { sides: 12, wall: GILDED });
};
const pagoda = {
  ...PAGODA,
  ...{ room: [230, 230] },
  boxes: [
    [0, 0, 76, 76, 12],
    [0, 0, 50, 50, 28],
    [0, 0, 20, 20, 60],
  ],
  people: crowd([-14, 60, 14, 100], 40),
  trees: [...scatterTrees([-110, -110, 110, 110], 90, { kinds: ['palm', 'round', 'umbrella', 'tall'], high: [6, 12], isFree: (x, z) => Math.hypot(x, z) > 78 && Math.abs(x) > 18 }), ...[-1, 1].flatMap((side) => rowOfTrees([side * 13, 62], [side * 13, 108], 8, { kind: 'palm', high: 9 }))], // prettier-ignore
  make(b) {
    const { x, z, angle } = PAGODA,
      pale = [0.42, 0.4, 0.365];
    b.round([[58, 0], [58, 3.4], [57, 3.6], [0, 3.6]], [0, 0, 0], pale, { sides: 8 }); // prettier-ignore
    b.round([[47, 0], [47, 5.6], [48.4, 6], [48.4, 6.8], [46, 7]], [0, 3.6, 0], pale, { sides: 40, wall: ARCHES, windows: 80 }); // prettier-ignore
    b.round([[46, 0], [40, 1.2]], [0, 10.6, 0], pale, { sides: 40 }); // prettier-ignore
    stupa(b, 42, 88, [0, 11, 0]);
    // carved gables of gold and red around its foot, higher ones over the doors
    for (let i = 0; i < 32; i++) {
      const turn = angle + (i / 32) * 2 * Math.PI,
        isDoor = i % 8 == 0,
        [wide, high] = isDoor ? [12, 11] : [6.4, 4.6];
      b.moveTo(x - Math.sin(turn) * 48.4, z + Math.cos(turn) * 48.4, turn);
      const y = isDoor ? 8 : 10;
      if (isDoor) {
        b.box([13, 6.4, 8], [0, 3.6, 2], [0.4, 0.1, 0.06], { wall: ARCHES, bay: 4.3, storey: 6.4 });
        part.flight(b, 14, 3.4, [0, 0, 9.4], pale, { going: 0.6 });
      }
      for (const [size, out, colour] of [
        [1, 0, LEAF],
        [0.74, 0.25, [0.36, 0.05, 0.035]],
        [0.5, 0.45, GOLD],
      ])
        // prettier-ignore
        for (const side of [-1, 1]) {
          const px = (side * wide * size) / 2,
            at = (sx, sy) => [sx, y + sy, 0.6 + out + (isDoor ? 6 : 0)];
          b.quad([at(px, 0), at(0, 0), at(0, high * size), at(px * 0.45, high * size * 0.42)], colour, { wall: size > 0.6 ? GILDED : CARVED }); // prettier-ignore
        }
      b.round([[0.2, 0], [0.4, 0.5], [0.05, 2.2], [0, 2.4]], [0, y + high - 0.2, isDoor ? 6.8 : 0.8], GOLD, { sides: 6, wall: GILDED }); // prettier-ignore
    }
    // two smaller ones, and little ones on the eight corners
    for (const side of [-1, 1]) {
      b.moveTo(x, z, angle);
      b.box([26, 1.4, 26], [side * 42, 0, -72], pale);
      b.round([[10.4, 0], [10.4, 3.6], [11, 3.9], [0, 4]], [side * 42, 1.4, -72], pale, { sides: 24, wall: ARCHES, windows: 24 }); // prettier-ignore
      stupa(b, 9.6, 20, [side * 42, 5, -72], 28);
    }
    for (let i = 0; i < 8; i++) stupa(b, 2.2, 6.4, [Math.cos((i + 0.5) * 0.7854) * 53.5, 3.6, Math.sin((i + 0.5) * 0.7854) * 53.5], 14); // prettier-ignore
  },
};

/** Siddhivinayak: six floors that step back, a pot of gold on every bay, a dome of gold */
const siddhivinayak = {
  ...{ x: -4167, z: 4772, angle: -0.68, room: [44, 44] },
  boxes: [
    [0, 0, 20, 20, 16],
    [0, 0, 12, 12, 27],
  ],
  people: crowd([-16, 16, 16, 24], 24),
  make(b) {
    const cream = [0.57, 0.53, 0.46],
      dark = [0.4, 0.36, 0.3];
    const pot = (at, size) => b.round([[0.3, 0], [0.5, 0.3], [0.46, 0.7], [0.2, 0.9], [0.3, 1.1], [0.05, 1.6], [0, 1.7]].map(([r, h]) => [r * size, h * size]), at, GOLD, { sides: 8, wall: GILDED }); // prettier-ignore
    for (let floor = 0; floor < 6; floor++) {
      const radius = 11.4 - floor * 1.15 - (floor > 3 ? 1 : 0),
        y = floor * 3.6,
        turn = (i) => ((i + 0.5) / 16) * 2 * Math.PI;
      b.round([[radius, 0], [radius, 3.1], [radius + 0.9, 3.2], [radius + 0.9, 3.5], [0, 3.6]], [0, y, 0], cream, { sides: 16, wall: NICHES }); // prettier-ignore
      for (let i = 0; i < 16; i++) {
        // round bays with a dark window and a small dome
        const [cosine, sine] = [Math.cos(turn(i)), Math.sin(turn(i))];
        b.round([[1.15, 0], [1.15, 2.7], [1.45, 2.9], [1.45, 3.2], [1.05, 3.5], [0.85, 4.1], [0.4, 4.5], [0, 4.6]], [cosine * radius, y, sine * radius], cream, { sides: 10 }); // prettier-ignore
        b.round([[0.5, 1], [0.5, 2.3]], [cosine * (radius + 0.75), y, sine * (radius + 0.75)], dark, { sides: 6 }); // prettier-ignore
        pot([cosine * radius, y + 4.4, sine * radius], 0.9);
      }
    }
    b.round([[4, 0], [4, 1.6], [4.6, 1.8], [4.6, 2.2]], [0, 21.6, 0], cream, { sides: 16, wall: NICHES }); // prettier-ignore
    part.ribbed(b, part.domeLine(4.2, 5.4, true), [0, 23.8, 0], [GOLD, LEAF], { ribs: 16, depth: 0.05, wall: GILDED });
    pot([0, 29, 0], 2.4);
    b.round([[0.05, 0], [0.05, 5]], [0.6, 30, 0], GOLD, { sides: 4 }); // prettier-ignore
    b.quad(
      [
        [0.7, 33.4, 0],
        [2.8, 34.2, 0],
        [0.7, 35, 0],
        [0.7, 35, 0],
      ],
      [0.6, 0.2, 0.02],
    );
    b.box([20, 4.2, 9], [0, 0, 14], cream, { wall: ARCHES, bay: 4, storey: 4.2 });
    b.box([21, 0.5, 10.4], [0, 4.2, 14], [0.34, 0.12, 0.05]);
    b.box([8, 1.3, 0.2], [0, 4.9, 19], [0.5, 0.1, 0.03], { wall: SCRIPT });
  },
};

/** Mount Mary, on the hill of Bandra */
const basilica = {
  ...{ x: -4985, z: 1487, angle: -0.06, room: [84, 50] },
  boxes: [
    [0, 0, 56, 18, 17],
    [27, 0, 8, 24, 30],
  ],
  people: crowd([32, -10, 42, 10], 14),
  make(b) {
    const stone = [0.24, 0.215, 0.18],
      trim = [0.42, 0.385, 0.33];
    b.box([52, 8.4, 24], [-3, 0, 0], stone, { wall: ARCHES, bay: 4, storey: 8.4 });
    b.tier([53, 25], [51, 13], 2.4, [-3, 8.4, 0], [0.17, 0.075, 0.058]);
    b.box([50, 13, 13], [-3, 0, 0], stone);
    b.tier([53, 14], [51, 0.4], 7, [-3, 13, 0], [0.17, 0.075, 0.058]);
    b.moveTo(basilica.x, basilica.z, basilica.angle - Math.PI / 2);
    // its front: a porch, a round window, two towers with stone caps
    part.portal(b, { wide: 12, high: 15, thick: 4, deep: 1.6, open: 4.6, spring: 5, rise: 3.4, at: [0, 0, 26], colour: stone, trim, frame: 0.3 }); // prettier-ignore
    for (const [r, y, colour] of [[2, 11.6, trim], [1.6, 11.6, [0.06, 0.07, 0.09]]]) b.round([[r, 0], [r, 0.1]], [0, y, 28.05 + (2 - r)], colour, { sides: 4 }); // prettier-ignore
    b.quad(
      [
        [-6.4, 15, 28],
        [6.4, 15, 28],
        [0, 21, 28],
        [0, 21, 28],
      ],
      stone,
    );
    for (const side of [-1, 1]) {
      b.box([6, 23, 6], [side * 9, 0, 26], stone, { wall: ARCHES, bay: 3, storey: 5.75 });
      for (const y of [5.6, 11.4, 17, 22.6]) rim(b, block(6, 6, side * 9, 26), y, [[0, 0], [0.4, 0.1], [0.4, 0.4], [0, 0.5]], trim); // prettier-ignore
      b.round([[3.9, 0], [2, 6], [0.2, 13], [0, 13.2]], [side * 9, 23.1, 26], trim, { sides: 8 }); // prettier-ignore
      for (const [sx, sz] of corners) b.round([[0.5, 0], [0.4, 2], [0, 4]], [side * 9 + sx * 2.6, 23, 26 + sz * 2.6], trim, { sides: 6 }); // prettier-ignore
      b.box([0.16, 2, 0.16], [side * 9, 36, 26], trim);
      b.box([1.1, 0.16, 0.16], [side * 9, 37.2, 26], trim);
    }
    part.flight(b, 18, 2, [0, 0, 28.4], trim, { going: 0.7, splay: 0.4 });
  },
};

export const SHORE = [hajiAli, marineDrive, pagoda, siddhivinayak, basilica];
