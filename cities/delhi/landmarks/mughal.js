import { grown, isWithin, level, rim } from '../../../src/engine/city/airport-parts.js';
import { ARCADE, NICHES, PANELS, SCRIPT, STRIPES, WATER } from '../../../src/engine/city/landmark-builder.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { chhatri, oval } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import OUTLINES from './outlines.json';

/* What Shah Jahan and those before him built. Outlines and heights from OpenStreetMap, looks after photos on Wikimedia Commons */

export const RED = [0.2, 0.108, 0.092], // red sandstone
  DARK_RED = [0.125, 0.07, 0.062],
  BUFF = [0.3, 0.223, 0.175],
  MARBLE = [0.7, 0.68, 0.63],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; // prettier-ignore
const PLASTER = [0.44, 0.35, 0.27],
  WET = [0.035, 0.08, 0.075];
const open = (x, z, angle, wide, deep, isClear = false) => ({ x, z, angle, room: [wide, deep], isClear, boxes: [], make() {} });

/* The Red Fort: 2.4 km of wall, a gate with a yard before it, and what is left of the palace */
const WALL = [[2143, -2672], [2124, -2384], [2199, -2298], [2271, -2293], [2317, -2290], [2529, -2275], [2609, -2349], [2616, -2358], [2627, -2537], [2637, -2700], [2641, -2794], [2654, -2986], [2655, -3003], [2574, -3092], [2389, -3224], [2306, -3217], [2254, -3112], [2168, -3030], [2146, -2742]], // prettier-ignore
  LAND_WALL = 18,
  RIVER_WALL = 9;
const isByTheRiver = ([ax], [bx]) => ax > 2600 && bx > 2560;

/** A wall that leans back a little, with a ledge on which the battlements stand */
const fortWall = (b, from, to, high) => {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]),
    [nx, nz] = [(to[1] - from[1]) / long, -(to[0] - from[0]) / long],
    line = (out) => [from, to].map(([x, z]) => [x + nx * out, z + nz * out]),
    face = (out, low, back, up, colour = RED, look = {}) => {
      const [[a, b_], [c, d]] = [line(out), line(back)];
      b.quad([[a[0], low, a[1]], [b_[0], low, b_[1]], [d[0], up, d[1]], [c[0], up, c[1]]], colour, look); // prettier-ignore
    };
  for (const side of [1, -1]) {
    face(side * 3, 0, side * 2.6, 2.2, DARK_RED);
    face(side * 2.6, 2.2, side * 2, high - 1.4);
    face(side * 2, high - 1.4, side * 2.5, high - 1.1, DARK_RED);
    face(side * 2.5, high - 1.1, side * 2.5, high - 0.5);
    face(side * 2.5, high - 0.5, side * 2.1, high - 0.3, DARK_RED);
    part.merlons(b, line(side * 2.1), high - 0.3, RED, { high: 2.4, every: 2.5, isLine: true });
  }
  face(2.1, high - 0.2, -2.1, high - 0.2, DARK_RED);
};
const bastion = (b, [x, z], high, radius = 7.4) => {
  b.round([[radius * 1.12, 0], [radius * 1.06, 2.2], [radius, high - 0.6], [radius * 1.08, high - 0.2], [radius * 1.08, high + 0.6], [radius, high + 0.8], [radius, high + 1], [0, high + 1]], [x, 0, z], RED, { sides: 16 }); // prettier-ignore
  part.merlons(b, oval(radius * 2, radius * 2, 16, x, z), high + 0.8, RED, { high: 2, every: 1.4 });
  chhatri(b, radius * 0.42, 8.4, [x, high + 1, z], RED, { dome: RED });
};
/** Turrets with a pavilion, eight sides */
const turret = (b, [x, y, z], radius, high, { dome = MARBLE, look = { wall: NICHES } } = {}) => {
  b.round([[radius * 1.06, 0], [radius * 1.06, 1.4], [radius, 1.8], [radius * 0.96, high - 1.4], [radius * 1.12, high - 0.8], [radius * 1.12, high], [0, high]], [x, y, z], RED, { sides: 8, ...look }); // prettier-ignore
  part.merlons(b, oval(radius * 2.2, radius * 2.2, 8, x, z), y + high, RED, { high: 1.1, every: 1 });
  chhatri(b, radius * 0.78, radius * 2, [x, y + high, z], RED, { dome });
};
const flag = (b, at, high, wide) => {
  const [x, y, z] = at;
  b.round([[0.16, 0], [0.09, high]], at, [0.62, 0.62, 0.63], { sides: 6 }); // prettier-ignore
  [[0.62, 0.2, 0.02], [0.75, 0.75, 0.75], [0.02, 0.22, 0.05]].forEach((colour, i) => b.box([wide, wide * 0.22, 0.06], [x + wide / 2, y + high - 0.3 - (i + 1) * wide * 0.22, z], colour)); // prettier-ignore
};

/** Lahori Gate, 34 metres to the top of its turrets. Its yard, with a wall around it, was put before it by Aurangzeb */
const lahoriGate = {
  people: crowd([-26, 66, 30, 120], 40),
  ...{ x: 2153, z: -2704, angle: 1.6, room: [96, 130], isClear: true },
  boxes: [
    [0, 0, 44, 20, 26],
    [0, 38, 62, 44, 12],
  ],
  make(b) {
    const { x, z, angle } = lahoriGate;
    b.box([48, 18, 18], [0, 0, -2], RED);
    part.portal(b, { wide: 20, high: 24, thick: 9, deep: 4, open: 9, spring: 8.4, rise: 6, at: [0, 0, 7], colour: RED, trim: PLASTER, frame: 0.35, door: [5.4, 6, 3] }); // prettier-ignore
    b.box([18, 0.5, 1.6], [0, 17, 11.6], DARK_RED);
    // a screen of small domes between two slim towers
    b.box([18, 1.2, 4], [0, 24, 8], RED);
    for (let i = -3; i <= 3; i++) chhatri(b, 1.12, 4.6, [i * 2.3, 25.2, 8], RED, { dome: MARBLE, columns: 6 });
    for (const side of [-1, 1]) {
      turret(b, [side * 17, 0, 8], 6.6, 24);
      b.round([[0.85, 0], [0.7, 31], [1.05, 31.4], [1.05, 32], [0.6, 32.1], [0.6, 33.4], [0.8, 33.8], [0.1, 35.4], [0, 36.4]], [side * 9.8, 0, 11.6], RED, { sides: 10 }); // prettier-ignore
      part.merlons(b, [[side * 22 - 3, 6.4], [side * 22 + 3, 6.4]], 18, RED, { isLine: true }); // prettier-ignore
    }
    flag(b, [0, 29, 5], 12, 5.4);
    // the wall of the yard
    b.moveTo(0, 0);
    const front = [[2142, -2673], [2099, -2671], [2097, -2744], [2144, -2741]]; // prettier-ignore
    for (let i = 1; i < front.length; i++) fortWall(b, front[i], front[i - 1], 12);
    for (const place of [front[1], front[2]]) bastion(b, place, 12, 5.2);
    b.moveTo(2118, -2744, Math.PI);
    part.portal(b, { wide: 13, high: 14.6, thick: 7, open: 6, spring: 5.6, rise: 4, at: [0, 0, 0], colour: RED, trim: PLASTER, frame: 0.25, isOpen: true }); // prettier-ignore
    b.moveTo(x, z, angle);
  },
};

/** Houses of the British army: two floors of verandas under a roof with a wide edge */
const barracks = (b, outline, floors) => {
  const high = 1 + floors * 4.6;
  b.walls(outline, 0, 1, DARK_RED);
  b.walls(outline, 1, floors * 4.6, PLASTER, { wall: ARCADE, bay: 3.6, storey: 4.6 }, false);
  for (let i = 1; i <= floors; i++) rim(b, outline, 1 + i * 4.6 - 0.35, [[0, 0], [0.35, 0], [0.35, 0.35], [0, 0.35]], RED); // prettier-ignore
  rim(b, outline, high, [[0, 0], [0.7, 0.05], [0.7, 0.4], [0, 0.5], [0, 1.2], [-0.4, 1.2], [-0.4, 0.4]], PLASTER); // prettier-ignore
  level(b, grown(outline, -0.3), high + 0.4, [0.2, 0.17, 0.145]);
};

/** Not in a house, seen from the middle of the fort */
const isOnGrass = (x, z) =>
  isWithin(WALL, x + 2390, z - 2750) &&
  !OUTLINES.redFort.some(([, outline]) => isWithin(grown(outline, 6), x + 2390, z - 2750)) &&
  !(z > 20 && z < 96) &&
  !(x > 118 && x < 240 && z > -270 && z < 60);
const redFort = {
  ...{ x: 2390, z: -2750, angle: 0, room: [560, 990] },
  boxes: [
    ...OUTLINES.redFort.map(([floors, outline]) => {
      const [xs, zs] = [0, 1].map((k) => outline.map((p) => p[k])),
        [x, z, toX, toZ] = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
      return [(x + toX) / 2 - 2390, (z + toZ) / 2 + 2750, toX - x - 3, toZ - z - 3, floors * 4.6];
    }),
    [110, 65, 24, 50, 11],
    [-178, 48, 96, 26, 9],
    [-15, 58, 14, 28, 15],
    [230, 70, 22, 48, 8],
    [236, 20, 22, 20, 8],
    [238, -18, 20, 28, 9],
  ],
  people: [
    ...crowd([-150, 20, 60, 80], 50, { isFree: (x, z) => Math.abs(z - 58) < 8 && x > -110 }),
    ...crowd([70, 20, 80, 110], 14, { seed: 3 }),
  ],
  trees: [
    // along the lawns, which the avenue from the gate to the hall of the people divides
    ...[-1, 1].flatMap((side) => [...rowOfTrees([-100, 60 + side * 24], [-28, 57 + side * 24], 12, { high: 9 }), ...rowOfTrees([2, 58 + side * 34], [92, 56 + side * 34], 13, { high: 8 })]), // prettier-ignore
    ...rowOfTrees([-222, -250], [-232, 10], 14, { high: 10 }),
    ...rowOfTrees([-236, 110], [-250, 330], 14, { high: 10 }),
    ...[-1, 1].flatMap((side) => rowOfTrees([176 + side * 50, -232], [176 + side * 50, -92], 12, { kind: 'tall', high: 6 })),
    ...scatterTrees([-210, -400, 70, -120], 46, { high: [7, 13], isFree: isOnGrass }),
    ...scatterTrees([-210, 110, 230, 420], 80, { high: [7, 13], isFree: isOnGrass, seed: 4 }),
    ...scatterTrees([110, -330, 240, 60], 26, { high: [6, 11], isFree: isOnGrass, seed: 6 }),
  ],
  make(b) {
    b.moveTo(0, 0);
    WALL.slice(1).forEach((to, i) => {
      const from = WALL[i];
      if (isByTheRiver(from, to)) fortWall(b, from, to, RIVER_WALL);
      else {
        fortWall(b, from, to, LAND_WALL);
        // towers at the bends and every 90 metres
        const count = Math.max(1, Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / 95));
        for (let k = 0; k < count; k++)
          if (i || k) bastion(b, [0, 1].map((n) => from[n] + ((to[n] - from[n]) * k) / count), LAND_WALL - 1); // prettier-ignore
      }
    });
    for (const [px, pz] of [[2654, -2992], [2612, -2352]]) turret(b, [px, 0, pz], 8, 11); // prettier-ignore
    // Delhi Gate in the south
    b.moveTo(2294, -2296, 0.055);
    b.box([44, 18, 14], [0, 0, 0], RED);
    part.portal(b, { wide: 17, high: 22, thick: 8, open: 8, spring: 7.4, rise: 5, at: [0, 0, 6], colour: RED, trim: PLASTER, frame: 0.3 }); // prettier-ignore
    for (const side of [-1, 1]) turret(b, [side * 15, 0, 6], 6, 22);
    for (let i = -2; i <= 2; i++) chhatri(b, 1.1, 4.2, [i * 2.6, 22.3, 6], RED, { dome: MARBLE, columns: 6 });

    b.moveTo(0, 0);
    for (const [floors, outline] of OUTLINES.redFort) barracks(b, outline, floors);

    // the covered bazaar behind the gate, with an open eight-sided yard in its middle
    for (const px of [2182.5, 2242]) {
      b.moveTo(px, -2702.4, 0.047);
      b.box([36, 8.4, 24], [0, 0, 0], RED, { wall: ARCADE, bay: 4, storey: 4.2 });
      b.vault([36, 13, 5], [0, 8.4, 0], [0.3, 0.24, 0.19]);
      for (const end of [-1, 1]) {
        b.moveTo(px + end * 18, -2702.4 + end * 0.85, 0.047 - (end * Math.PI) / 2);
        part.portal(b, { wide: 15, high: 13.6, thick: 1.6, deep: 1.4, open: 8, spring: 5, rise: 4.4, at: [0, 0, 0], colour: RED, trim: PLASTER, frame: 0.25 }); // prettier-ignore
      }
    }
    // Naubat Khana, where the drums were beaten
    for (const turn of [0, Math.PI]) {
      b.moveTo(2375.2, -2692, 0.05 + Math.PI / 2 + turn);
      part.portal(b, { wide: 10, high: 15.4, thick: 6.8, open: 5.2, spring: 6, rise: 3.4, at: [0, 0, 3.8], colour: RED, trim: PLASTER, frame: 0.25, isOpen: true }); // prettier-ignore
      for (const side of [-1, 1]) b.box([10, 13, 6.8], [side * 9.8, 0, 3.4], RED, { wall: PANELS, bay: 5, storey: 6.5 });
      for (const side of [-1, 1]) chhatri(b, 1.7, 5.4, [side * 12.6, 13, 4], RED, { dome: MARBLE });
    }
    b.moveTo(2375.2, -2692, 0.05 + Math.PI / 2);
    part.eaves(b, corners.map(([sx, sz]) => [sx * 14.8, sz * 7.2]), 12.4, RED, { out: 1.4 }); // prettier-ignore
    // the hall where everybody could speak to the Emperor, 9 arches wide
    const top =
      (colour, dome = colour) =>
      (px, y, pz) =>
        chhatri(b, 1.5, 5, [px, y, pz], colour, { dome });
    part.hall(b, { x: 2500, z: -2685, angle: Math.PI / 2 + 0.05, size: [54, 22], high: 8.4, bays: [9, 3], colour: RED, roof: BUFF, chhatri: (px, y, pz) => pz > 0 && top(RED)(px, y, pz) }); // prettier-ignore
    // along the river: Mumtaz Mahal, the Palace of Colours, the private rooms, the private hall, the baths
    const white = { colour: MARBLE, kind: 'cusped', columns: 0.34 };
    part.hall(b, { ...white, x: 2613, z: -2551.6, angle: 0.05, size: [25, 27], high: 6.6, bays: [5, 5] });
    part.hall(b, { ...white, x: 2623.3, z: -2680, angle: Math.PI / 2 + 0.05, size: [47, 21], high: 7.2, bays: [5, 3], chhatri: top(MARBLE) }); // prettier-ignore
    part.hall(b, { ...white, x: 2626.5, z: -2730, angle: Math.PI / 2 + 0.05, size: [19, 19], high: 6.8, bays: [3, 3] });
    b.moveTo(0, 0);
    turret(b, [2640.4, 0, -2729], 3.8, 9.4);
    part.hall(b, { ...white, x: 2628, z: -2767.6, angle: Math.PI / 2 + 0.04, size: [28, 20], high: 7.4, bays: [5, 3], chhatri: top(MARBLE) }); // prettier-ignore
    b.moveTo(2627, -2805, 0.03);
    b.box([24, 6.4, 19], [0, 0, 0], MARBLE, { wall: NICHES, bay: 4, storey: 6.4 });
    for (const px of [-7, 0, 7]) part.bulb(b, 2.4, 1.8, [px, 6.4, 0], MARBLE, { isLow: true, sides: 16, finial: 0 });
    // the Pearl Mosque
    b.moveTo(2585.6, -2809, Math.PI / 2 + 0.02);
    b.box([15, 6.6, 20], [0, 0, 0], RED, { wall: NICHES, bay: 4, storey: 6.6 });
    b.box([11, 7.6, 6], [0, 0, -5], MARBLE);
    for (const px of [-3.6, 0, 3.6])
      part.bulb(b, px ? 1.7 : 2.1, px ? 3.4 : 4.4, [px, 7.6, -5], MARBLE, { sides: 18, finial: 1.4 });
    // the Life-giving Garden: the pavilions Sawan and Bhadon, and Zafar's house in the pond
    for (const pz of [-2990, -2836]) part.hall(b, { ...white, x: 2566, z: pz, angle: 0.055, size: [14, 11], high: 5.4, bays: [3, 3], inner: 2 }); // prettier-ignore
    b.moveTo(2566, -2912, 0.055);
    part.pond(b, corners.map(([sx, sz]) => [sx * 27, sz * 27]), 0.35, RED, { colour: WET, wall: WATER }); // prettier-ignore
    part.hall(b, { x: 2566, z: -2912, angle: 0.055, size: [17, 14], high: 5.6, bays: [5, 3], colour: RED, inner: 2 });
  },
};

const HALL_OF_PRAYER = 80;
const jamaMasjid = {
  people: [
    ...crowd([-26, -40, 44, 40], 60, { y: 9, isFree: (x, z) => Math.abs(x - 2) > 11 || Math.abs(z) > 11 }),
    ...crowd([80, -40, 110, 40], 30, { seed: 7 }),
  ],
  trees: [...rowOfTrees([72, -74], [112, -74], 12, { high: 8 }), ...rowOfTrees([72, 74], [112, 74], 12, { high: 8 }), ...rowOfTrees([-60, 78], [60, 78], 15, { high: 8 }), ...rowOfTrees([-60, -78], [60, -78], 15, { high: 8 })], // prettier-ignore
  ...{ x: 1640, z: -2127, angle: -0.03, room: [150, 140], isClear: true },
  boxes: [
    [-53, 0, 28, 80, 26],
    [-53, 0, 20, 20, 44],
    [-53, -21, 15, 15, 38],
    [-53, 21, 15, 15, 38],
    [-41, -41, 6, 6, 48],
    [-41, 41, 6, 6, 48],
    [2, 0, 100, 98, 9],
    [50, 0, 11, 24, 27],
    [2, 48, 24, 11, 24],
    [2, -48, 24, 11, 24],
  ],
  make(b) {
    const { x, z, angle } = jamaMasjid,
      up = 9,
      floor = [0.25, 0.155, 0.13];
    // a rock under it, cased in red stone
    b.box([124, up - 0.3, 100], [-9, 0, 0], RED, { wall: NICHES, bay: 6, storey: up }, floor);
    b.box([125, 0.3, 101], [-9, up - 0.3, 0], DARK_RED, {}, floor);
    // slabs in rows for prayer, and the pond in the middle
    for (let i = -10; i <= 10; i++) b.box([0.14, 0.02, 86], [2 + i * 4, up, 0], DARK_RED);
    part.pond(b, corners.map(([sx, sz]) => [2 + sx * 8, sz * 8]), up + 0.4, MARBLE, { colour: WET, wall: WATER }); // prettier-ignore
    b.box([18, 0.06, 90], [-31, up, 0], [0.5, 0.42, 0.34]);
    // three gates with steps, and open arcades between them
    for (const [turn, away, high, wide] of [
      [Math.PI / 2, 50, 18, 24],
      [0, 48, 15, 22],
      [Math.PI, 48, 15, 22],
    ]) {
      // away from the yard is +z here
      b.moveTo(x + 2 * Math.cos(angle), z + 2 * Math.sin(angle), angle - turn);
      part.flight(b, wide + 12, up - 0.2, [0, 0, away + 5.6], floor, { going: 0.62, rise: 0.5, splay: 0.35 });
      for (const [side, front] of [
        [0, away],
        [Math.PI, -away],
      ]) {
        b.moveTo(x + 2 * Math.cos(angle), z + 2 * Math.sin(angle), angle - turn + side);
        const gate = { at: [0, up, front + 2.6], colour: RED, trim: PLASTER, thick: 5.2, deep: 2.2, frame: 0.2 };
        part.portal(b, { ...gate, wide: wide * 0.46, high, open: 7.4, spring: high * 0.42, rise: high * 0.26 });
        // three floors of windows beside it
        for (const end of [-1, 1])
          b.box([wide * 0.27, high, 5.2], [end * wide * 0.365, up, front + 2.6], RED, { wall: NICHES, bay: wide * 0.27, storey: high / 3 }); // prettier-ignore
      }
      b.moveTo(x + 2 * Math.cos(angle), z + 2 * Math.sin(angle), angle - turn);
      const roof = corners.map(([sx, sz]) => [(sx * wide) / 2, away + sz * 5.2]);
      part.merlons(b, roof, up + high, RED, { high: 1.3, every: 1.3 });
      b.box([wide * 0.42, 1.6, 1.6], [0, up + high, away + 4], RED);
      for (let i = -3; i <= 3; i++) chhatri(b, 0.62, 2.7, [i * 1.42, up + high + 1.6, away + 4], RED, { dome: MARBLE, columns: 4 }); // prettier-ignore
      for (const [cx, cz] of roof) {
        b.round([[0.5, -high], [0.42, 2.4], [0.7, 2.6], [0.7, 3]], [cx, up + high, cz], RED, { sides: 8 }); // prettier-ignore
        chhatri(b, 0.72, 2.8, [cx, up + high + 3, cz], MARBLE, { columns: 6 });
      }
      for (const end of [-1, 1]) {
        const long = 48 - wide / 2 - 3;
        part.arcade(b, { long, high: 6.6, deep: 5, bays: 8, at: [end * (wide / 2 + long / 2), up, away - 0.6], colour: RED, isOpen: true, columns: 0.32, kind: 'cusped', roof: 0.5, hasEnds: false }); // prettier-ignore
        part.merlons(b, [[end > 0 ? wide / 2 : -48, away + 2.2], [end > 0 ? 48 : -wide / 2, away + 2.2]], up + 7.1, RED, { high: 1, every: 1.1, isLine: true }); // prettier-ignore
      }
    }
    b.moveTo(x, z, angle);
    for (const side of [-1, 1]) {
      b.box([6, 7.4, 6], [51, up, side * 48], RED, { wall: NICHES, bay: 3, storey: 7.4 });
      chhatri(b, 3, 8.6, [51, up + 7.4, side * 48], RED, { dome: MARBLE });
    }

    // the hall of prayer looks at them from the west
    b.moveTo(x - 53 * Math.cos(angle), z - 53 * Math.sin(angle), angle - Math.PI / 2);
    b.box([HALL_OF_PRAYER, 12.6, 22], [0, up, -3], DARK_RED);
    b.box([HALL_OF_PRAYER + 3, 1, 32], [0, up, 0], [0.5, 0.4, 0.32]);
    for (const side of [-1, 1]) {
      const long = 27,
        at = [side * 23.8, up + 1, 9.5];
      part.arcade(b, { long, high: 9, deep: 6, bays: 5, at, colour: MARBLE, trim: DARK_RED, kind: 'cusped', share: 0.72, spring: 0.44, rise: 0.36, roof: 0 }); // prettier-ignore
      // panels of black writing on white marble above every arch
      b.box([long, 3.2, 6], [at[0], up + 10, 9.5], RED);
      for (let i = 0; i < 5; i++) b.box([4.4, 1.7, 0.16], [at[0] + (i - 2) * 5.4, up + 10.7, 12.56], [0.62, 0.6, 0.56], { wall: SCRIPT }); // prettier-ignore
      part.eaves(b, corners.map(([sx, sz]) => [at[0] + (sx * long) / 2, 9.5 + sz * 3]), up + 13.4, RED, { out: 1.2, drop: 0.35 }); // prettier-ignore
      part.merlons(b, [[at[0] - long / 2, 12.4], [at[0] + long / 2, 12.4]], up + 13.4, MARBLE, { high: 1.5, every: 1.35, isLine: true }); // prettier-ignore
      // fluted towers of red stone and white marble, 40 metres
      const tower = [side * 40, up, 11],
        line = [[2.9, 0], [2.5, 12], [2.35, 13], [2.25, 23], [2.1, 24], [2, 33]]; // prettier-ignore
      part.ribbed(b, line, tower, [RED, MARBLE], { ribs: 14, depth: 0.07 });
      for (const [balcony, r] of [
        [12.4, 2.5],
        [23.4, 2.3],
        [33, 2.1],
      ]) {
        b.round([[r, -1.4], [r * 1.5, -0.3], [r * 1.5, 0], [0, 0]], [tower[0], up + balcony, 11], RED, { sides: 20 }); // prettier-ignore
        b.round([[r * 1.45, 0], [r * 1.45, 0.9]], [tower[0], up + balcony, 11], MARBLE, { sides: 20 }); // prettier-ignore
      }
      chhatri(b, 1.9, 7, [tower[0], up + 33, 11], MARBLE, { columns: 8 });
      // small towers beside the great arch
      b.round([[1.2, 0], [1.1, 24], [1.5, 24.4], [1.5, 25]], [side * 10.4, up, 13.6], RED, { sides: 12 }); // prettier-ignore
      chhatri(b, 1.15, 4.4, [side * 10.4, up + 25, 13.6], MARBLE, { columns: 6 });
    }
    part.portal(b, { wide: 20, high: 23.4, thick: 9, deep: 6, open: 12.4, spring: 10, rise: 7.6, at: [0, up + 1, 10], colour: MARBLE, trim: RED, frame: 0.7, door: [6, 6, 4], inside: [0.32, 0.22, 0.175] }); // prettier-ignore
    part.merlons(b, corners.map(([sx, sz]) => [sx * 9.8, 10 + sz * 4.4]), up + 24.4, MARBLE, { high: 1.5, every: 1.4 }); // prettier-ignore
    for (const [px, r, drum] of [
      [-21, 7.4, 4],
      [0, 9, 9],
      [21, 7.4, 4],
    ]) {
      const foot = up + 12.6;
      b.round([[r * 0.88, 0], [r * 0.88, drum - 0.6], [r * 0.96, drum - 0.4], [r * 0.96, drum]], [px, foot, -4], MARBLE, { sides: 32, wall: NICHES, windows: 16 }); // prettier-ignore
      const look = { wall: STRIPES, windows: 26, inMetres: true };
      part.bulb(b, r, r * 1.55, [px, foot + drum, -4], MARBLE, { sides: 39, look, finial: r * 0.62 });
    }
  },
};

/** Four rounds of an arch in a wall: a tomb of the Mughals. Its middle is at x, z */
const HUMAYUN = { x: 3319.3, z: 4234.6, angle: -0.02 };
/** Char Bagh: every lawn between the paths has trees, the paths and the front of the tomb are free */
const isOnLawn = (x, z) =>
  Math.max(Math.abs(x), Math.abs(z)) > 74 &&
  [-112, -58, 3, 59, 117].every((path) => Math.abs(x - path) > 9 && Math.abs(z - path) > 9);
const humayun = {
  ...HUMAYUN,
  ...{ room: [420, 400] },
  people: [...crowd([-170, 4, -52, 14], 26), ...crowd([-46, -46, 46, 46], 20, { y: 7, seed: 3, isFree: (x, z) => Math.max(Math.abs(x), Math.abs(z)) > 30 })], // prettier-ignore
  trees: scatterTrees([-172, -168, 176, 200], 230, {
    kinds: ['round', 'umbrella', 'palm', 'tall', 'round'],
    high: [6, 14],
    isFree: isOnLawn,
  }),
  boxes: [
    [0, 0, 96, 96, 7],
    [0, 0, 47, 47, 23],
    [0, 0, 21, 21, 46],
    [-178, 10, 20, 26, 16],
    [12, 192, 24, 26, 15],
    [123, 113, 24, 24, 12],
  ],
  make(b) {
    const { x, z, angle } = HUMAYUN,
      up = 7,
      white = MARBLE,
      cutCorner = (half, by) => corners.flatMap(([sx, sz]) => {
        const [one, two] = [[sx * (half - by), sz * half], [sx * half, sz * (half - by)]]; // prettier-ignore
        return sx * sz > 0 ? [two, one] : [one, two];
      }); // prettier-ignore
    b.walls(cutCorner(51, 7), 0, 0.9, BUFF);
    b.walls(cutCorner(44.4, 5), 0.9, up - 1, DARK_RED, {}, false);
    b.walls(cutCorner(48.4, 6), up - 0.5, 0.5, [0.34, 0.25, 0.2], {}, [0.27, 0.185, 0.15]);
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      // 8 rooms on each side of the stairs, their arches edged with marble
      for (const end of [-1, 1]) {
        part.arcade(b, { long: 38.6, high: up - 1.4, deep: 4, bays: 8, at: [end * 22.4, 0.9, 46.2], colour: RED, trim: white, share: 0.6, spring: 0.44, rise: 0.36, roof: 0 }); // prettier-ignore
      }
      part.portal(b, { wide: 6.2, high: up - 1.4, thick: 4.4, deep: 3, open: 3.4, spring: 2.8, rise: 1.8, at: [0, 0.9, 46.2], colour: RED, trim: white, frame: 0.18 }); // prettier-ignore
      b.walls([[41.7, 48.2], [48.2, 41.7], [44, 38], [38, 44]], 0.9, up - 1.4, RED, { wall: PANELS, bay: 9, storey: up }); // prettier-ignore
      part.balustrade(b, [-42, 48], [42, 48], up, RED, { high: 0.8, every: 1.4 });
      part.balustrade(b, [42, 48], [48, 42], up, RED, { high: 0.8, every: 1.4 });

      // the tomb: a high arch in the middle, a lower wing on both sides, corners cut off
      const wall = { wall: PANELS };
      part.portal(b, { wide: 15, high: 17.6, thick: 6, deep: 4.4, open: 9, spring: 7.6, rise: 5.6, at: [0, up, 17.8], colour: RED, trim: white, frame: 0.5, door: [4.6, 4.6, 2.6], inside: [0.26, 0.16, 0.13] }); // prettier-ignore
      part.merlons(b, corners.map(([sx, sz]) => [sx * 7.4, 17.8 + sz * 2.9]), up + 17.6, RED, { high: 0.9, every: 1.1 }); // prettier-ignore
      for (const end of [-1, 1]) {
        part.portal(b, { wide: 11, high: 14.2, thick: 5, deep: 2.6, open: 5.8, spring: 6.4, rise: 4, at: [end * 13, up, 21], colour: RED, trim: white, frame: 0.34, door: [2.6, 3.4, 1.8] }); // prettier-ignore
        // a slim white-topped pillar on each edge of the high arch
        b.round([[0.34, 0], [0.3, 20], [0.5, 20.3], [0.1, 21.6], [0, 22]], [end * 7.6, up, 21], white, { sides: 8 }); // prettier-ignore
      }
      b.walls([[18.5, 23.5], [23.5, 18.5], [20, 15], [15, 20]], up, 14.2, RED, { ...wall, bay: 7, storey: 7.1 }); // prettier-ignore
      // pavilions: large ones on the wings, small ones beside the arch
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      chhatri(b, 3.1, 8, [15, up + 14.4, 15], RED, { dome: [0.52, 0.47, 0.4] });
      for (const end of [-1, 1])
        chhatri(b, 1.25, 4.4, [end * 5.4, up + 17.6, 14.4], RED, { dome: [0.52, 0.47, 0.4], columns: 6 });
    }
    b.moveTo(x, z, angle);
    const body = cutCorner(23.4, 5);
    b.walls(body.map(([px, pz]) => [px * 0.9, pz * 0.9]), up, 14.2, DARK_RED, {}, [0.3, 0.23, 0.185]); // prettier-ignore
    rim(b, body, up + 13.6, [[0, 0], [0.5, 0.2], [0.5, 0.6], [0, 0.7]], white); // prettier-ignore
    b.round([[11.4, 0], [11.4, 9.4]], [0, up + 12, 0], RED, { sides: 32, wall: PANELS, windows: 16 }); // prettier-ignore
    b.round([[11.4, 0], [12, 0.3], [12, 0.9], [11, 1.2]], [0, up + 21, 0], white, { sides: 32 }); // prettier-ignore
    part.bulb(b, 10.4, 15, [0, up + 22, 0], [0.68, 0.655, 0.6], { sides: 40, finial: 5.4 });

    // the gates in the west and the south, and the tomb of the barber
    for (const [gx, gz, turn, wide] of [
      [3139, 4245, Math.PI / 2, 24],
      [3331.6, 4425, Math.PI, 26],
    ]) {
      for (const half of [0, Math.PI]) {
        b.moveTo(gx, gz, angle + turn + half);
        part.portal(b, { wide: 10, high: 14, thick: 5, open: 5.6, spring: 5.4, rise: 3.6, at: [0, 0, 4.6], colour: RED, trim: white, frame: 0.3, isOpen: true }); // prettier-ignore
        for (const end of [-1, 1]) b.box([(wide - 10) / 2, 10.6, 7], [(end * (wide + 10)) / 4, 0, 3.5], PLASTER, { wall: PANELS, bay: 3.6, storey: 5.3 }); // prettier-ignore
        for (const end of [-1, 1]) chhatri(b, 1.2, 4.2, [end * 4, 14.2, 4.6], RED, { dome: white, columns: 6 });
      }
    }
    b.moveTo(3442, 4348, angle);
    b.box([25, 2, 25], [0, 0, 0], RED, { wall: ARCADE, bay: 3, storey: 2 });
    b.box([12, 8, 12], [0, 2, 0], RED, { wall: PANELS, bay: 6, storey: 8 });
    part.bulb(b, 5.2, 6.4, [0, 10.6, 0], [0.5, 0.42, 0.33], { sides: 24 });
    for (const [sx, sz] of corners) chhatri(b, 1, 3.4, [sx * 5, 10, sz * 5], RED, { columns: 6 });
    b.moveTo(3322.5, 4068, angle);
    b.box([10, 5, 10], [0, 0, 0], RED, { wall: PANELS, bay: 3.4, storey: 5 });
    // the wall of the garden, and a pond where two canals meet
    b.moveTo(0, 0);
    const garden = [[3146, 4064], [3488, 4064], [3500, 4225], [3503, 4341], [3500, 4442], [3158, 4452]]; // prettier-ignore
    garden.forEach((from, i) => {
      const to = garden[(i + 1) % garden.length],
        long = Math.hypot(to[0] - from[0], to[1] - from[1]),
        at = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
      b.moveTo(at[0], at[1], Math.atan2(to[1] - from[1], to[0] - from[0]));
      b.box([long, 4.4, 1.1], [0, 0, 0], [0.23, 0.18, 0.145]);
      part.merlons(b, [[-long / 2, 0], [long / 2, 0]], 4.4, [0.23, 0.18, 0.145], { high: 0.9, isLine: true }); // prettier-ignore
    });
    for (const [px, pz] of [
      [3207, 4240],
      [3321, 4122],
      [3440.5, 4234.5],
      [3327, 4351],
      [3209, 4299],
      [3211.5, 4352],
      [3209, 4180],
      [3434, 4180],
      [3438, 4122],
      [3209, 4122],
    ]) {
      b.moveTo(px, pz, angle);
      part.pond(b, corners.map(([sx, sz]) => [sx * 5.4, sz * 5.4]), 0.2, [0.3, 0.22, 0.18], { colour: WET, wall: WATER }); // prettier-ignore
    }
  },
};

const SAFDARJUNG = { x: -596, z: 4684, angle: -0.05 };
const safdarjung = {
  ...SAFDARJUNG,
  ...{ room: [300, 340] },
  trees: [0, 1, 2, 3].flatMap((side) => {
    const turned = (px, pz) => [[px, pz], [pz, px], [px, -pz], [-pz, px]][side]; // prettier-ignore
    return [-1, 1].flatMap((end) => rowOfTrees(turned(end * 11, 36), turned(end * 11, 126), 7.5, { kind: 'palm', high: 11 }));
  }).concat(scatterTrees([-130, -130, 130, 130], 150, { high: [6, 12], isFree: (x, z) => Math.min(Math.abs(x), Math.abs(z)) > 22 })), // prettier-ignore
  people: crowd([20, -6, 120, 6], 20, { isFree: (x, z) => x > 34 && Math.abs(z) > 5 }),
  boxes: [
    [0, 0, 56, 56, 3.4],
    [0, 0, 28, 28, 22],
    [0, 0, 14, 14, 36],
  ],
  make(b) {
    const { x, z, angle } = SAFDARJUNG,
      up = 3.6,
      wall = [0.27, 0.155, 0.125],
      trim = [0.52, 0.43, 0.34];
    b.box([52, up - 0.4, 52], [0, 0, 0], DARK_RED);
    b.box([57, 0.4, 57], [0, up - 0.4, 0], RED, {}, [0.27, 0.185, 0.15]);
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      part.arcade(b, { long: 56, high: up - 0.4, deep: 3, bays: 17, at: [0, 0, 26.4], colour: RED, share: 0.7, spring: 0.4, rise: 0.4, roof: 0, hasEnds: false }); // prettier-ignore
      part.portal(b, { wide: 11, high: 16.4, thick: 4, deep: 3, open: 6.4, spring: 7, rise: 4.4, at: [0, up, 12.4], colour: wall, trim, frame: 0.36, kind: 'cusped' }); // prettier-ignore
      for (const end of [-1, 1]) {
        // two storeys of windows beside it
        for (const [low, high] of [[0, 7], [7, 6.4]])
          part.portal(b, { wide: 6.4, high, thick: 3, deep: 1.6, open: 3.4, spring: high * 0.42, rise: high * 0.24, at: [end * 8.7, up + low, 12.4], colour: wall, trim, frame: 0.2, door: false }); // prettier-ignore
        chhatri(b, 0.9, 3.2, [end * 4.4, up + 16.6, 12.4], wall, { dome: trim, columns: 6 });
      }
      part.merlons(b, [[-5.4, 14.3], [5.4, 14.3]], up + 16.4, trim, { high: 0.9, every: 1, isLine: true }); // prettier-ignore
      turret(b, [13, up, 13], 2.8, 15.4, { dome: [0.3, 0.18, 0.145], look: { wall: PANELS } });
    }
    b.moveTo(x, z, angle);
    b.box([23, 14, 23], [0, up, 0], wall);
    b.round([[7.4, 0], [7.4, 5], [7.9, 5.3], [7.9, 5.8]], [0, up + 13.6, 0], wall, { sides: 28, wall: PANELS, windows: 16 }); // prettier-ignore
    part.bulb(b, 7.6, 12, [0, up + 19.4, 0], [0.66, 0.61, 0.53], { sides: 34 });
    // canals run away from it on four sides
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      part.pond(b, [[-4, 34], [4, 34], [4, 128], [-4, 128]], 0.2, [0.3, 0.215, 0.175], { colour: WET, wall: WATER, wide: 1.4 }); // prettier-ignore
      part.portal(b, { wide: 12, high: 9, thick: 7, open: 4.4, spring: 3.8, rise: 2.4, at: [0, 0, 141], colour: wall, trim, frame: 0.24, isOpen: true }); // prettier-ignore
      for (const end of [-1, 1]) chhatri(b, 1.1, 3.8, [end * 4.6, 9.2, 141], wall, { dome: trim, columns: 6 });
    }
  },
};

export const MUGHAL = [
  open(2062, -2640, 0.04, 130, 460),
  open(1650, -2127, -0.03, 176, 150),
  lahoriGate,
  redFort,
  jamaMasjid,
  humayun,
  safdarjung,
];
