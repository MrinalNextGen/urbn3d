import { grown, level, makeGate, rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { CURTAIN, GLOW, HALL, METAL, NICHES, SLATS } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { merlons } from '../../../src/engine/city/monument-parts.js';
import { GATES, OUTLINES } from './map.js';

/*
 * Terminal 2 of 2009: a hall of glass under one roof of grey sheets, which leans far out over the road on white trusses, with pairs of
 * slanted slabs in the colour of sand before it. After photos on Wikimedia Commons
 */

const HALL_AT = [-1303, 9705, -0.087],
  ROOF = [0.4, 0.4, 0.39],
  EDGE = [0.33, 0.3, 0.27],
  WHITE = [0.64, 0.64, 0.62],
  SAND = [0.55, 0.38, 0.17],
  BROWN = [0.2, 0.125, 0.075],
  STONE = [0.46, 0.38, 0.29],
  GLASS = [0.045, 0.07, 0.08],
  PINK = [0.42, 0.21, 0.155],
  TRIM = [0.56, 0.44, 0.34];
const steps = (from, to, count) => Array.from({ length: count + 1 }, (_, i) => from + ((to - from) * i) / count);
/** How high the roof is: highest over the doors, down to the planes, and up again at its edge over the road */
const roofAt = (z) => (z < -34 ? 15.6 + ((-34 - z) / 34) * 3.4 : 15.6 - ((z + 34) / 86) * 3.2);
const [WEST, EAST, NORTH, SOUTH] = [-93, 90, -68, 53];

export const makeTerminal = (b) => {
  b.moveTo(...HALL_AT);
  const xs = steps(WEST, EAST, 12),
    zs = [NORTH, -58, -46, -34, -12, 10, 32, SOUTH];
  sheet(b, zs.toReversed().map((z) => xs.map((x) => [x, roofAt(z), z])), ROOF, { wall: METAL }); // prettier-ignore
  sheet(b, zs.map((z) => xs.map((x) => [x, roofAt(z) - 1.5, z])), WHITE, { wall: SLATS }); // prettier-ignore
  b.box([EAST - WEST, 2.2, 0.6], [(WEST + EAST) / 2, roofAt(NORTH) - 1.9, NORTH - 0.2], EDGE);
  b.box([EAST - WEST, 1.6, 0.6], [(WEST + EAST) / 2, roofAt(SOUTH) - 1.55, SOUTH + 0.2], EDGE);
  for (const x of [WEST, EAST]) for (let i = 1; i < zs.length; i++) {
    const [p, q] = [zs[i - 1], zs[i]];
    b.quad([[x, roofAt(p) - 1.5, p], [x, roofAt(q) - 1.5, q], [x, roofAt(q), q], [x, roofAt(p), p]], EDGE); // prettier-ignore
    b.quad([[x, roofAt(q) - 1.5, q], [x, roofAt(p) - 1.5, p], [x, roofAt(p), p], [x, roofAt(q), q]], EDGE); // prettier-ignore
  } // prettier-ignore
  // lights in the roof
  for (let x = -78; x <= 76; x += 14)
    for (const [from, to] of [[-22, 8], [16, 44]]) // prettier-ignore
      b.quad([[x, roofAt(to) + 0.2, to], [x + 3, roofAt(to) + 0.2, to], [x + 3, roofAt(from) + 0.2, from], [x, roofAt(from) + 0.2, from]], GLASS, { wall: GLOW }); // prettier-ignore
  // the hall: a row of doors, glass above it, stone at its ends
  b.box([170, 13.6, 78], [-1, 0, 8], [0.2, 0.2, 0.18], { wall: HALL }, false);
  b.box([172, 0.5, 3], [-1, 4.6, -32], WHITE);
  for (const side of [-1, 1]) b.box([9, 13.4, 80], [side * 86 - 1.5, 0, 8], STONE);
  // the roof hangs on white trusses, each on a pair of slanted slabs
  for (const x of [-74, -44, -15, 15, 44, 74]) {
    for (const [side, colour] of [
      [-1, SAND],
      [1, BROWN],
    ]) {
      // prettier-ignore
      const [l, r] = [x + side * 1.5 - 0.55, x + side * 1.5 + 0.55],
        at = (px, y, z) => [px, y, z],
        [low, up, top] = [[-63, -56.4], [-65.6, -60.4], side < 0 ? 12.4 : 11]; // prettier-ignore
      for (const [px, isRight] of [
        [l, false],
        [r, true],
      ]) {
        // prettier-ignore
        const ring = [at(px, 0, low[0]), at(px, 0, low[1]), at(px, top - 2.4, up[1]), at(px, top, up[0])];
        b.quad(isRight ? ring.toReversed() : ring, colour);
      }
      for (const [k, isBack] of [
        [0, false],
        [1, true],
      ]) {
        // prettier-ignore
        const ring = [at(l, 0, low[k]), at(r, 0, low[k]), at(r, top - k * 2.4, up[k]), at(l, top - k * 2.4, up[k])];
        b.quad(isBack ? ring : ring.toReversed(), colour);
      }
      b.quad([at(l, top - 2.4, up[1]), at(r, top - 2.4, up[1]), at(r, top, up[0]), at(l, top, up[0])], colour);
    }
    for (const side of [-1, 1]) {
      const lines = [[[x + side, 9.6, -62], [x + side * 6, roofAt(-50) - 1.7, -50]], [[x + side, 9.6, -60.6], [x + side * 6, roofAt(-38) - 1.7, -38]]]; // prettier-ignore
      for (const [from, to] of lines) strut(b, from, to, 0.24, 0.2, WHITE, 6);
      strut(b, [x + side * 0.6, 8, -57], [x + side * 0.6, 4.8, -33], 0.18, 0.18, WHITE, 6);
    }
    for (const z of [-50, -38]) b.box([13, 0.5, 0.5], [x, roofAt(z) - 2.1, z], WHITE);
  }
  for (let x = -84; x <= 84; x += 8.4) b.box([0.35, 13, 0.4], [x, 0, -31.4], WHITE);
  // the side of the planes: a long wall of glass, and round rooms of glass where the bridges begin
  b.box([112, 11.4, 9], [-1, 0, 52], GLASS, { wall: CURTAIN, bay: 2.4, storey: 3.8 }, ROOF);
  for (const [x, z] of [
    [-28, 54],
    [47, 54],
  ]) {
    // prettier-ignore
    b.round([[9, 0], [9, 12], [9.3, 12.1], [9.3, 12.9], [0, 13]], [x, 0, z], GLASS, { sides: 28, wall: CURTAIN, windows: 28 }); // prettier-ignore
    b.round([[9.4, 12], [9.4, 13], [0, 13.1]], [x, 0, z], WHITE, { sides: 28 }); // prettier-ignore
  }
  // the pavement before the doors, and the flower beds
  b.box([176, 0.22, 26], [-1, 0, -44], [0.42, 0.38, 0.34]);
  b.moveTo(0, 0);
  for (const gate of GATES) makeGate(b, gate, WHITE, { glass: [0.06, 0.08, 0.09] });
  makeOld(b);
  makeControlTower(b, -691.4, 9679.1);
};

/** Terminal 1, the old one: pink like the city, with small shields on its edge and its tower on the roof */
const makeOld = (b) => {
  const line = OUTLINES.old;
  b.walls(line, 0, 8.4, PINK, { wall: NICHES, bay: 3.6, storey: 4.2 }, false);
  for (const y of [4.2, 8.2]) rim(b, line, y, [[0, -0.2], [1.2, -0.4], [1.2, -0.15], [0, 0.3]], TRIM); // prettier-ignore
  level(b, grown(line, -0.2), 8.4, [0.42, 0.36, 0.3]);
  merlons(b, line, 8.4, PINK, { high: 1.1, every: 1.4 });
  b.box([40, 4.2, 22], [-1786, 8.4, 10446], PINK, { wall: NICHES, bay: 3.4, storey: 4.2 });
  b.box([9, 13, 9], [-1822, 8.4, 10462], PINK, { wall: NICHES, bay: 3, storey: 4.3 });
  b.round([[6.4, 0], [7, 3.4]], [-1822, 21.4, 10462], GLASS, { sides: 8, wall: GLOW }); // prettier-ignore
  b.round([[7.8, 0], [7.8, 1], [0, 1.6]], [-1822, 24.8, 10462], TRIM, { sides: 8 }); // prettier-ignore
  b.round([[0.14, 0], [0.05, 9]], [-1822, 26, 10462], WHITE, { sides: 5 }); // prettier-ignore
};
const makeControlTower = (b, x, z) => {
  b.box([22, 8, 16], [x + 8, 0, z + 6], STONE, { wall: NICHES, bay: 3.6, storey: 4 });
  b.round([[3.6, 0], [3.3, 26]], [x, 0, z], [0.5, 0.47, 0.42], { sides: 16 }); // prettier-ignore
  b.round([[3.3, 0], [6, 3], [6, 4]], [x, 26, z], PINK, { sides: 16 }); // prettier-ignore
  b.round([[5.6, 0], [6.6, 3.6]], [x, 30, z], GLASS, { sides: 16, wall: GLOW }); // prettier-ignore
  b.round([[7.2, 0], [7.2, 0.8], [0, 1.4]], [x, 33.6, z], WHITE, { sides: 16 }); // prettier-ignore
  strut(b, [x, 35, z], [x, 42, z], 0.16, 0.05, WHITE, 5);
};
