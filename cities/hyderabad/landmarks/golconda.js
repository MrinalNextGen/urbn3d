import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { ARCADE, CARVED, NICHES } from '../../../src/engine/city/landmark-builder.js';
import { scatterTrees } from '../../../src/engine/city/gardens.js';
import { chhatri } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { seededRandom } from '../../../src/engine/math.js';
import OUTLINES from './outlines.json';

/* The fort of Golconda: its walls and halls stand where OpenStreetMap has them, on a hill of granite. Looks after photos on Wikimedia Commons */

const FORT = { x: -6440, z: 4070 },
  WALL = [0.215, 0.175, 0.125],
  PLASTER = [0.3, 0.255, 0.185],
  ROCK = [0.2, 0.165, 0.125],
  here = (outline) => outline.map(([x, z]) => [x - FORT.x, z - FORT.z]),
  random = seededRandom(1518),
  uneven = Array.from({ length: 64 }, () => random());

// how high the hill is, from its middle to its edge: steep and flat by turns
const SLOPE = [[0, 0.96], [0.14, 1], [0.27, 0.93], [0.34, 0.8], [0.46, 0.74], [0.55, 0.52], [0.68, 0.45], [0.78, 0.2], [0.9, 0.13], [1, 0]], // prettier-ignore
  HIGH = 82;
const heightAt = (x, z) => {
  const turn = Math.atan2(z / 165, x / 200),
    edge = 1 + 0.07 * Math.sin(turn * 3 + 1) + 0.05 * Math.sin(turn * 7 + 4),
    share = Math.hypot(x / 200, z / 165) / edge;
  if (share >= 1) return 0;
  const i = SLOPE.findIndex(([at]) => at > share),
    [[a, low], [b, up]] = [SLOPE[i - 1], SLOPE[i]];
  return HIGH * (low + ((up - low) * (share - a)) / (b - a));
};
const floorOf = (outline) => Math.min(...outline.map(([x, z]) => heightAt(x, z)));

/** A wall up and down the hill in steps, with round towers at its bends */
const rampart = (b, line, high, thick, { towers = 26, isPlain } = {}) => {
  let since = towers;
  for (let i = 1; i < line.length; i++) {
    const [[ax, az], [bx, bz]] = [line[i - 1], line[i]],
      long = Math.hypot(bx - ax, bz - az);
    if (long < 0.5) continue;
    const pieces = Math.max(1, Math.round(long / 9)),
      [ox, oz] = [(-(bz - az) / long) * (thick / 2), ((bx - ax) / long) * (thick / 2)];
    for (let k = 0; k < pieces; k++) {
      const [px, pz, qx, qz] = [k, k + 1].flatMap((n) => [ax + ((bx - ax) * n) / pieces, az + ((bz - az) * n) / pieces]),
        [low, up] = [heightAt(px, pz), heightAt(qx, qz)].sort((m, n) => m - n),
        foot = Math.max(-0.2, low - 5),
        top = up + high + (isPlain ? uneven[(i * 7 + k) % 64] * 2 : 0),
        shade = 0.88 + uneven[(i * 5 + k) % 64] * 0.24,
        outline = [[px + ox, pz + oz], [qx + ox, qz + oz], [qx - ox, qz - oz], [px - ox, pz - oz]]; // prettier-ignore
      b.walls(
        outline,
        foot,
        top - foot,
        WALL.map((c) => c * shade),
      );
      if (!isPlain) for (const side of [0, 2]) part.merlons(b, [outline[side], outline[side + 1]], top, WALL, { high: 1.7, every: 2.4, isLine: true }); // prettier-ignore
    }
    since += long;
    if (since < towers) continue;
    since = 0;
    const foot = heightAt(bx, bz),
      radius = thick * 1.5 + 2,
      top = high + 2;
    b.round([[radius * 1.12, Math.max(-6, -foot)], [radius, top - 1.4], [radius * 1.07, top - 1.2], [radius * 1.07, top], [0, top]], [bx, foot, bz], WALL, { sides: 14 }); // prettier-ignore
    if (!isPlain)
      part.merlons(b, Array.from({ length: 14 }, (_, n) => [bx + Math.cos(n * 0.4488) * radius * 1.05, bz + Math.sin(n * 0.4488) * radius * 1.05]), foot + top, WALL, { high: 1.5, every: 2 }); // prettier-ignore
  }
};
/** A hall without its roof: thick walls with arches on every floor, broken at the top */
const ruin = (b, outline, floors, { storey = 5, colour = PLASTER } = {}) => {
  const foot = floorOf(outline) - 0.3;
  b.walls(grown(outline, 0.8), foot - 4, 4.8, WALL);
  outline.forEach((from, i) => {
    const to = outline[(i + 1) % outline.length],
      long = Math.hypot(to[0] - from[0], to[1] - from[1]);
    if (long < 5) return;
    const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
    b.moveTo(FORT.x + (from[0] + to[0]) / 2, FORT.z + (from[1] + to[1]) / 2, angle + Math.PI);
    for (let floor = 0; floor < floors; floor++) {
      const bays = Math.max(1, Math.round(long / 5.2));
      part.arcade(b, { long, high: storey, deep: 3, bays, at: [0, foot + 0.8 + floor * storey, -1.5], colour, spring: 0.42, rise: 0.32, share: 0.62, roof: 0.4, isOpen: false }); // prettier-ignore
    }
    for (let k = 0; k < long / 6; k++) {
      const [at, up] = [(k + 0.5) * 6 - long / 2, uneven[(k * 3 + i * 11) % 64] * 2.6];
      if (up > 0.7) b.box([4.4 * uneven[(k + i) % 64] + 1.6, up, 1.2], [at, foot + 0.8 + floors * storey, -0.8], WALL);
    }
  });
  b.moveTo(FORT.x, FORT.z);
};

const halls = Object.fromEntries(Object.entries(OUTLINES).filter(([name]) => name != 'walls').map(([name, line]) => [name, here(line)])); // prettier-ignore
export const golconda = {
  ...FORT,
  angle: 0,
  room: [1, 1],
  boxes: [
    [0, 0, 220, 170, 50],
    [0, 10, 120, 100, 78],
    [268, 75, 100, 30, 12],
  ],
  trees: scatterTrees([215, -190, 400, 40], 70, { kinds: ['round', 'umbrella', 'palm', 'bush'], high: [5, 11], isFree: (x, z) => Math.abs(z + 60) > 26 }), // prettier-ignore
  make(b) {
    // the hill: rock where it is steep, dry grass where it is flat
    const [AROUND, LEVELS] = [64, 26],
      place = (i, k) => {
        const turn = (i / AROUND) * 2 * Math.PI,
          share = 1.13 * (1 - k / LEVELS),
          rough = 1 + (uneven[(i * 3 + k * 7) % 64] - 0.5) * 0.05,
          [x, z] = [Math.cos(turn) * 200 * share * rough, Math.sin(turn) * 165 * share * rough];
        return [x, heightAt(x, z) + (k ? (uneven[(i * 5 + k * 11) % 64] - 0.5) * 2 : 0), z];
      };
    for (let k = 0; k < LEVELS; k++)
      for (let i = 0; i < AROUND; i++) {
        const corners = [place((i + 1) % AROUND, k), place(i, k), place(i, k + 1), place((i + 1) % AROUND, k + 1)],
          steep = Math.abs(corners[2][1] - corners[1][1]) / 7,
          shade = 0.8 + 0.4 * uneven[(i * 7 + k * 5) % 64];
        if (corners.every(([, y]) => y <= 1)) continue;
        b.quad(
          corners,
          (steep > 0.75 ? ROCK : [0.13, 0.13, 0.055]).map((c) => c * shade),
        );
      }
    for (let n = 0; n < 190; n++) {
      const [turn, share, size] = [random() * 6.283, 0.3 + random() * 0.72, 1.4 + random() ** 3 * 6.5],
        [x, z] = [Math.cos(turn) * 200 * share, Math.sin(turn) * 165 * share],
        shade = 0.85 + random() * 0.5;
      b.round([[size * 0.8, -size * 0.7], [size * 1.1, 0], [size, size * 0.45], [size * 0.6, size * 0.85], [0, size]], [x, heightAt(x, z), z], ROCK.map((c) => c * shade), { sides: 7 }); // prettier-ignore
    }
    // bushes between the rocks
    for (let n = 0; n < 240; n++) {
      const [turn, share, size] = [random() * 6.283, 0.42 + random() * 0.66, 1 + random() * 2.2],
        [x, z] = [Math.cos(turn) * 200 * share, Math.sin(turn) * 165 * share],
        shade = 0.7 + random() * 0.6;
      b.round([[size * 0.7, -size * 0.4], [size * 1.15, size * 0.3], [size * 0.95, size * 0.9], [size * 0.45, size * 1.3], [0, size * 1.4]], [x, heightAt(x, z), z], [0.045 * shade, 0.085 * shade, 0.025 * shade], { sides: 6 }); // prettier-ignore
    }
    // the walls around it, the two half way up, the one on top
    const [inner, upper, lower, top] = OUTLINES.walls.map(here);
    rampart(b, inner, 11, 3.4, { towers: 46 });
    rampart(b, upper, 8, 2.4, { towers: 34 });
    rampart(b, lower, 8, 2.4, { towers: 34 });
    rampart(b, top, 6, 2);
    const summit = Array.from({ length: 13 }, (_, i) => [Math.cos(i * 0.5236) * 78 - 14, Math.sin(i * 0.5236) * 60 + 18]);
    rampart(b, summit, 9, 2.6, { towers: 30 });
    // palaces and stores at its foot
    for (const [name, floors] of [['rani', 2], ['dad', 2], ['bhagmati', 1], ['stable', 1], ['jail', 1]]) ruin(b, halls[name], floors); // prettier-ignore
    ruin(b, halls.arsenal, 3, { storey: 5.6 });
    // the Baradari: a hall on two floors with a throne on its roof
    const y = heightAt(-32, 30) - 1,
      hall = halls.durbar;
    b.walls(grown(hall, 3), y - 8, 9.4, WALL);
    b.moveTo(-6472, 4100, 0.36);
    for (const [turn, long, away] of [
      [0, 36, 14],
      [Math.PI, 36, 14],
      [Math.PI / 2, 28, 18],
      [-Math.PI / 2, 28, 18],
    ]) {
      b.moveTo(-6472, 4100, 0.36 + turn);
      part.arcade(b, { long, high: 7.4, deep: 5, bays: long > 30 ? 5 : 3, at: [0, y + 1.4, away - 2.5], colour: PLASTER, trim: WALL, spring: 0.46, rise: 0.36, share: 0.7 }); // prettier-ignore
      part.arcade(b, { long: long - 12, high: 5.6, deep: 4, bays: long > 30 ? 3 : 1, at: [0, y + 9.3, away - 8], colour: PLASTER, trim: WALL, spring: 0.46, rise: 0.34, share: 0.6 }); // prettier-ignore
      part.merlons(b, [[-long / 2, away + 0.2], [long / 2, away + 0.2]], y + 9.3, PLASTER, { high: 1.1, every: 1.2, isLine: true }); // prettier-ignore
    }
    b.moveTo(-6472, 4100, 0.36);
    level(b, [[-18, -14], [18, -14], [18, 14], [-18, 14]], y + 9.32, WALL); // prettier-ignore
    level(b, [[-12, -8], [12, -8], [12, 8], [-12, 8]], y + 15.3, WALL); // prettier-ignore
    b.box([7, 3.4, 5], [0, y + 15.3, 0], PLASTER, { wall: ARCADE, bay: 2.3, storey: 3.4 });
    // the temple of Jagadamba, painted, beside a great rock
    b.moveTo(-6424, 4046, -0.4);
    const temple = heightAt(16, -24) - 0.5;
    b.box([14, 5, 14], [0, temple, 0], [0.45, 0.24, 0.1], { wall: NICHES, bay: 3.5, storey: 5 });
    for (let i = 0; i < 4; i++) b.tier([7 - i * 1.4, 6 - i * 1.2], [6.2 - i * 1.4, 5.2 - i * 1.2], 2, [0, temple + 5 + i * 2, 0], i % 2 ? [0.4, 0.13, 0.08] : [0.45, 0.33, 0.12], { wall: CARVED }); // prettier-ignore
    b.round([[0.5, 0], [0.7, 0.5], [0.2, 1.2], [0, 1.8]], [0, temple + 13, 0], [0.5, 0.36, 0.1], { sides: 8 }); // prettier-ignore
    // the two mosques with their pairs of minarets
    for (const [name, bays] of [
      ['mosque', 3],
      ['zenana', 3],
    ]) {
      const line = halls[name],
        [cx, cz] = [0, 1].map((k) => line.reduce((sum, point) => sum + point[k], 0) / line.length);
      b.moveTo(FORT.x + cx, FORT.z + cz, 0.2 - Math.PI / 2);
      b.box([20, 1, 14], [0, 0, 1], WALL);
      part.arcade(b, { long: 18, high: 7, deep: 8, bays, at: [0, 1, 0], colour: PLASTER, trim: WALL });
      part.merlons(b, [[-9, 4.2], [9, 4.2]], 8.5, PLASTER, { high: 1.2, every: 1.2, isLine: true }); // prettier-ignore
      for (const side of [-1, 1]) {
        b.round([[1, 0], [0.9, 9], [1.4, 9.5], [1.4, 10.2], [0.8, 10.4], [0.75, 14], [1.1, 14.3], [1.1, 14.8], [0, 14.9]], [side * 9, 0, 4], PLASTER, { sides: 10, wall: NICHES }); // prettier-ignore
        chhatri(b, 0.9, 3.2, [side * 9, 14.8, 4], PLASTER, { columns: 6 });
      }
    }
    // the gate below, where a clap of hands is heard on top
    b.moveTo(-6092, 3952, -Math.PI / 2 + 0.5);
    for (const turn of [0, Math.PI]) {
      b.moveTo(-6092, 3952, -Math.PI / 2 + 0.5 + turn);
      part.portal(b, { wide: 26, high: 15, thick: 9, open: 6.6, spring: 6, rise: 4.4, at: [0, 0, 4.5], colour: WALL, trim: PLASTER, isOpen: true }); // prettier-ignore
      part.merlons(b, [[-13, 9], [13, 9]], 15, WALL, { high: 1.9, every: 2, isLine: true }); // prettier-ignore
    }
    for (const side of [-1, 1]) b.round([[6.6, 0], [6, 15], [6.5, 15.4], [6.5, 17], [0, 17]], [side * 15, 0, 5], WALL, { sides: 16 }); // prettier-ignore
    // the steps to the top
    b.moveTo(FORT.x, FORT.z);
    for (let i = 0; i < 90; i++) {
      const share = i / 89,
        [x, z] = [205 - share * 165 + Math.sin(share * 9) * 8, -50 + share * 62 + Math.sin(share * 7) * 12];
      b.box([3, 1.4, 4.4], [x, heightAt(x, z) - 0.6, z], [0.34, 0.3, 0.24]);
    }
  },
};
// ground without the houses and sheds of the map: the hill, and the palaces east of it
const open = (x, z, wide, deep) => ({ x, z, angle: 0, room: [wide, deep], isClear: false, boxes: [], make() {} });
export const GOLCONDA = [open(-6440, 4070, 400, 340), open(-6165, 4040, 230, 260), open(-6830, 2745, 480, 420), golconda];

/* The kings of Golconda, in their garden north of the fort: each tomb where the map has it. wide: of the hall, by: how rich */
const STONE = [0.27, 0.235, 0.185],
  LIME = [0.37, 0.335, 0.275],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]], // prettier-ignore
  square = (wide) => corners.map(([sx, sz]) => [(sx * wide) / 2, (sz * wide) / 2]);
const KINGS = [
  // x, z, width, angle, floors, how wide its terrace, a gallery around the foot
  [-6911, 2854, 22, 0, 2, 58, true], // Muhammad Quli, who built the Charminar
  [-6785, 2671, 30, 0.1, 2, 48, true],
  [-6499, 2539, 30, 0.06, 2, 46, true],
  [-6691, 2584, 28, -0.07, 2, 42, true],
  [-6967, 2931, 15.4, 0.06, 2, 22, false],
  [-6972, 2848, 16, 0.05, 2, 24, false],
  [-7015, 2814, 11, 0.02, 1, 17, false],
  [-7035, 2822, 11, 0, 1, 17, false],
  [-6839, 2594, 12, 0.05, 1, 18, false],
  [-6807, 2597, 13, 0, 1, 19, false],
  [-6681, 2677, 11, -0.1, 1, 16, false],
  [-6636, 2682, 12.4, -0.06, 1, 19, false],
];
const garden = { ...open(-6830, 2745, 1, 1), trees: scatterTrees([-240, -300, 460, 220], 210, { kinds: ['round', 'umbrella', 'tall', 'palm', 'pink'], high: [6, 13], isFree: (x, z) => KINGS.every(([kx, kz, , , , terrace]) => Math.hypot(x - 6830 - kx, z + 2745 - kz) > terrace * 0.75 + 12) }) }; // prettier-ignore
const tombs = KINGS.map(([x, z, wide, angle, floors, terrace, hasGallery]) => {
  const storey = wide * (floors > 1 ? 0.27 : 0.62),
    top = wide * 0.09 + floors * storey;
  return {
    ...{ x, z, angle, room: [terrace + 14, terrace + 14] },
    boxes: [
      [0, 0, wide, wide, top],
      [0, 0, wide * 0.7, wide * 0.7, top + wide * 0.75],
    ],
    make(b) {
      const plinth = hasGallery ? 3.4 : 1.4;
      b.walls(square(terrace), 0, plinth, STONE);
      rim(b, square(terrace), plinth, [[0, -0.3], [0.5, -0.1], [0.5, 0.2], [0, 0.3]], LIME); // prettier-ignore
      for (let side = 0; side < 4; side++) {
        b.moveTo(x, z, angle + (side * Math.PI) / 2);
        part.flight(b, wide * 0.3, plinth, [0, 0, terrace / 2], STONE, { going: 0.4 });
        for (let floor = 0; floor < floors; floor++) {
          const bays = floors > 1 ? 7 : 3;
          part.arcade(b, { long: wide, high: storey, deep: 1.4, bays, at: [0, plinth + floor * storey, wide / 2 - 0.7], colour: STONE, trim: LIME, share: 0.68, spring: 0.44, rise: 0.36, roof: 0.35 }); // prettier-ignore
        }
        // an open gallery in front of the ground floor
        if (hasGallery) part.arcade(b, { long: wide + 8, high: storey * 0.86, deep: 4, bays: 7, at: [0, plinth, wide / 2 + 2], colour: LIME, trim: STONE, share: 0.72, spring: 0.44, rise: 0.36, roof: 0.4, isOpen: true }); // prettier-ignore
      }
      b.moveTo(x, z, angle);
      const roof = plinth + floors * storey;
      if (hasGallery) {
        part.eaves(b, square(wide + 8), plinth + storey * 0.86, LIME, { out: 1.4, drop: 0.4, every: 1.6 });
        part.merlons(b, square(wide + 8), plinth + storey * 0.86 + 0.5, LIME, { high: 1.1, every: 1.2 });
      }
      part.eaves(b, square(wide), roof, LIME, { out: wide * 0.055, drop: 0.4, every: wide / 18 });
      b.walls(square(wide), roof, wide * 0.05, STONE, { wall: NICHES, bay: wide / 20, storey: wide * 0.05 }, LIME);
      part.merlons(b, square(wide), roof + wide * 0.05, LIME, { high: wide * 0.045, every: wide / 18 });
      for (const [sx, sz] of corners) {
        const [cx, cz, r] = [(sx * wide) / 2, (sz * wide) / 2, wide * 0.036];
        b.round([[r * 1.2, 0], [r, floors * storey], [r * 1.6, floors * storey + r], [r * 1.6, floors * storey + r * 1.7], [r, floors * storey + r * 2], [r * 0.9, floors * storey + r * 5], [r * 1.4, floors * storey + r * 5.4], [r * 1.4, floors * storey + r * 6]], [cx, plinth, cz], LIME, { sides: 10 }); // prettier-ignore
        part.bulb(b, r * 1.25, r * 3, [cx, roof + r * 6, cz], LIME, { sides: 12, finial: r * 1.6 });
      }
      // the drum with leaves, the great bulb of the dome
      const radius = wide * (floors > 1 ? 0.34 : 0.4),
        base = roof + wide * 0.03;
      b.round([[radius * 0.9, 0], [radius * 0.9, radius * 0.4], [radius * 1.02, radius * 0.46], [radius * 1.02, radius * 0.56], [radius * 0.84, radius * 0.6]], [0, base, 0], STONE, { sides: 32, wall: NICHES }); // prettier-ignore
      b.round([[radius * 0.86, 0], [radius * 1.04, radius * 0.1], [radius * 1.08, radius * 0.24], [radius * 0.98, radius * 0.2]], [0, base + radius * 0.56, 0], LIME, { sides: 18 }); // prettier-ignore
      if (floors > 1) part.ribbed(b, part.domeLine(radius, radius * 1.75), [0, base + radius * 0.62, 0], [LIME], { ribs: 32, depth: 0.035 }); // prettier-ignore
      part.bulb(b, radius * 0.985, radius * 1.74, [0, base + radius * 0.62, 0], LIME, { sides: 36, finial: radius * 0.7 });
    },
  };
});
export const TOMBS = [garden, ...tombs];
