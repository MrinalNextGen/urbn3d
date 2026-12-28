import { deck } from '../../../src/engine/city/bridge-model.js';
import { GLOW, STONE } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';

/* The Sabarmati and what crosses it, from Indira Bridge in the north to Vishala in the south. Lines from OpenStreetMap, looks after photos */

const WHITE = [0.62, 0.62, 0.6],
  STEEL = [0.3, 0.33, 0.34],
  CONCRETE = [0.5, 0.49, 0.45],
  DARK = [0.06, 0.06, 0.06];

/** Places along a line and beside it: [along, up, aside] => [x, y, z] */
const frame = ([ax, az], [bx, bz]) => {
  const long = Math.hypot(bx - ax, bz - az),
    [cosine, sine] = [(bx - ax) / long, (bz - az) / long];
  return { long, angle: Math.atan2(sine, cosine), at: (u, y, v) => [ax + cosine * u - sine * v, y, az + sine * u + cosine * v] };
};

// both carriageways as one deck, with a gap between them where the map has one
const crossing = (width, gap, ...points) => ({ points, width, gap, height: 8.6, ramp: 70 });
const VIVEKANANDA = crossing(27.6, 8.4, [150, -5.6], [204.5, -2.4], [221.1, -1.2], [616, 25.5], [650, 27.6]);
const ROADS = [
  VIVEKANANDA,
  crossing(24, 1, [600, -513], [567.6, -510.4], [476.5, -507], [320, -491.6], [201.6, -479], [119.7, -472.2], [92, -470]),
  crossing(24, 1.6, [452, -1925], [429.5, -1927.5], [215.9, -1947.2], [8.2, -1959.8], [-80.2, -1964.2]),
  crossing(24, 1.6, [25, 1192], [53.5, 1197.4], [581.2, 1291.1], [612, 1296.6]),
  crossing(26, 2, [-1122.7, 2632], [-1072, 2653], [-1012.8, 2688.2], [-949.6, 2739], [-778.7, 2868.7], [-646.5, 2961.6], [-560.9, 2998.8], [-457, 3021.8]), // prettier-ignore
  crossing(24, 2, [956.2, -3263.5], [911.9, -3297.7], [882.3, -3320.2], [812.3, -3362.5], [483.3, -3543.8], [398.9, -3583.2], [338.8, -3619.8], [307.7, -3632.7]), // prettier-ignore
  crossing(22, 1, [1572.2, -4088.2], [1465.4, -4309.6], [1421.5, -4405], [1390, -4475.3]),
  crossing(26, 2, [5996.6, -7330], [5996.8, -7346], [5999.2, -7769.7], [5999.2, -7786]),
  crossing(28, 2, [-3128, 4144], [-3118.4, 4158.2], [-2813.1, 4621.3], [-2803, 4636]),
];
const roads = {
  ...{ x: 0, z: 0 },
  make(b) {
    for (const road of ROADS) {
      deck(b, road, { colour: CONCRETE, thick: 1.9, gap: road.gap, pier: { every: 36, width: 3.2 } });
      // lamps along the middle or the edges
      const [from, to] = [road.points[1], road.points.at(-2)],
        { long, at } = frame(from, to);
      if (road.points.length > 5) continue;
      for (let u = 40; u < long - 30; u += 36)
        for (const side of [-1, 1]) {
          const v = side * (road.width / 2 - 0.7);
          strut(b, at(u, 9, v), at(u, 17, v), 0.12, 0.07, STEEL, 5);
          strut(b, at(u, 17, v), at(u, 17.5, v - side * 2.4), 0.07, 0.05, STEEL, 4);
          b.box([0.9, 0.18, 0.5], at(u, 17.35, v - side * 2.6), [0.9, 0.8, 0.55], { wall: GLOW });
        }
    }
  },
};

/** Ellis Bridge, 1892: bowstring arches of steel, too narrow for today, between the two roads that took over */
const ellis = {
  ...{ x: 0, z: 0 },
  make(b) {
    const { long, at, angle } = frame([204, -2.4], [617, 25.6]),
      COUNT = 14,
      span = long / COUNT,
      half = 3.4,
      floor = 8.4,
      bar = (from, to, size) => strut(b, at(...from), at(...to), size, size, STEEL, 4);
    for (let i = 0; i <= COUNT; i++) {
      const [x, , z] = at(i * span, 0, 0);
      b.moveTo(x, z, angle);
      for (const v of [-half, half]) b.round([[1.5, 0], [1.5, floor - 0.6], [1.8, floor - 0.4], [1.8, floor]], [0, 0, v], [0.36, 0.32, 0.27], { sides: 12, wall: STONE }); // prettier-ignore
      b.box([1.2, 1, half * 2], [0, floor - 1.4, 0], STEEL);
      b.moveTo(0, 0);
      if (i == COUNT) break;
      const PARTS = 10,
        high = (k) => floor + 5.6 * (1 - (2 * (k / PARTS) - 1) ** 2);
      for (const v of [-half, half])
        for (let k = 0; k < PARTS; k++) {
          const [u, w] = [(i + k / PARTS) * span, (i + (k + 1) / PARTS) * span];
          bar([u, high(k), v], [w, high(k + 1), v], 0.32);
          bar([u, floor, v], [w, floor, v], 0.3);
          if (!k) continue;
          bar([u, floor, v], [u, high(k), v], 0.14);
          if (k < PARTS - 1) {
            bar([u, floor, v], [w, high(k + 1), v], 0.09);
            bar([u, high(k), v], [w, floor, v], 0.09);
          }
        }
      const [p, q] = [i * span, (i + 1) * span];
      b.quad([at(p, floor, half), at(q, floor, half), at(q, floor, -half), at(p, floor, -half)], [0.27, 0.26, 0.25]);
    }
  },
};

/** Atal Bridge, 2022, only for people on foot: 300 metres of steel tubes like the kites of the city, with coloured cloth between them */
const WALK = [[262, 673.9], [592, 677.1]]; // prettier-ignore
const walkHigh = (u) => 6.4 + 3 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
const atal = {
  ...{ x: 0, z: 0 },
  people: Array.from({ length: 70 }, (_, i) => {
    const u = ((i * 0.618) % 1) * 0.9 + 0.05;
    return [262 + 330 * u, 675.5 + (((i * 7) % 11) - 5) * 0.7, walkHigh(u) + 0.35, i * 1.7];
  }),
  make(b) {
    const { long, at } = frame(...WALK),
      CLOTH = [[0.62, 0.06, 0.05], [0.7, 0.26, 0.03], [0.68, 0.5, 0.04], [0.08, 0.36, 0.2], [0.05, 0.25, 0.52], [0.36, 0.1, 0.4]], // prettier-ignore
      COUNT = 44,
      share = (i) => i / COUNT,
      floor = (i) => walkHigh(share(i)),
      half = (i) => 5.4 + 1.6 * Math.sin(Math.PI * share(i)), // wider in the middle
      // the tubes above rise like a wave, highest over the second half
      top = (i) => floor(i) + 1.2 + 9.6 * Math.sin(Math.PI * share(i) ** 1.35) ** 1.15,
      put = (i, y, v) => at(share(i) * long, y, v),
      bar = (from, to, size, colour = WHITE) => strut(b, from, to, size, size, colour, 6);
    for (let i = 0; i < COUNT; i++) {
      const n = i + 1;
      b.quad([put(i, floor(i), half(i)), put(n, floor(n), half(n)), put(n, floor(n), -half(n)), put(i, floor(i), -half(i))], [0.3, 0.21, 0.14]); // prettier-ignore
      b.quad([put(i, floor(i) - 0.7, -half(i)), put(n, floor(n) - 0.7, -half(n)), put(n, floor(n) - 0.7, half(n)), put(i, floor(i) - 0.7, half(i))], [0.4, 0.4, 0.4]); // prettier-ignore
      for (const side of [-1, 1]) {
        const low = (k) => put(k, floor(k), side * half(k)),
          rail = (k, y) => put(k, floor(k) + y, side * (half(k) - 0.3)),
          high = (k) => put(k, top(k), side * (half(k) + 1.9 * Math.sin(Math.PI * share(k)))),
          roof = (k) => put(k, top(k) + 1.1 * Math.sin(Math.PI * share(k)), side * half(k) * 0.42),
          colour = CLOTH[(i + (side > 0 ? 2 : 0)) % CLOTH.length];
        bar(low(i), low(n), 0.42);
        bar(high(i), high(n), 0.36);
        bar(roof(i), roof(n), 0.26);
        bar(rail(i, 1.2), rail(n, 1.2), 0.05, [0.5, 0.5, 0.5]);
        // tubes that cross between below and above
        if (i % 2 == 0) {
          bar(low(i), high(n), 0.2);
          if (n < COUNT) bar(high(n), low(n + 1), 0.2);
        }
        bar(high(i), roof(n), 0.13);
        bar(roof(i), high(n), 0.13);
        // cloth like kites in every second field, on the side and above
        const cloth = i % 2 ? [high(i), high(n), low(n)] : [low(i), high(i), high(n)];
        const inside = cloth.map((p) => p.map((v, k) => v * 0.94 + ((cloth[0][k] + cloth[1][k] + cloth[2][k]) / 3) * 0.06));
        if (i > 3 && i < COUNT - 3 && i % 3 != 1) {
          b.quad([inside[0], inside[1], inside[2], inside[2]], colour);
          b.quad([inside[2], inside[1], inside[0], inside[0]], colour);
        }
        if (i > 5 && i < COUNT - 5 && i % 2) {
          const over = [high(i), high(n), roof(n), roof(i)];
          b.quad(over, colour);
          b.quad(over.toReversed(), colour);
        }
      }
      if (i % 2 == 0) bar(put(i, top(i) + 1.1 * Math.sin(Math.PI * share(i)), -half(i) * 0.42), put(i, top(i) + 1.1 * Math.sin(Math.PI * share(i)), half(i) * 0.42), 0.13); // prettier-ignore
    }
    for (const i of [2, 11, 20, 29, 38, 43]) {
      const [x, , z] = put(i, 0, 0);
      b.tier([3.4, 9], [2.4, 7], floor(i) - 1.4, [x, 0, z], CONCRETE);
      for (const v of [-1, 1]) bar(put(i, floor(i) - 4, v * 2.4), put(i, floor(i) - 0.6, v * half(i)), 0.4);
    }
    // stairs down to the walks at both ends
    for (const [x, turn] of [[262, -1], [592, 1]]) for (let k = 0; k < 16; k++) b.box([1.6, (16 - k) * 0.4, 9], [x + turn * (k + 0.5) * 1.6, 0, 675.5], [0.5, 0.49, 0.46]); // prettier-ignore
  },
};

/** The rail bridge north of the ashram, tracks to Delhi and Mumbai */
const rail = {
  ...{ x: 0, z: 0 },
  make(b) {
    const { long, at } = frame([1860.2, -4290], [1796.4, -4740]),
      COUNT = 9,
      span = long / COUNT;
    for (let i = 0; i < COUNT; i++) {
      const [p, q] = [i * span, (i + 1) * span],
        half = 7.2,
        [low, high] = [7.2, 13.2],
        put = (k, y, v) => at(p + (k / 8) * (q - p), y, v),
        bar = (from, to, size) => strut(b, from, to, size, size, STEEL, 4);
      b.quad([at(p, low, half), at(q, low, half), at(q, low, -half), at(p, low, -half)], [0.16, 0.14, 0.12]);
      for (const v of [-half, half]) {
        for (let k = 0; k < 8; k++) {
          bar(put(k, low, v), put(k + 1, low, v), 0.45);
          if (k && k < 7) bar(put(k, high, v), put(k + 1, high, v), 0.45);
          bar(put(k, k % 2 ? high : low, v), put(k + 1, k % 2 ? low : high, v), 0.3);
        }
        for (let k = 1; k < 8; k++) if (v > 0) bar(put(k, high, -half), put(k, high, half), 0.22);
      }
      for (const v of [-3.4, -1.9, 1.9, 3.4]) bar(at(p, low + 0.15, v), at(q, low + 0.15, v), 0.08);
      const [x, , z] = at(p, 0, 0);
      if (i) b.tier([4, 18], [3, 16], low - 0.4, [x, 0, z], [0.36, 0.3, 0.24], { wall: STONE });
    }
  },
};

/** The boats of the riverfront */
const boats = {
  ...{ x: 0, z: 0 },
  make(b) {
    for (const [x, z, turn, big] of [
      [420, 260, 1.4, true],
      [350, 880, 1.7, false],
      [460, -250, 1.3, false],
      [330, -1300, 1.2, false],
      [1120, -3700, 2.4, false],
    ]) {
      // prettier-ignore
      b.moveTo(x, z, turn);
      const [long, wide] = big ? [30, 9] : [9, 3];
      b.tier([long * 0.86, wide * 0.8], [long, wide], big ? 2 : 1, [0, 0, 0], WHITE);
      b.box(
        [long * 0.6, big ? 3 : 0.2, wide * 0.7],
        [-long * 0.05, big ? 2 : 2.4, 0],
        big ? [0.05, 0.08, 0.1] : [0.5, 0.1, 0.06],
      );
      if (big) b.box([long * 0.66, 0.3, wide * 0.8], [-long * 0.05, 5, 0], WHITE);
      else for (const u of [-0.3, 0.2]) for (const v of [-0.3, 0.3]) b.box([0.08, 1.5, 0.08], [long * u, 1, wide * v], DARK);
    }
    b.moveTo(0, 0);
  },
};

export const BRIDGES = ROADS;
export const RIVER = [roads, ellis, atal, rail, boats];
