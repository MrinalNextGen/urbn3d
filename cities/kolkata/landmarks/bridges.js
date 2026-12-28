import { cable, deck } from '../../../src/engine/city/bridge-model.js';
import { STONE } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';

/* The four bridges over the Hooghly. Lines from OpenStreetMap, looks after photos on Wikimedia Commons */

const STEEL = [0.4, 0.415, 0.42],
  CONCRETE = [0.5, 0.49, 0.45];
const between = (from, to, share) => from + (to - from) * share;
/** Places along a line and beside it: [along, up, aside] => [x, y, z] */
const frame = ([ax, az], [bx, bz]) => {
  const long = Math.hypot(bx - ax, bz - az),
    [cosine, sine] = [(bx - ax) / long, (bz - az) / long];
  return { long, angle: Math.atan2(sine, cosine), at: (u, y, v) => [ax + cosine * u - sine * v, y, az + sine * u + cosine * v] };
};

/* Howrah Bridge, 1943: steel arms that reach out from two towers 82 metres high and carry the middle between them, without any pier in the river */
const WEST = [-2079.6, -1467.6],
  EAST = [-1437.5, -1299];
export const HOWRAH_BRIDGE = {
  points: [[-2124, -1479.3], WEST, EAST, [-1398, -1288.6]],
  width: 31,
  height: 9,
  ramp: 62,
};
const TOWER = 228.6, // metres from the middle
  END = 326,
  HANGING = 86, // half the length of the part in the middle, between the arms
  TOP = 85;
/** How high the upper edge of the trusses is, u metres from the middle */
const upper = (u) => {
  const away = Math.abs(u);
  if (away > TOWER) return between(TOP, 19, ((away - TOWER) / (END - TOWER)) ** 0.8);
  if (away < HANGING) return 41 - 7 * (away / HANGING) ** 2;
  return between(34, TOP, ((away - HANGING) / (TOWER - HANGING)) ** 1.42);
};
const lower = (u) => 17 + 2.4 * Math.max(0, 1 - Math.abs(u) / TOWER);
const howrahBridge = {
  ...{ x: 0, z: 0 },
  boxes: [
    // the two legs of each tower
    [-1983.1, -1429.8, 5, 5, 80],
    [-1976.9, -1453.4, 5, 5, 80],
    [-1540.1, -1313.2, 5, 5, 80],
    [-1533.9, -1336.8, 5, 5, 80],
  ],
  make(b) {
    const { long, at } = frame(WEST, EAST),
      middle = long / 2,
      put = (u, y, v) => at(middle + u, y, v),
      bar = (from, to, size) => strut(b, put(...from), put(...to), size, size, STEEL, 4),
      half = 12.2; // metres from the middle to a truss
    deck(b, HOWRAH_BRIDGE, { colour: STEEL, thick: 1.6, pier: { every: 1000, width: 1 } });
    // a joint every 14 metres, so that one is at each tower
    const joints = [];
    for (let i = -23; i <= 23; i++) joints.push((i * TOWER) / 16);
    for (const v of [-half, half]) {
      joints.forEach((u, i) => {
        const [y0, y1] = [lower(u), upper(u)],
          isTower = Math.abs(Math.abs(u) - TOWER) < 1;
        if (y1 - y0 > 3) bar([u, y0, v], [u, y1, v], isTower ? 1.7 : 0.55);
        bar([u, 8.6, v], [u, y0, v], 0.22); // what the road hangs from
        const next = joints[i + 1];
        if (next === undefined) return;
        const [n0, n1] = [lower(next), upper(next)];
        bar([u, y0, v], [next, n0, v], 0.95);
        bar([u, y1, v], [next, n1, v], 1.05);
        // the K between two joints: from both ends of the post nearer to a tower to the middle of the other one
        const isUp = (u + next) / 2 < -TOWER || ((u + next) / 2 > 0 && (u + next) / 2 < TOWER),
          [from, f0, f1, to, t0, t1] = isUp ? [next, n0, n1, u, y0, y1] : [u, y0, y1, next, n0, n1];
        bar([from, f0, v], [to, (t0 + t1) / 2, v], 0.5);
        bar([from, f1, v], [to, (t0 + t1) / 2, v], 0.5);
      });
    }
    // from truss to truss, above
    joints.forEach((u, i) => {
      const next = joints[i + 1],
        y = upper(u);
      bar([u, y, -half], [u, y, half], 0.5);
      if (next !== undefined && i % 2) bar([u, y, -half], [next, upper(next), half], 0.32);
      if (next !== undefined && i % 2 == 0) bar([u, y, half], [next, upper(next), -half], 0.32);
    });
    for (const side of [-1, 1]) {
      const u = side * TOWER;
      // the towers: two legs with crosses between them, on feet of stone
      for (const v of [-half, half]) {
        for (const lean of [-2.6, 2.6]) bar([u + lean, 0, v], [u, 50, v], 0.8);
        bar([u, 0, v], [u, TOP + 3, v], 1.5);
        const [x, , z] = put(u, 0, v);
        b.moveTo(x, z, frame(WEST, EAST).angle);
        b.tier([15, 11], [11, 8], 7, [0, -2, 0], [0.42, 0.37, 0.3], { wall: STONE });
        b.moveTo(0, 0);
      }
      const rows = [24, 38, 52, 68, TOP];
      rows.slice(1).forEach((y, i) => {
        const low = rows[i];
        bar([u, low, -half], [u, y, half], 0.55);
        bar([u, low, half], [u, y, -half], 0.55);
        bar([u, y, -half], [u, y, half], 0.7);
      });
      bar([u, rows[0], -half], [u, rows[0], half], 0.9);
    }
    // footpaths on both sides, outside the trusses
    for (const v of [-15.2, 15.2]) for (let u = -320; u < 320; u += 8) bar([u, 10.3, v], [u + 8, 10.3, v], 0.09);
  },
};

/* Vidyasagar Setu, 1992: 121 cables in fans from two towers, 457 metres between them */
export const SECOND_BRIDGE = {
  // prettier-ignore
  points: [[-4357, 1234], [-4210, 1322], [-4100, 1390], [-3974, 1487], [-3856, 1583], [-3694, 1717], [-3501, 1884], [-3404, 1966], [-3320, 2040], [-3282, 2078], [-3254, 2120], [-3233, 2168], [-3223, 2210], [-3223, 2268], [-3238, 2330], [-3282, 2425]],
  width: 35,
  height: 30,
  ramp: 400,
};
const secondBridge = {
  ...{ x: 0, z: 0 },
  boxes: [
    [-3790, 1639, 34, 34, 120],
    [-3442, 1935, 34, 34, 120],
  ],
  make(b) {
    const rows = deck(b, SECOND_BRIDGE, { colour: CONCRETE, thick: 2.4, gap: 1.4, pier: { every: 5000, width: 3 } }),
      paint = [0.56, 0.6, 0.62],
      { at, angle } = frame([-3790, 1639], [-3442, 1935]),
      yAt = (x, z) =>
        rows.reduce((best, row) => (Math.hypot(row.x - x, row.z - z) < Math.hypot(best.x - x, best.z - z) ? row : best)).y;
    // columns below the approaches, none in the river between the towers
    let last = 0;
    rows.forEach((row, i) => {
      if (!i) return;
      last += Math.hypot(row.x - rows[i - 1].x, row.z - rows[i - 1].z);
      const along = (row.x + 3790) * Math.cos(angle) + (row.z - 1639) * Math.sin(angle);
      if (last < 52 || row.y < 8 || (along > -20 && along < 480)) return;
      last = 0;
      b.moveTo(row.x, row.z, Math.atan2(row.sideZ, row.sideX));
      for (const v of [-9, 9]) b.box([4.2, row.y - 2, 2.6], [v, 0, 0], CONCRETE);
      b.moveTo(0, 0);
    });
    for (const [u, side] of [
      [0, -1],
      [457, 1],
    ]) {
      const [x, , z] = at(u, 0, 0),
        road = yAt(x, z);
      b.moveTo(x, z, angle);
      for (const v of [-1, 1]) {
        b.tier([10, 8], [7, 6], 12, [0, -4, v * 17.4], CONCRETE, { wall: STONE });
        b.tier([5, 4.4], [3.6, 3.2], 122, [0, 6, v * 17.4], paint);
      }
      for (const [y, high] of [[road - 6, 4.5], [road + 34, 4], [118, 5]]) b.box([3.4, high, 33], [0, y, 0], paint); // prettier-ignore
      b.moveTo(0, 0);
      for (const v of [-17.4, 17.4])
        for (const [ahead, reach] of [
          [side < 0 ? 1 : -1, 224],
          [side, 178],
        ])
          for (let i = 1; i <= 19; i++) {
            const out = u + ((ahead * reach) / 19) * i,
              foot = at(out, 0, v * 0.94);
            cable(b, at(u, 100 + i * 1.3, v), [foot[0], yAt(foot[0], foot[2]) + 0.8, foot[2]], [0.68, 0.69, 0.68], 0.14);
          }
    }
  },
};

/* Nivedita Setu, 2007: a wide road on low towers, each with a small fan in the middle */
export const NIVEDITA_BRIDGE = {
  // prettier-ignore
  points: [[-1829, -8743], [-1790, -8735], [-1757, -8735], [-1723, -8740], [-1690, -8749], [-1592, -8782], [-1554, -8793], [-1514, -8803], [-1390, -8816], [-620, -8886], [-487, -8899.5], [-336, -8910]],
  width: 29,
  height: 14,
  ramp: 230,
};
/* Vivekananda Setu beside it, 1931: a road on each side of the railway, below arches of steel */
export const BALLY_BRIDGE = {
  points: [
    [-1560, -8850.5],
    [-1441.5, -8861.4],
    [-614, -8937.6],
    [-500, -8948],
  ],
  width: 29,
  height: 11,
  ramp: 110,
};
const northBridges = {
  ...{ x: 0, z: 0 },
  make(b) {
    deck(b, NIVEDITA_BRIDGE, { colour: [0.56, 0.55, 0.52], thick: 3.4, gap: 2.6, pier: { every: 58, width: 4 } });
    const { at, angle, long } = frame([-1390, -8816], [-620, -8886]);
    for (let i = 0; i < 8; i++) {
      const u = 25 + (i * (long - 50)) / 7,
        [x, , z] = at(u, 0, 0);
      b.moveTo(x, z, angle);
      b.tier([4, 1.8], [3, 1.6], 15, [0, 13, 0], [0.62, 0.61, 0.58]);
      b.box([6, 12, 16], [0, -1, 0], CONCRETE);
      b.moveTo(0, 0);
      for (const ahead of [-1, 1]) for (let k = 1; k <= 7; k++) cable(b, at(u, 19 + k * 1.15, 0), at(u + ahead * (8 + k * 5.6), 14.6, 0), [0.7, 0.62, 0.3], 0.14); // prettier-ignore
    }
    deck(b, BALLY_BRIDGE, { colour: STEEL, thick: 1.8, pier: { every: 2000, width: 1 } });
    const old = frame([-1441.5, -8861.4], [-614, -8937.6]),
      span = old.long / 7;
    for (let i = 0; i <= 7; i++) {
      const [x, , z] = old.at(i * span, 0, 0);
      b.moveTo(x, z, old.angle);
      for (const v of [-8, 8]) b.tier([8, 9], [6, 7], 11, [0, -2, v], [0.4, 0.3, 0.22], { wall: STONE });
      b.moveTo(0, 0);
      if (i == 7) break;
      const count = 12,
        high = (k) => 12 + 14 * Math.sin((Math.PI * k) / count) ** 0.75;
      for (const v of [-7, 7]) {
        const put = (k, y) => old.at((i + k / count) * span, y, v),
          bar = (from, to, size) => strut(b, from, to, size, size, STEEL, 4);
        for (let k = 0; k < count; k++) {
          bar(put(k, high(k)), put(k + 1, high(k + 1)), 0.6);
          bar(put(k, 11.6), put(k + 1, 11.6), 0.5);
          if (k) bar(put(k, 11.6), put(k, high(k)), 0.34);
          if (k && k < count - 1) bar(put(k, k < count / 2 ? high(k) : 11.6), put(k + 1, k < count / 2 ? 11.6 : high(k + 1)), 0.32); // prettier-ignore
        }
      }
      for (let k = 2; k < count - 1; k++) strut(b, old.at((i + k / count) * span, high(k), -7), old.at((i + k / count) * span, high(k), 7), 0.35, 0.35, STEEL, 4); // prettier-ignore
    }
  },
};

export const BRIDGES = [HOWRAH_BRIDGE, SECOND_BRIDGE, NIVEDITA_BRIDGE, BALLY_BRIDGE];
export const RIVER = [howrahBridge, secondBridge, northBridges];
