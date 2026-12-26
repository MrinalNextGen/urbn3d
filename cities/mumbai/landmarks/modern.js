import { CURTAIN, HOMES, NICHES, PIERS } from '../../../src/engine/city/landmark-builder.js';
import { floodlights, rectangle, stadium } from '../../../src/engine/city/landmark-parts.js';
import { cable, deck } from '../../../src/engine/city/bridge-model.js';

/* What was built since 1950. Outlines from OpenStreetMap; heights and colours after photos on Wikimedia Commons */

/** The Bandra–Worli Sea Link. Its road is lifted: see src/engine/city/bridges.js */
export const SEA_LINK = {
  // prettier-ignore
  points: [
    [-6085, 4760], [-5511, 2439], [-5486, 2357], [-5460, 2297], [-5423, 2238], [-5365, 2160], [-5302, 2101], [-5242, 2064], [-5165, 2022],
    [-4905, 1899], [-4800, 1853],
  ],
  width: 44,
  height: 16,
  ramp: 420,
};
const CONCRETE = [0.5, 0.49, 0.465];

// a tower like a hand held up: two legs that lean together above the road. x is along the road
const pylon = (b, height, wide, foot = 6) => {
  for (const side of [-1, 1]) {
    b.tier([foot, 5], [foot * 0.8, 4], 20, [0, 0, side * wide], CONCRETE);
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const [low, high] = [i / steps, (i + 1) / steps],
        aside = (share) => side * (wide - (wide - 2) * share),
        [from, to] = [20 + low * (height - 20), 20 + high * (height - 20)],
        thick = foot * 0.4,
        [a, c] = [aside(low), aside(high)];
      for (const [x, z] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        // prettier-ignore
        const [nx, nz] = [z < 0 ? (x < 0 ? 1 : 1) : -1, x > 0 ? 1 : -1];
        const next = x * z > 0 ? [nx, z] : [x, nz];
        b.quad([[x * thick, from, a + z * 2], [next[0] * thick, from, a + next[1] * 2], [next[0] * thick, to, c + next[1] * 2], [x * thick, to, c + z * 2]], CONCRETE); // prettier-ignore
      }
    }
  }
  b.box([foot * 0.8, 9, 7], [0, height - 4, 0], CONCRETE);
};
const seaLink = {
  ...{ x: 0, z: 0 },
  make(b) {
    const rows = deck(b, SEA_LINK, { colour: CONCRETE, thick: 3, gap: 6, pier: { every: 50, width: 3.4 } });
    // the main one off Bandra, the smaller one off Worli: share of the way, height, half its span
    for (const [share, height, reach, spacing] of [
      [0.6, 126, 210, 14],
      [0.21, 74, 120, 14],
    ]) {
      const at = Math.round(share * (rows.length - 1)),
        { x, z, sideX, sideZ, y } = rows[at],
        way = [sideZ, -sideX], // along the road
        angle = Math.atan2(way[1], way[0]);
      b.moveTo(x, z, angle);
      for (const side of height > 100 ? [-1, 1] : [0]) {
        b.moveTo(x + sideX * side * 11.5, z + sideZ * side * 11.5, angle);
        pylon(b, height, height > 100 ? 11 : 22, height > 100 ? 6 : 5);
      }
      b.moveTo(0, 0);
      for (let out = 16; out < reach; out += spacing)
        for (const front of [-1, 1])
          for (const side of [-1, 1])
            for (const edge of height > 100 ? [2.6, 20.6] : [20.6]) {
              const up = height - 6 - (1 - out / reach) * height * 0.22,
                [px, pz] = [x + way[0] * out * front, z + way[1] * out * front];
              cable(
                b,
                [x + sideX * side * (height > 100 ? 11.5 : 1), up, z + sideZ * side * (height > 100 ? 11.5 : 1)],
                [px + sideX * side * edge, y + 0.8, pz + sideZ * side * edge],
                [0.8, 0.8, 0.78],
                height > 100 ? 0.17 : 0.14,
              );
            }
    }
  },
};

const wankhede = {
  ...{ x: -4659, z: 13405, angle: 1.39, room: [230, 196], isClear: true },
  boxes: [
    [0, -78, 150, 26, 24],
    [0, 78, 150, 26, 24],
    [-94, 0, 24, 120, 24],
    [94, 0, 24, 120, 24],
  ],
  make(b) {
    stadium(b, {
      field: [150, 128],
      outside: [214, 184],
      height: 25,
      pitch: [0.38, 0.31, 0.2],
      seats: [[0.035, 0.12, 0.36], [0.05, 0.17, 0.44], [0.035, 0.12, 0.36], [0.5, 0.2, 0.04]], // prettier-ignore
      roof: { colour: [0.86, 0.87, 0.87], parts: [[0.06, 0.44], [0.56, 0.94]], reach: 0.72, rise: 10 }, // prettier-ignore
    });
    floodlights(b, [226, 196], 44);
  },
};

const antilia = {
  ...{ x: -6359, z: 10174, angle: -1.07, room: [70, 64] },
  boxes: [[0, 0, 46, 30, 168]],
  make(b) {
    const steel = [0.5, 0.51, 0.52],
      glass = [0.06, 0.09, 0.11],
      block = (width, depth, x, z, from, to) => {
        b.box([width, to - from, depth], [x, from, z], glass, { wall: CURTAIN, bay: 2.6, storey: 3.6 });
        b.box([width + 2, 1, depth + 2], [x, to - 0.6, z], steel);
      };
    b.box([52, 34, 38], [0, 0, 0], [0.42, 0.42, 0.41], { wall: NICHES, bay: 3, storey: 5 });
    block(46, 32, -2, 0, 34, 52);
    for (const [x, z] of [[-18, -10], [18, -10], [-18, 10], [18, 10], [0, 0]]) b.box([3, 14, 3], [x, 52, z], steel); // prettier-ignore
    b.box([44, 1.6, 32], [0, 52, 0], [0.09, 0.15, 0.05]); // a garden high up
    block(46, 26, 3, 2, 66, 84);
    block(38, 32, -5, -1, 86, 106);
    block(48, 26, 2, 2, 108, 122);
    block(36, 30, -4, 0, 125, 144);
    block(44, 24, 3, 0, 146, 160);
    b.box([30, 6, 20], [-2, 160, 0], steel, { wall: PIERS, bay: 3, storey: 6 });
    for (const x of [-12, 0, 12]) b.round([[7, 0], [7, 0.8]], [x, 167, 0], [0.4, 0.4, 0.4], { sides: 16 }); // prettier-ignore
  },
};

/** The twin towers on the hill at Tardeo */
const imperial = [
  [-6021, 9893],
  [-6023, 9801],
].map(([x, z]) => ({
  ...{ x, z, angle: 1.53, room: [60, 34] },
  boxes: [[0, 0, 44, 20, 200]],
  make(b) {
    const stone = [0.66, 0.6, 0.5],
      body = rectangle(46, 21);
    b.box([54, 26, 28], [0, 0, 0], stone, { wall: PIERS, bay: 4, storey: 4 });
    b.walls(body, 26, 164, stone, { wall: HOMES, bay: 3.4, storey: 3.5 });
    b.box([16, 182, 25], [0, 26, 0], [0.05, 0.08, 0.11], { wall: CURTAIN, bay: 2.8, storey: 3.5 });
    b.tier([46, 21], [30, 17], 12, [0, 190, 0], stone, { wall: PIERS, bay: 3, storey: 4 });
    b.tier([24, 17], [12, 10], 16, [0, 202, 0], stone, { wall: PIERS, bay: 3, storey: 5 });
    b.tier([11, 9], [0.6, 0.6], 36, [0, 218, 0], [0.45, 0.46, 0.47]);
  },
}));

export const MODERN = [seaLink, wankhede, antilia, ...imperial];
