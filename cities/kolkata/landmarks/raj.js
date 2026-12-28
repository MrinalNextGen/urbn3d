import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { clock, gable, tiled } from '../../../src/engine/city/gothic-parts.js';
import { ARCADE, ARCHES, GLOW, GOTHIC, NICHES, PANELS, PLAIN, STONE } from '../../../src/engine/city/landmark-builder.js';
import { chhatri, dome, oval, strut } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { plot, roofAround } from '../../../src/engine/city/palace-parts.js';
import { railYard } from '../../../src/engine/city/rail-yard.js';
import OUTLINES from './outlines.json';

/* The Calcutta of the 18th to 20th centuries. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

export const WHITE = [0.63, 0.62, 0.58],
  MARBLE = [0.6, 0.565, 0.49],
  RED = [0.29, 0.085, 0.065],
  CREAM = [0.6, 0.5, 0.34],
  STEP = [0.48, 0.45, 0.4],
  ROOF = [0.42, 0.4, 0.37],
  DARK = [0.05, 0.05, 0.05],
  GREEN = [0.04, 0.13, 0.08];

const LEDGE = [[0, 0], [0.7, 0.15], [0.7, 0.45], [0, 0.7]]; // prettier-ignore
/** A slim point of stone on a corner */
const pinnacle = (b, wide, high, [x, y, z], colour) => {
  b.box([wide, high * 0.42, wide], [x, y, z], colour);
  b.box([wide * 1.3, high * 0.05, wide * 1.3], [x, y + high * 0.42, z], colour);
  b.tier([wide * 1.05, wide * 1.05], [0.08, 0.08], high * 0.53, [x, y + high * 0.47, z], colour);
};
/** Two or three floors on an outline with ledges, and a parapet with openings */
export const floors = (b, outline, heights, colour, trim, { wall = NICHES, bay = 3.8, roof = ROOF, parapet = 1.2 } = {}) => {
  let y = 0;
  for (const [i, high] of heights.entries()) {
    b.walls(outline, y, high, colour, { wall: Array.isArray(wall) ? wall[i] : wall, bay, storey: high }, false);
    y += high;
    rim(b, outline, y - 0.5, LEDGE, trim);
  }
  level(b, grown(outline, -0.2), y, roof);
  b.walls(outline, y, parapet, trim, { wall: PANELS, bay: 2, storey: parapet }, false);
  return y + parapet;
};
/** A porch of tall columns with a gable, looking to +z. at: middle of its front, on the ground */
export const portico = (
  b,
  { wide, deep, high, columns, radius = high * 0.055, base = 1.6, at: [x, z], colour, stairs = true, hasGable = true, y = 0 },
) => {
  // prettier-ignore
  b.box([wide + 1.6, base, deep + 1.6], [x, y, z - deep / 2], STEP);
  if (stairs) part.flight(b, wide, base, [x, y, z + 0.8], STEP, { going: 0.38 });
  for (let i = 0; i < columns; i++) {
    const px = x - wide / 2 + radius * 1.5 + ((wide - radius * 3) * i) / (columns - 1);
    part.column(b, [px, y + base, z - radius * 1.5], high, radius, colour, 14);
  }
  for (const side of [-1, 1]) part.column(b, [x + side * (wide / 2 - radius * 1.5), y + base, z - deep * 0.6], high, radius, colour, 12); // prettier-ignore
  const top = y + base + high;
  b.box([wide + 0.4, high * 0.14, deep], [x, top, z - deep / 2], colour);
  b.box([wide + 1.8, 0.5, deep + 1], [x, top + high * 0.14, z - deep / 2], colour);
  if (!hasGable) return top + high * 0.14 + 0.5;
  const foot = top + high * 0.14 + 0.5,
    rise = wide * 0.16,
    [l, r] = [x - wide / 2 - 0.8, x + wide / 2 + 0.8];
  for (const [pz, inset] of [
    [z - 0.2, 0],
    [z + 0.4, 1],
  ]) {
    // prettier-ignore
    if (!inset) b.quad([[l, foot, pz], [r, foot, pz], [x, foot + rise, pz], [x, foot + rise, pz]], colour);
    else for (const [from, to] of [[[l, foot], [x, foot + rise]], [[x, foot + rise], [r, foot]]]) b.quad([[from[0], from[1], pz], [to[0], to[1], pz], [to[0], to[1] + 0.8, pz], [from[0], from[1] + 0.8, pz]], colour); // prettier-ignore
  }
  for (const [ex, side] of [
    [l, -1],
    [r, 1],
  ]) {
    // prettier-ignore
    const ring = [[ex, foot + 0.4, z + 0.4], [ex, foot + 0.4, z - deep - 1], [x, foot + rise + 0.6, z - deep - 1], [x, foot + rise + 0.6, z + 0.4]]; // prettier-ignore
    b.quad(side > 0 ? ring : ring.toReversed(), ROOF);
  }
  return foot + rise;
};
/** A dome on a drum with columns around it */
export const drumDome = (
  b,
  [x, y, z],
  radius,
  colour,
  { drum = radius * 1.1, columns = 16, high = radius * 1.12, ribs = 0, lantern = radius * 0.9, top = colour } = {},
) => {
  // prettier-ignore
  b.round([[radius * 1.16, 0], [radius * 1.16, drum * 0.12], [radius * 0.9, drum * 0.12], [radius * 0.9, drum]], [x, y, z], colour, { sides: columns * 2, wall: NICHES, windows: columns }); // prettier-ignore
  for (let i = 0; i < columns; i++) {
    const angle = ((i + 0.5) / columns) * 2 * Math.PI;
    part.column(b, [x + Math.cos(angle) * radius * 1.02, y + drum * 0.12, z + Math.sin(angle) * radius * 1.02], drum * 0.84, radius * 0.06, colour, 8); // prettier-ignore
  }
  b.round([[radius * 1.1, 0], [radius * 1.18, drum * 0.05], [radius * 1.18, drum * 0.12], [radius, drum * 0.16]], [x, y + drum * 0.94, z], colour, { sides: 32 }); // prettier-ignore
  const foot = y + drum * 1.08,
    line = [[1, 0], [0.985, 0.17], [0.93, 0.36], [0.84, 0.54], [0.7, 0.71], [0.52, 0.85], [0.32, 0.95], [0.2, 0.985]].map(([r, h]) => [r * radius, h * high]); // prettier-ignore
  if (ribs) part.ribbed(b, line, [x, foot, z], [top], { ribs, depth: 0.05 });
  else b.round(line, [x, foot, z], top, { sides: 32 });
  if (!lantern) return foot + high;
  const small = radius * 0.17;
  b.round([[small * 1.3, 0], [small * 1.3, lantern * 0.1]], [x, foot + high * 0.97, z], colour, { sides: 12 }); // prettier-ignore
  for (let i = 0; i < 8; i++) b.round([[small * 0.16, 0], [small * 0.16, lantern * 0.4]], [x + Math.cos(i * 0.785) * small, foot + high * 0.97 + lantern * 0.1, z + Math.sin(i * 0.785) * small], colour, { sides: 5 }); // prettier-ignore
  b.round([[small * 1.3, 0.5], [small * 1.35, 0.56], [small, 0.62], [small * 0.7, 0.78], [small * 0.2, 0.9], [0, 1]].map(([r, h]) => [r, h * lantern]), [x, foot + high * 0.97, z], colour, { sides: 14 }); // prettier-ignore
  return foot + high * 0.97 + lantern;
};

/** Victoria Memorial, 1921: white marble of Makrana, 56 metres to the angel that turns with the wind */
const VICTORIA = { x: -2195.4, z: 3060.8, angle: 0.18 };
const victoria = {
  ...{ ...VICTORIA, room: [150, 120], isClear: true },
  boxes: [
    [0, 0, 60, 62, 18],
    [0, -26, 100, 18, 18],
    [0, 26, 100, 18, 18],
    [0, 0, 22, 22, 46],
  ],
  people: [...crowd([-40, 40, 40, 62], 60), ...crowd([-40, -62, 40, -42], 40, { seed: 5 })],
  trees: [...rowOfTrees([-130, 60], [-130, 190], 14, { high: 9 }), ...rowOfTrees([110, 60], [110, 190], 14, { high: 9 })],
  make(b) {
    const { x, z, angle } = VICTORIA,
      edge = [0.64, 0.62, 0.56];
    b.box([112, 1.2, 76], [0, 0, 0], STEP);
    b.box([106, 1.6, 70], [0, 1.2, 0], MARBLE);
    const y = 2.8,
      wing = (line, high) => {
        b.walls(line, y, high * 0.52, MARBLE, { wall: NICHES, bay: 5, storey: high * 0.52 }, false);
        rim(b, line, y + high * 0.5, LEDGE, edge);
        b.walls(line, y + high * 0.52, high * 0.48, MARBLE, { wall: ARCADE, bay: 5, storey: high * 0.48 }, false);
        rim(b, line, y + high - 0.4, [[0, 0], [1.1, 0.3], [1.1, 0.8], [0, 1.1]], edge); // prettier-ignore
        level(b, grown(line, -0.1), y + high, ROOF);
        b.walls(line, y + high + 0.4, 1.3, edge, { wall: PANELS, bay: 2.4, storey: 1.3 }, false);
      };
    wing(plot(94, 17, 0, -25), 14);
    wing(plot(94, 17, 0, 25), 14);
    wing(plot(44, 46), 15.5);
    for (const turn of [0, Math.PI]) {
      b.moveTo(x, z, angle + turn);
      // the porch in the middle: a high arch between two square towers with small domes
      b.box([26, 17.4, 12], [0, y, 28.6], MARBLE, { wall: PANELS, bay: 6.5, storey: 8.7 });
      part.portal(b, { wide: 14, high: 19.6, thick: 14, deep: 6, open: 7.6, spring: 9, rise: 3.8, at: [0, y, 29.6], colour: MARBLE, trim: edge, kind: 'round', frame: 0.5, door: [3.4, 4, 1.7] }); // prettier-ignore
      b.box([15.4, 1, 15], [0, y + 19.6, 29.6], edge);
      b.box([8, 2.4, 3], [0, y + 20.6, 33], MARBLE, { wall: PANELS, bay: 2, storey: 2.4 });
      for (const side of [-1, 1]) {
        part.column(b, [side * 8.8, y, 36], 12, 0.75, edge, 14);
        part.column(b, [side * 11.6, y, 36], 12, 0.75, edge, 14);
        b.box([6, 1.6, 3.4], [side * 10.2, y + 12, 35.4], edge);
        chhatri(b, 2.6, 8, [side * 10.4, y + 17.4, 29], edge, { kind: 'half' });
      }
      part.flight(b, 22, 2.8, [0, 0, 37.4], STEP, { going: 0.5, splay: 0.3 });
      // the towers on the corners, open above, each with a dome
      for (const side of [-1, 1]) {
        const [tx, tz] = [side * 47.4, 28];
        b.box([11.4, 18, 11.4], [tx, y, tz], MARBLE, { wall: PANELS, bay: 3.8, storey: 9 });
        for (const up of [8.6, 17.2]) rim(b, plot(11.4, 11.4, tx, tz), y + up, [[0, 0], [1, 0.3], [1, 0.8], [0, 1.1]], edge); // prettier-ignore
        for (let k = 0; k < 4; k++) {
          const [px, pz] = plot(9.4, 9.4, tx, tz)[k];
          b.round([[0.5, 0], [0.8, 0.7], [0.35, 1.7], [0.1, 2.2], [0, 2.3]], [px, y + 18.4, pz], edge, { sides: 8 }); // prettier-ignore
          const [qx, qz] = plot(6.2, 6.2, tx, tz)[k];
          b.box([1.7, 7, 1.7], [qx, y + 18.2, qz], MARBLE);
        }
        for (const [w, d, ox, oz] of [[4.6, 0.8, 0, 3.1], [4.6, 0.8, 0, -3.1], [0.8, 4.6, 3.1, 0], [0.8, 4.6, -3.1, 0]]) b.box([w, 2.2, d], [tx + ox, y + 23, tz + oz], MARBLE); // prettier-ignore
        b.box([9.6, 0.9, 9.6], [tx, y + 25.2, tz], edge);
        b.round([[4, 0], [4.2, 1], [4, 2.6], [3.2, 4.2], [1.8, 5.2], [0.9, 5.5], [0.8, 7], [1.1, 7.2], [0.3, 8.2], [0.08, 9.8], [0, 10]], [tx, y + 26, tz], MARBLE, { sides: 24 }); // prettier-ignore
      }
    }
    // curved rows of columns in the bays on the short sides
    for (const turn of [Math.PI / 2, -Math.PI / 2]) {
      b.moveTo(x, z, angle + turn);
      const ring = Array.from({ length: 13 }, (_, i) => {
        const at = (i / 12 - 0.5) * 2.1;
        return [Math.sin(at) * 17.4, 23 + Math.cos(at) * 13];
      });
      for (const [px, pz] of ring) part.column(b, [px, y, pz], 9, 0.62, edge, 12);
      const line = [...ring.toReversed(), ...ring.map(([px, pz]) => [px * 0.86, pz - 3.4])];
      b.walls(line, y + 9, 1.7, edge, { wall: PLAIN }, ROOF);
      ring.slice(1).forEach((to, i) => part.balustrade(b, ring[i], to, y + 10.7, edge, { high: 1.1, every: 0.7 }));
      b.box([36, 9, 2], [0, y, 21.6], MARBLE, { wall: ARCHES, bay: 4, storey: 9 });
      part.flight(b, 26, 2.6, [0, 0, 36], STEP, { going: 0.45 });
    }
    b.moveTo(x, z, angle);
    // the great dome with four small ones, and the Angel of Victory
    b.box([27, 4, 27], [0, y + 15.5, 0], MARBLE, { wall: PANELS, bay: 4.5, storey: 4 });
    rim(b, plot(27, 27), y + 19.3, LEDGE, edge);
    for (const [px, pz] of plot(24, 24)) chhatri(b, 2.3, 8, [px, y + 19.6, pz], edge, { kind: 'half' });
    const top = drumDome(b, [0, y + 19.5, 0], 10, MARBLE, { drum: 9.4, high: 11.4, ribs: 26, lantern: 7.6 }),
      bronze = [0.03, 0.035, 0.032];
    b.round([[0.5, 0], [0.55, 1], [0.35, 2.4], [0.3, 3.2], [0.36, 3.6], [0, 4.1]], [0, top - 0.4, 0], bronze, { sides: 10 }); // prettier-ignore
    for (const side of [-1, 1]) b.quad([[0, top + 1.6, -0.2], [side * 0.6, top + 1.2, -0.5], [side * 2.4, top + 4.4, -0.7], [side * 0.8, top + 3.6, -0.5]], bronze); // prettier-ignore
    for (const side of [-1, 1]) b.quad([[side * 0.8, top + 3.6, -0.5], [side * 2.4, top + 4.4, -0.7], [side * 0.6, top + 1.2, -0.5], [0, top + 1.6, -0.2]], bronze); // prettier-ignore
    strut(b, [0.2, top + 2.8, 0.2], [0.7, top + 4.6, 1.6], 0.12, 0.06, bronze, 5);
  },
};

/** St Paul's Cathedral, 1847, its tower of 1938 after that of Canterbury */
const CATHEDRAL = { x: -1778.4, z: 3139.4, angle: -0.19 };
const cathedral = {
  ...{ ...CATHEDRAL, room: [92, 50], isClear: true },
  boxes: [
    [0, 0, 76, 24, 18],
    [-14, 0, 12, 12, 52],
  ],
  trees: scatterTrees([-60, -50, 60, 60], 30, { high: [8, 13], isFree: (px, pz) => Math.abs(pz) > 24 || Math.abs(px) > 46 }),
  make(b) {
    const style = { stone: [0.6, 0.585, 0.54], trim: WHITE, roof: [0.33, 0.33, 0.33] },
      gothic = (size, high, at) => b.box(size.toSpliced(1, 0, high), at, style.stone, { wall: GOTHIC, bay: 5, storey: high });
    b.box([80, 0.8, 28], [0, 0, 0], STEP);
    gothic([76, 23], 14, [0, 0.8, 0]);
    gothic([16, 32], 14, [-14, 0.8, 0]);
    tiled(b, [76, 23], 5.4, [0, 14.8, 0], style);
    tiled(b, [16, 32], 5.4, [-14, 14.8, 0], style);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 12; i++) {
        const px = -36 + i * 6.55;
        if (Math.abs(px + 14) < 9) continue;
        b.tier([1.2, 2.6], [1.1, 1], 13, [px, 0.8, side * 12.4], style.trim);
        pinnacle(b, 1, 4.6, [px, 13.8, side * 12], style.trim);
      }
      b.moveTo(CATHEDRAL.x, CATHEDRAL.z, CATHEDRAL.angle + (side * Math.PI) / 2);
      gable(b, 23, 7, 1.4, [0, 14.8, 38.2], style);
      for (const px of [-11, 11]) pinnacle(b, 1.7, 9, [px, 14, 38], style.trim);
      b.moveTo(CATHEDRAL.x, CATHEDRAL.z, CATHEDRAL.angle);
    }
    for (const side of [0, Math.PI]) {
      b.moveTo(CATHEDRAL.x, CATHEDRAL.z, CATHEDRAL.angle + side);
      gable(b, 16, 6, 1.2, [side ? 14 : -14, 14.8, 16.2], style);
    }
    b.moveTo(CATHEDRAL.x, CATHEDRAL.z, CATHEDRAL.angle);
    // the tower
    b.box([12.6, 24, 12.6], [-14, 0.8, 0], style.stone, { wall: STONE });
    for (const [y, high] of [[24.8, 13], [37.8, 15]]) b.box([12, high, 12], [-14, y, 0], style.stone, { wall: GOTHIC, bay: 4, storey: high }); // prettier-ignore
    for (const y of [24.4, 37.4, 52.4]) rim(b, plot(12.2, 12.2, -14, 0), y, LEDGE, style.trim);
    b.walls(plot(12.4, 12.4, -14, 0), 52.8, 1.6, style.trim, { wall: PANELS, bay: 1.5, storey: 1.6 }, style.roof);
    for (const [px, pz] of plot(11.8, 11.8, -14, 0)) {
      b.box([2, 53, 2], [px, 0.8, pz], style.stone);
      pinnacle(b, 2.2, 9.6, [px, 52.4, pz], style.trim);
    }
    for (const side of [0, 1, 2, 3]) pinnacle(b, 1.1, 5, [-14 + (side % 2 ? 0 : side - 1) * 6, 54, side % 2 ? (side - 2) * 6 : 0], style.trim); // prettier-ignore
  },
};
/** The planetarium of 1963, round like the stupa of Sanchi */
const planetarium = {
  ...{ x: -1704, z: 2998, angle: -1.44, room: [66, 66], isClear: true },
  boxes: [[0, 0, 40, 40, 12]],
  people: crowd([-14, 30, 14, 40], 14),
  make(b) {
    b.round(
      [
        [25.4, 0],
        [25.4, 0.8],
        [24.4, 0.8],
        [24.4, 6.4],
      ],
      [0, 0, 0],
      WHITE,
      { sides: 40, wall: NICHES, windows: 36 },
    );
    b.round([[24.4, 6.2], [26.2, 6.4], [26.2, 7], [24.6, 7.2], [24.6, 8.4], [23.6, 8.4], [23.6, 7.6], [0, 7.6]], [0, 0, 0], WHITE, { sides: 40 }); // prettier-ignore
    b.round([[1, 0], [0.99, 0.16], [0.95, 0.36], [0.86, 0.56], [0.71, 0.74], [0.5, 0.89], [0.26, 0.98], [0.12, 1]].map(([r, h]) => [r * 20, h * 13]), [0, 7.6, 0], WHITE, { sides: 40 }); // prettier-ignore
    b.round(
      [
        [2.4, 0],
        [2.4, 1.2],
        [3, 1.3],
        [3, 2],
        [0, 2.1],
      ],
      [0, 20.4, 0],
      WHITE,
      { sides: 16 },
    );
    b.box([26, 6.6, 9], [0, 0, 24], WHITE, { wall: NICHES, bay: 4.4, storey: 6.6 });
    b.box([15, 7.6, 7], [0, 0, 28], WHITE);
    b.box([10, 5.6, 0.6], [0, 0.8, 31.3], DARK);
    for (const px of [-5, -2, 2, 5]) part.column(b, [px, 0.8, 32.6], 5.4, 0.5, WHITE, 10);
    b.box([28, 0.8, 11.6], [0, 6.6, 25], WHITE);
    b.box([16, 1, 9.6], [0, 7.6, 29], WHITE);
    part.flight(b, 14, 0.8, [0, 0, 33.6], STEP, { going: 0.4 });
  },
};

/** Writers' Building, 1777 and later: 200 metres of red brick with white trim, a porch with statues in its middle */
const WRITERS = { x: -1473.5, z: -87.7, angle: 0.367 };
const writers = {
  ...{ x: -1466, z: -114, angle: 0.3, room: [226, 84] },
  boxes: [[0, 0, 216, 52, 15]],
  people: crowd([-90, 36, 90, 42], 40),
  make(b) {
    const [outer, ...yards] = OUTLINES.writers;
    b.moveTo(0, 0);
    let y = 0;
    for (const high of [5, 5, 4.6]) {
      for (const line of [outer, ...yards.map((yard) => yard.toReversed())]) {
        b.walls(line, y, high, RED, { wall: ARCADE, bay: 3.9, storey: high }, false);
        rim(b, line, y + high - 0.5, LEDGE, WHITE);
      }
      y += high;
    }
    roofAround(b, outer, yards, y, ROOF);
    b.walls(outer, y, 1.1, RED, { wall: PANELS, bay: 2, storey: 1.1 }, false);
    // the long front with its verandas, white around every arch
    b.moveTo(WRITERS.x, WRITERS.z, WRITERS.angle);
    for (const [px, long] of [
      [-65, 66],
      [65, 66],
    ])
      // prettier-ignore
      for (const [floor, high] of [[0.2, 4.4], [5, 4.4], [10, 4]]) {
        part.arcade(b, { long, high, deep: 3, bays: 17, at: [px, floor, 1.4], colour: RED, trim: WHITE, kind: 'round', share: 0.68, spring: 0.62, rise: 0.2, roof: 0.5 }); // prettier-ignore
        b.box([long + 0.6, 0.45, 3.8], [px, floor + high + 0.1, 1.5], WHITE);
        if (floor > 1) part.balustrade(b, [px - long / 2, 2.8], [px + long / 2, 2.8], floor, WHITE, { high: 0.9, every: 0.7 });
      }
    // the middle: a porch with a gable and Minerva on it
    b.box([34, 16.4, 8], [0, 0, 1.6], RED, { wall: ARCHES, bay: 4.8, storey: 5.4 });
    b.box([35, 0.9, 9], [0, 16.2, 1.6], WHITE);
    b.box([23, 5, 6], [0, 0, 7.6], RED, { wall: ARCHES, bay: 4.4, storey: 5 });
    b.box([24, 0.5, 7], [0, 5, 7.6], WHITE);
    portico(b, { wide: 22, deep: 5, high: 10, columns: 8, base: 0.4, at: [0, 10.4], y: 5.2, colour: WHITE, stairs: false });
    for (const [px, py] of [[0, 21.4], [-11, 18], [11, 18], [-16, 17.2], [16, 17.2]]) b.round([[0.8, 0], [0.8, 0.8], [0.55, 0.9], [0.4, 2.4], [0.5, 2.9], [0.25, 3.2], [0.3, 3.6], [0, 3.9]], [px, py, 8], WHITE, { sides: 10 }); // prettier-ignore
    // four square towers with roofs of tiles in the French way
    for (const px of [-104, -32, 32, 104]) {
      const big = Math.abs(px) > 50;
      b.box([11, 17.6, 9], [px, 0, 2], RED, { wall: ARCHES, bay: 3.6, storey: 5.8 });
      for (const y0 of [5, 10, 17]) b.box([11.8, 0.6, 9.8], [px, y0, 2], WHITE);
      if (big) b.tier([10.6, 8.8], [6, 4], 5.4, [px, 17.6, 2], [0.17, 0.09, 0.075], {}, WHITE);
      else part.balustrade(b, [px - 5.4, 6.6], [px + 5.4, 6.6], 17.6, WHITE);
    }
  },
};
/** The General Post Office, 1868: a dome on tall columns above the corner where the first fort of the English stood */
const gpo = {
  ...{ x: 0, z: 0 },
  boxes: [
    [-1690, -38, 70, 50, 17],
    [-1664, -20, 24, 24, 48],
  ],
  make(b) {
    const line = OUTLINES.gpo;
    floors(b, line, [8.6, 7.4], WHITE, [0.66, 0.65, 0.61], { wall: [NICHES, ARCADE], bay: 4.4 });
    // columns along both streets
    for (const [from, to] of [
      [
        [-1692, -90.6],
        [-1640, -74],
      ],
      [
        [-1634, -68],
        [-1647, -23],
      ],
    ]) {
      const long = Math.hypot(to[0] - from[0], to[1] - from[1]),
        side = [-(to[1] - from[1]) / long, (to[0] - from[0]) / long];
      const [ox, oz] = side.map((v) => v * (from[0] == -1692 ? -1.6 : -1.6));
      part.colonnade(b, [from[0] + ox, from[1] + oz], [to[0] + ox, to[1] + oz], { y: 1, high: 13.4, radius: 0.72, every: 4.6, colour: WHITE, beam: 2.2, sides: 12 }); // prettier-ignore
    }
    b.moveTo(-1663, -18.5, 0.3);
    b.round(
      [
        [17.6, 0],
        [17.6, 0.6],
        [16.8, 0.6],
        [16.8, 1.2],
        [0, 1.2],
      ],
      [0, 0, 0],
      STEP,
      { sides: 40 },
    );
    b.round(
      [
        [12, 1],
        [12, 17],
      ],
      [0, 0, 0],
      WHITE,
      { sides: 32, wall: NICHES, windows: 16 },
    );
    for (let i = 0; i < 28; i++) part.column(b, [Math.cos((i / 28) * 6.2832) * 15.2, 1.2, Math.sin((i / 28) * 6.2832) * 15.2], 13.6, 0.78, WHITE, 12); // prettier-ignore
    b.round([[14, 0], [16.4, 0], [16.4, 1.5], [17.2, 1.7], [17.2, 2.3], [16, 2.6], [16, 3.8], [15.4, 3.8], [15.4, 2.8], [0, 2.8]], [0, 14.8, 0], WHITE, { sides: 40 }); // prettier-ignore
    drumDome(b, [0, 17.6, 0], 11, WHITE, { drum: 12, columns: 20, high: 13.4, ribs: 20, lantern: 8 });
    clock(b, 1.9, [0, 28.4, 12.6]);
  },
};
/** The Reserve Bank beside it, a tower in steps of pink stone */
const reserveBank = {
  ...{ x: -1661, z: -160, angle: 0.31, room: [96, 58] },
  boxes: [[0, 0, 60, 44, 52]],
  make(b) {
    const pink = [0.46, 0.25, 0.19];
    [[74, 50, 0, 22], [58, 42, 22, 16], [44, 34, 38, 9], [30, 24, 47, 6], [16, 14, 53, 5]].forEach(([w, d, y, h]) => b.box([w, h, d], [0, y, 0], pink, { wall: NICHES, bay: 3.4, storey: 3.7 })); // prettier-ignore
    for (const [px, pz] of plot(62, 44)) b.box([8, 30, 6], [px, 0, pz], pink, { wall: NICHES, bay: 4, storey: 3.7 });
  },
};
/** The High Court, 1872: red brick and Gothic arches after the Cloth Hall of Ypres, with a tower of 55 metres */
const court = {
  ...{ x: -2093, z: 445, angle: 0.36, room: [140, 110] },
  boxes: [
    [0, 26, 116, 22, 20],
    [0, -26, 116, 20, 20],
    [-46, 0, 24, 60, 20],
    [40, 0, 22, 60, 20],
    [0, 36, 12, 12, 55],
  ],
  trees: rowOfTrees([-60, 64], [60, 64], 13, { high: 10 }),
  make(b) {
    const [outer, yard] = OUTLINES.court,
      style = { stone: [0.3, 0.115, 0.08], trim: [0.58, 0.44, 0.26], roof: [0.2, 0.19, 0.19] };
    b.moveTo(0, 0);
    let y = 0;
    for (const high of [6.4, 6.4, 5]) {
      b.walls(outer, y, high, style.stone, { wall: GOTHIC, bay: 4.2, storey: high }, false);
      b.walls(yard.toReversed(), y, high, style.trim, { wall: GOTHIC, bay: 4.2, storey: high }, false);
      y += high;
      rim(b, outer, y - 0.5, LEDGE, style.trim);
      rim(b, yard.toReversed(), y - 0.5, LEDGE, style.trim);
    }
    roofAround(b, outer, [yard], y, ROOF);
    b.walls(outer, y, 1.1, style.trim, { wall: PANELS, bay: 1.4, storey: 1.1 }, false);
    level(b, yard, 0.24, [0.09, 0.15, 0.04]);
    // the front to the south: an arcade of pointed arches on columns, turrets, and the tower in the middle
    b.moveTo(-2096, 486, 0.36);
    part.arcade(b, { long: 112, high: 6, deep: 4, bays: 27, at: [0, 0.4, 2.6], colour: style.trim, trim: WHITE, kind: 'pointed', share: 0.74, roof: 0.6 }); // prettier-ignore
    part.balustrade(b, [-56, 4.6], [56, 4.6], 7, style.trim, { high: 1, every: 0.7 });
    for (const px of [-54, -27, 27, 54]) {
      b.box([7, 21, 7], [px, 0, 0], style.stone, { wall: GOTHIC, bay: 3.5, storey: 7 });
      b.tier([7.6, 7.6], [0.4, 0.4], 8, [px, 21, 0], style.roof, {}, style.trim);
    }
    b.box([13, 33, 13], [0, 0, 1], style.stone, { wall: GOTHIC, bay: 4.3, storey: 8.2 });
    for (const y of [16, 24.6, 32.6, 42]) rim(b, plot(13, 13, 0, 1), y, LEDGE, style.trim);
    b.box([12, 9.4, 12], [0, 33, 1], style.trim, { wall: GOTHIC, bay: 3, storey: 9.4 });
    for (const [px, pz] of plot(11.4, 11.4, 0, 1)) pinnacle(b, 1.8, 9, [px, 42, pz], style.trim);
    b.tier([11.4, 11.4], [0.6, 0.6], 11.6, [0, 42.8, 1], style.roof);
    clock(b, 1.7, [0, 29.4, 7.7]);
  },
};
/** Lok Bhavan, the house of the governors, 1803: a body with four wings, and gates with lions */
const LOK = { x: -1694, z: 588, angle: 0.36 };
const lokBhavan = {
  ...{ ...LOK, room: [150, 140] },
  boxes: [
    [0, 0, 60, 40, 21],
    [-44, -36, 24, 24, 19],
    [44, -36, 24, 24, 19],
    [-44, 36, 24, 24, 19],
    [44, 36, 24, 24, 19],
  ],
  trees: [
    ...scatterTrees([-120, -110, -70, 110], 30, { high: [8, 14] }),
    ...scatterTrees([70, -110, 120, 110], 30, { high: [8, 14], seed: 8 }),
    ...rowOfTrees([-10, -110], [-10, -52], 10, { kind: 'palm', high: 13 }),
    ...rowOfTrees([10, -110], [10, -52], 10, { kind: 'palm', high: 13 }),
  ],
  make(b) {
    const cream = [0.6, 0.52, 0.36];
    b.moveTo(0, 0);
    floors(b, OUTLINES.lokBhavan, [5, 7.4, 6.2], cream, WHITE, { wall: [STONE, NICHES, NICHES], bay: 3.8 });
    b.moveTo(LOK.x, LOK.z, LOK.angle + Math.PI);
    // the porch and the stairs in the north, the round room with its dome in the south
    portico(b, { wide: 24, deep: 7, high: 12, columns: 6, base: 5, at: [0, 34], colour: WHITE, stairs: false });
    part.flight(b, 30, 5, [0, 0, 34.6], WHITE, { going: 0.62, splay: 0.12 });
    b.moveTo(LOK.x, LOK.z, LOK.angle);
    for (let i = 0; i < 9; i++) {
      const at = (i / 8 - 0.5) * 2.7;
      part.column(b, [Math.sin(at) * 9.4, 5, 21 + Math.cos(at) * 9.4], 11, 0.7, WHITE, 12);
    }
    b.round(
      [
        [10.6, 0],
        [10.6, 1.8],
        [0, 1.8],
      ],
      [0, 16, 21],
      WHITE,
      { sides: 28 },
    );
    b.round(
      [
        [10.4, 0],
        [10.4, 5],
      ],
      [0, 0, 21],
      cream,
      { sides: 28, wall: ARCADE, windows: 14 },
    );
    drumDome(b, [0, 18, 14], 6.4, WHITE, { drum: 4, columns: 16, high: 7, lantern: 4, top: [0.5, 0.52, 0.52] });
  },
};
/** The Town Hall of 1814, with Doric columns */
const townHall = {
  ...{ x: -1942, z: 503.5, angle: -0.337 + Math.PI, room: [70, 72] },
  boxes: [[0, 0, 42, 46, 17]],
  make(b) {
    const { x, z, angle } = townHall;
    b.moveTo(0, 0);
    floors(b, OUTLINES.townHall, [5.6, 9.6], WHITE, WHITE, { wall: NICHES, bay: 4.6, parapet: 1.6 });
    for (const turn of [0, Math.PI]) {
      b.moveTo(x, z, angle + turn);
      portico(b, { wide: 25, deep: 6, high: 11.6, columns: 6, radius: 0.92, base: 2.4, at: [0, 31], colour: WHITE, hasGable: false }); // prettier-ignore
    }
  },
};
/** The Indian Museum, 1878: two floors of white arches around a lawn */
const museum = {
  ...{ x: 0, z: 0, room: [1, 1] },
  boxes: [
    [-1343, 1630, 20, 160, 17],
    [-1290, 1632, 16, 90, 17],
    [-1318, 1586, 60, 14, 17],
    [-1322, 1666, 60, 14, 17],
  ],
  make(b) {
    const [outer, yard] = OUTLINES.museum;
    let y = 0;
    for (const high of [7.4, 7.4]) {
      b.walls(outer, y, high, WHITE, { wall: NICHES, bay: 4.4, storey: high }, false);
      b.walls(yard.toReversed(), y, high, WHITE, { wall: ARCADE, bay: 4.2, storey: high }, false);
      y += high;
      rim(b, outer, y - 0.6, LEDGE, WHITE);
      rim(b, yard.toReversed(), y - 0.6, LEDGE, WHITE);
    }
    roofAround(b, outer, [yard], y, ROOF);
    b.walls(outer, y, 1.4, WHITE, { wall: PANELS, bay: 2, storey: 1.4 }, false);
    level(b, grown(yard, -4), 0.24, [0.09, 0.15, 0.04]);
    // the front to Chowringhee: two rows of columns between two corner blocks
    b.moveTo(-1364.5, 1633, Math.PI / 2 - 0.115);
    for (const side of [-1, 1]) {
      part.colonnade(b, [side * 8, 6.6], [side * 44, 6.6], { y: 7.6, high: 5.6, radius: 0.5, every: 4, colour: WHITE });
      part.arcade(b, { long: 36, high: 6.6, deep: 3.4, bays: 9, at: [side * 26, 0.4, 5.2], colour: WHITE, kind: 'round', share: 0.66, roof: 0.6 }); // prettier-ignore
    }
    portico(b, { wide: 15, deep: 6, high: 11, columns: 6, base: 1, at: [0, 10.6], colour: WHITE });
  },
};
/** New Market, 1874: gables of red brick and a clock tower */
const newMarket = {
  ...{ x: -1125, z: 1370, angle: 0.1175, room: [172, 142] },
  boxes: [
    [0, 0, 160, 130, 9],
    [73, 62, 10, 10, 30],
  ],
  people: crowd([-70, 73, 66, 82], 60),
  make(b) {
    const { x, z, angle } = newMarket,
      style = { stone: [0.32, 0.085, 0.062], trim: WHITE, roof: [0.3, 0.29, 0.27] };
    b.moveTo(0, 0);
    const line = OUTLINES.newMarket;
    b.walls(line, 0, 7, style.stone, { wall: ARCHES, bay: 5, storey: 7 }, false);
    rim(b, line, 6.6, LEDGE, WHITE);
    level(b, line, 7, ROOF);
    b.moveTo(x, z, angle);
    for (let i = 0; i < 6; i++) tiled(b, [150, 17], 4, [0, 7, -48 + i * 20], style);
    for (const px of [-70, -47, -14, 6, 40]) {
      gable(b, 13, 6.4, 3, [px, 7, 65.6], style);
      part.portal(b, { wide: 13, high: 7.4, thick: 3, deep: 1, open: 7, spring: 3.4, rise: 2.6, at: [px, 0, 66.2], colour: style.stone, trim: WHITE, kind: 'round', frame: 0.5, door: [3, 2.6, 1] }); // prettier-ignore
    }
    b.box([9, 21, 9], [73, 0, 62], style.stone, { wall: ARCHES, bay: 3, storey: 7 });
    for (const y of [7, 14, 20.6]) rim(b, plot(9, 9, 73, 62), y, LEDGE, WHITE);
    for (let side = 0; side < 4; side++) {
      const turn = (side * Math.PI) / 2,
        [ox, oz] = [Math.sin(turn), Math.cos(turn)];
      clock(b, 1.7, [73 + ox * 4.7, 18, 62 + oz * 4.7], turn);
    }
    for (const [px, pz] of plot(8.4, 8.4, 73, 62)) pinnacle(b, 1.3, 6, [px, 21, pz], WHITE);
    b.tier([8.6, 8.6], [3, 3], 4.6, [73, 21.4, 62], GREEN);
    b.box([3, 3, 3], [73, 26, 62], GREEN, { wall: ARCADE, bay: 1.5, storey: 3 });
    b.tier([3.8, 3.8], [0.1, 0.1], 4, [73, 29, 62], GREEN);
  },
};
/** The Metropolitan Building at Esplanade, 1905: once the largest shop of Asia, with a clock tower on its corner */
const metropolitan = {
  ...{ x: -1288, z: 962, angle: 0.13, room: [62, 74] },
  boxes: [
    [0, 0, 48, 58, 23],
    [-22, -26, 10, 10, 42],
  ],
  make(b) {
    const line = plot(48, 58);
    let y = 0;
    for (const high of [6, 5.6, 5.6, 5]) {
      b.walls(line, y, high, CREAM, { wall: ARCADE, bay: 4.4, storey: high }, false);
      y += high;
      rim(b, line, y - 0.5, LEDGE, WHITE);
    }
    level(b, line, y, ROOF);
    part.balustrade(b, [-24, 29], [24, 29], y, WHITE);
    for (const side of [0, 1, 2, 3]) part.balustrade(b, line[side], line[(side + 1) % 4], y, WHITE, { every: 1.4 });
    for (const [px, pz, high] of [
      [-23, -28, 8],
      [23, -28, 3],
      [-23, 28, 3],
    ]) {
      // prettier-ignore
      b.round([[5.6, 0], [5.6, y + high]], [px, 0, pz], CREAM, { sides: 16, wall: ARCADE, windows: 8 });
      b.round(
        [
          [6.4, 0],
          [6.4, 0.8],
          [4.6, 1],
        ],
        [px, y + high, pz],
        WHITE,
        { sides: 16 },
      );
      drumDome(b, [px, y + high + 0.8, pz], 4, CREAM, { drum: 4, columns: 8, high: 4.8, lantern: 3, top: WHITE });
    }
  },
};
/** Shaheed Minar, 1828: 48 metres, a column of Syria on a foot of Egypt with a dome of Turkey */
const minar = {
  ...{ x: -1507.8, z: 1077.2, angle: -0.22, room: [30, 30], isClear: true },
  boxes: [[0, 0, 6, 6, 46]],
  people: crowd([-16, -16, 16, 16], 16, { isFree: (x, z) => Math.hypot(x, z) > 9 }),
  make(b) {
    b.tier([11, 11], [9, 9], 8, [0, 0, 0], WHITE, { wall: STONE });
    rim(b, plot(9.2, 9.2), 7.6, [[0, 0], [0.9, 0.5], [0.9, 1.1], [0, 1.2]], WHITE); // prettier-ignore
    b.box([1.8, 3.6, 0.3], [0, 0, 5.2], DARK);
    part.ribbed(
      b,
      [
        [2.9, 0],
        [2.8, 1],
        [2.1, 29],
      ],
      [0, 8.6, 0],
      [WHITE],
      { ribs: 18, depth: 0.1 },
    );
    for (const [y, r] of [
      [37, 2.2],
      [42, 1.7],
    ]) {
      // prettier-ignore
      b.round([[r, 0], [r * 1.75, 1.2], [r * 1.75, 1.6], [r * 0.8, 1.6]], [0, y, 0], WHITE, { sides: 20 });
      const ring = oval(r * 3.3, r * 3.3, 12);
      ring.forEach((from, i) => part.balustrade(b, from, ring[(i + 1) % 12], y + 1.6, WHITE, { high: 0.9, every: 0.8 }));
      b.round(
        [
          [r * 0.76, 0],
          [r * 0.76, 4],
        ],
        [0, y + 1.6, 0],
        WHITE,
        { sides: 14, wall: NICHES, windows: 8 },
      );
    }
    dome(b, 1.7, 2.6, [0, 47.2, 0], [0.34, 0.1, 0.08], { kind: 'onion', sides: 16 });
    strut(b, [0, 49.4, 0], [0, 52, 0], 0.08, 0.03, WHITE, 5);
  },
};
/** The porch for James Prinsep at his ghat, 1843, below the second bridge */
const prinsep = {
  ...{ x: -3368.6, z: 1923.4, angle: 1.112, room: [60, 44], isClear: true },
  boxes: [[0, 0, 40, 18, 9]],
  people: crowd([-18, 12, 18, 20], 14),
  make(b) {
    b.box([44, 0.8, 22], [0, 0, 0], STEP);
    for (const side of [-1, 1]) {
      b.box([7, 9, 19], [side * 17, 0.8, 0], WHITE, { wall: ARCHES, bay: 6.3, storey: 9 });
      b.box([8, 1.3, 20], [side * 17, 9.8, 0], WHITE);
      for (const pz of [-6.4, -2.2, 2.2, 6.4]) part.colonnade(b, [-12.6, pz * 1.2], [12.6, pz * 1.2], { y: 0.8, high: 7.8, radius: 0.5, every: 3.6, colour: WHITE }); // prettier-ignore
    }
    b.box([28, 0.8, 18], [0, 9.6, 0], WHITE);
    part.balustrade(b, [-13, 9], [13, 9], 10.4, WHITE);
  },
};

/* Howrah Junction, 1905: a long front of red brick with eight square towers towards the river, and 23 platforms behind it */
const FRONT = { x: -2160, z: -1110, angle: -1.1327 }; // it looks to the river
const howrahStation = {
  ...{ ...FRONT, room: [410, 90] },
  boxes: [[0, -14, 380, 34, 17]],
  people: crowd([-160, 26, 160, 40], 90),
  make(b) {
    const brick = [0.29, 0.095, 0.072],
      style = { stone: brick, trim: [0.6, 0.52, 0.4], roof: [0.22, 0.1, 0.08] },
      line = plot(382, 30, 0, -12);
    let y = 0;
    for (const [high, wall] of [
      [6.4, ARCADE],
      [5.2, NICHES],
      [4.4, NICHES],
    ]) {
      // prettier-ignore
      b.walls(line, y, high, brick, { wall, bay: 4.2, storey: high }, false);
      y += high;
      rim(b, line, y - 0.5, LEDGE, style.trim);
    }
    level(b, line, y, ROOF);
    part.arcade(b, { long: 372, high: 5.6, deep: 4.6, bays: 78, at: [0, 0.2, 5.2], colour: style.trim, trim: brick, kind: 'round', share: 0.72, roof: 0.6 }); // prettier-ignore
    for (const px of [-184, -140, -96, -30, 30, 96, 140, 184]) {
      const isGreat = Math.abs(px) == 30,
        size = isGreat ? 13 : 11,
        high = isGreat ? 27 : 22;
      b.box([size, high, size], [px, 0, 0], brick, { wall: ARCHES, bay: size / 3, storey: high / 4 });
      for (const share of [0.25, 0.5, 0.75, 1]) rim(b, plot(size, size, px, 0), high * share - 0.4, LEDGE, style.trim);
      for (const [cx, cz] of plot(size - 0.6, size - 0.6, px, 0)) pinnacle(b, 1.3, 4, [cx, high, cz], style.trim);
      b.tier([size + 0.6, size + 0.6], [2, 2], 4.6, [px, high + 0.3, 0], style.roof, {}, style.trim);
    }
    b.box([48, 21, 20], [0, 0, -4], brick, { wall: ARCHES, bay: 6, storey: 7 });
    gable(b, 30, 7, 3, [0, 21, 5], style);
    clock(b, 2.4, [0, 17.4, 6.4]);
    for (const [px, letters] of [[0, 1]]) b.box([26 * letters, 1.8, 0.3], [px, 12.8, 6.4], [0.8, 0.78, 0.7], { wall: GLOW }); // prettier-ignore
  },
};
const platforms = railYard({
  ...{ x: -2406, z: -1331, angle: 0.438, long: 470, platforms: 8, beyond: 60 },
  trains: [[1, 30, 15], [2, 60, 14], [4, 40, 16], [7, 50, 15], [8, 20, 16], [11, 60, 13], [13, 40, 15]], // prettier-ignore
});
const newPlatforms = railYard({
  ...{ x: -2411, z: -1027, angle: 0.438, long: 280, platforms: 5, beyond: 60 },
  trains: [[1, 0, 11], [3, 20, 10], [4, 10, 11], [8, 0, 11]], // prettier-ignore
});

export const RAJ = [
  victoria,
  cathedral,
  planetarium,
  writers,
  gpo,
  reserveBank,
  court,
  lokBhavan,
  townHall,
  { x: -1326, z: 1650, angle: 0.11, room: [92, 178], make() {} },
  { x: -1690, z: -40, angle: 0.3, room: [100, 88], make() {} },
  museum,
  newMarket,
  metropolitan,
  minar,
  prinsep,
  howrahStation,
  platforms,
  newPlatforms,
];
