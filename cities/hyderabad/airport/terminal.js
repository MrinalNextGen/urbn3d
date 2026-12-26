import { flatRoof, floorUnderRoof, grown, level, makeGate, rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { deck } from '../../../src/engine/city/bridge-model.js';
import { BARE, COLUMNS, GLOW, HALL, METAL, PIERS, SLATS } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { GATES, OUTLINES } from './map.js';
import { FORECOURT, LEVEL, RAMPS } from './roads.js';

/*
 * One long hall for all flights, of 2008 and three times as large since 2023: sea green glass under a roof of grey sheets in soft waves, with
 * rows of raised lights like gills, two piers that end like wings, and a canopy of white cloth on arches over the road
 */

const ROOF = [0.33, 0.33, 0.325],
  PALE_ROOF = [0.42, 0.415, 0.395],
  EDGE = [0.2, 0.21, 0.225],
  CLOTH = [0.5, 0.465, 0.44],
  WHITE = [0.64, 0.64, 0.62],
  STEEL = [0.58, 0.585, 0.58],
  CEILING = [0.52, 0.51, 0.48],
  INSIDE = [0.17, 0.33, 0.32],
  GLASS = [0.05, 0.07, 0.08],
  WALL = [0.4, 0.4, 0.385],
  CONCRETE = [0.4, 0.39, 0.37];
const between = (from, to, share) => from + (to - from) * share;
const steps = (from, to, count) => Array.from({ length: count + 1 }, (_, i) => between(from, to, i / count));

/** A roof that curves from north to south. profile: [z, height], from the road to the planes. Below it a ceiling, at its ends a wall */
const makeCurvedRoof = (b, [west, east], profile, colour, thick = 1.5) => {
  const xs = steps(west, east, 12);
  sheet(b, profile.toReversed().map(([z, y]) => xs.map((x) => [x, y, z])), colour, { wall: METAL }); // prettier-ignore
  sheet(b, profile.map(([z, y]) => xs.map((x) => [x, y - thick, z])), CEILING, { wall: SLATS }); // prettier-ignore
  for (const [[z, y], side] of [
    [profile[0], -1],
    [profile.at(-1), 1],
  ]) {
    const [from, to] = side > 0 ? [west, east] : [east, west];
    b.quad([[from, y - thick, z], [to, y - thick, z], [to, y, z], [from, y, z]], EDGE); // prettier-ignore
  }
  for (const x of [west, east])
    profile.slice(1).forEach(([z, y], i) => {
      const [z0, y0] = profile[i];
      b.quad(
        [
          [x, y0 - thick, z0],
          [x, y - thick, z],
          [x, y, z],
          [x, y0, z0],
        ],
        EDGE,
      );
    });
};
const heightIn = (profile, z) => {
  const i = Math.max(
      1,
      profile.findIndex(([at]) => at >= z),
    ),
    [[z0, y0], [z1, y1]] = [profile[i - 1], profile[i]];
  return between(y0, y1, (z - z0) / (z1 - z0));
};
/** A raised light: like a gill, 24 metres long, open to one side */
const makeGill = (b, x, z, long, profile) => {
  const rows = steps(-1, 1, 10).map((share) => {
    const at = z + (share * long) / 2,
      y = heightIn(profile, at) + 0.05,
      size = 1 - share * share;
    return [[x - 2.6 * size, y, at], [x - 1.3 * size, y + 1.5 * size, at], [x + 0.9 * size, y + 2.5 * size, at], [x + 1.5 * size, y + 2.2 * size, at]]; // prettier-ignore
  });
  sheet(b, rows.toReversed(), PALE_ROOF);
  // glass on the open side
  sheet(b, rows.map((row, k) => [row[3], [x + 1.1 * (1 - (k / 5 - 1) ** 2), row[0][1], row[0][2]]]), GLASS, { wall: GLOW, uvs: (j, i) => [j, i] }); // prettier-ignore
};
const HALL_ROOF = [[20339, 21.6], [20350, 23.3], [20364, 24.6], [20380, 24.9], [20396, 24.2], [20412, 23], [20428, 21.8], [20440, 21.2]], // prettier-ignore
  UPPER_ROOF = [[20404, 25], [20414, 27], [20428, 28.6], [20444, 29], [20460, 28.2], [20474, 26.6], [20489, 24.4]]; // prettier-ignore
const makeHall = (b) => {
  const [WEST, EAST] = [-3407, -3088];
  b.walls(OUTLINES.hall, 0, 5, WALL, { wall: COLUMNS, bay: 9, storey: 5 }, EDGE);
  // the front, behind the canopy
  b.box([EAST - WEST, 15.4, 100], [(WEST + EAST) / 2, 5, 20378], INSIDE, { wall: HALL }, false);
  b.box([EAST - WEST + 2, 1.4, 16], [(WEST + EAST) / 2, 20.4, 20332], WHITE, {}, PALE_ROOF);
  makeCurvedRoof(b, [WEST - 1, EAST + 1], HALL_ROOF, ROOF);
  for (let i = 0; i < 17; i++) makeGill(b, -3391 + i * 18, 20367, 25, HALL_ROOF);
  // the side of the planes: one high wall of green glass, leaning out under the roof
  b.box([208, 19, 66], [-3247, 5, 20448], INSIDE, { wall: HALL }, false);
  makeCurvedRoof(b, [-3354, -3140], UPPER_ROOF, ROOF, 1.9);
  for (let i = 0; i < 12; i++) makeGill(b, -3344 + i * 17.7, 20446, 26, UPPER_ROOF);
  for (let x = -3350; x <= -3144; x += 8.6) b.box([0.4, 19.5, 0.5], [x, 5, 20481.3], STEEL);
  for (const y of [9.6, 14.4]) b.box([208, 0.35, 0.9], [-3247, y, 20481.3], STEEL);
  // lower parts on both sides of it
  for (const [from, to] of [
    [-3452, -3351],
    [-3143, -3086],
  ]) {
    b.box([to - from, 13, 48], [(from + to) / 2, 5, 20447], INSIDE, { wall: HALL }, false);
    makeCurvedRoof(b, [from - 0.5, to + 0.5], [[20418, 16.4], [20430, 18.6], [20446, 19.6], [20462, 18.6], [20476, 16.2]], PALE_ROOF); // prettier-ignore
  }
};

/** The canopy: three waves of white cloth over arches of steel, one every 20 metres */
const makeCanopy = (b) => {
  const [west, east, north, south] = FORECOURT,
    waves = [[20236, 20270, 21, 5.4], [20270, 20292, 21, 3.4], [20292, 20329, 21, 5]], // prettier-ignore
    bays = 16,
    wide = (east - west) / bays;
  const arch = ([from, to, foot, rise], share) => [foot + rise * Math.sin(Math.PI * share) ** 0.8, between(from, to, share)];
  for (const wave of waves) {
    const rows = steps(0, 1, 10).map((share) => {
      const [y, z] = arch(wave, share);
      // the cloth hangs a little between two arches
      return steps(0, bays * 4, bays * 4).map((i) => [
        west + (i * wide) / 4,
        y - 0.55 * Math.sin((Math.PI * (i % 4)) / 4) ** 2,
        z,
      ]);
    });
    sheet(b, rows.toReversed(), CLOTH, { wall: BARE });
    sheet(b, rows.map((row) => row.map(([x, y, z]) => [x, y - 0.12, z])), CLOTH, { wall: SLATS }); // prettier-ignore
    for (let i = 0; i <= bays; i++) {
      const x = west + i * wide,
        points = steps(0, 1, 8).map((share) => {
          const [y, z] = arch(wave, share);
          return [x, y - 0.5, z];
        });
      const low = points.map(([px, y, z], k) => [px, y - 1.9 * Math.sin((Math.PI * k) / 8) - 0.1, z]);
      points.slice(1).forEach((p, k) => {
        strut(b, points[k], p, 0.24, 0.24, WHITE, 6);
        strut(b, low[k], low[k + 1], 0.17, 0.17, WHITE, 5);
        strut(b, k % 2 ? points[k] : low[k], k % 2 ? low[k + 1] : points[k + 1], 0.1, 0.1, WHITE, 4);
      });
    }
  }
  for (const z of [20236.5, 20270, 20292, 20328.5]) strut(b, [west, 20.8, z], [east, 20.8, z], 0.34, 0.34, WHITE, 8);
  for (let i = 0; i <= bays; i++)
    for (const z of [20249, 20270, 20292]) {
      const x = Math.min(east - 1, Math.max(west + 1, west + i * wide));
      b.round([[0.62, 0], [0.48, 20.7]], [x, 0, z], STEEL, { sides: 12 }); // prettier-ignore
      if (z == 20249) strut(b, [x, 16, z], [x, 20.8, 20237], 0.22, 0.18, WHITE, 6);
    }
  // the floor in front of the doors
  const floor = [[west, north], [east, north], [east, south], [west, south]]; // prettier-ignore
  floorUnderRoof(b, floor, LEVEL);
  rim(b, floor, LEVEL - 1.6, [[0, 0], [0.4, 0.2], [0.4, 2.7], [0, 2.7], [0, 1.6]], WHITE); // prettier-ignore
  level(b, floor, LEVEL - 1.6, CONCRETE, { isCeiling: true });
  for (const [z0, z1] of [
    [20266, 20274],
    [20296, 20326],
  ]) {
    const walk = [[west + 2, z0], [east - 2, z0], [east - 2, z1], [west + 2, z1]]; // prettier-ignore
    b.walls(walk, LEVEL, 0.16, CONCRETE, {}, false);
    floorUnderRoof(b, walk, LEVEL + 0.16, { isPaved: true });
  }
  b.walls(grown(floor, -26).map(([x, z]) => [x, Math.max(z, 20302)]), 0, LEVEL - 1.7, INSIDE, { wall: GLOW, bay: 3, storey: 3 }, false); // prettier-ignore
};

/** A pier: glass on all sides, and one curved roof whose edges follow the outline. isEast: which way it leads */
const makePier = (b, outline, isEast) => {
  const [FLOOR, EAVES] = [5, 14.4],
    wide = grown(outline, 3.6),
    [from, to] = [Math.min(...wide.map(([x]) => x)), Math.max(...wide.map(([x]) => x))];
  b.walls(outline, 0, FLOOR, WALL, { wall: COLUMNS, bay: 9, storey: FLOOR }, false);
  b.walls(outline, FLOOR, EAVES - FLOOR + 0.3, INSIDE, { wall: HALL }, false);
  rim(b, outline, FLOOR - 0.5, [[0, 0], [0.7, 0.1], [0.7, 1.1], [0, 1.2]], WHITE); // prettier-ignore
  rim(b, wide, EAVES, [[-3.4, 0], [-0.8, 0.2], [0.2, 0.9], [0, 1.7]], EDGE); // prettier-ignore
  /** From the northern to the southern edge at this x */
  const span = (x) => {
    const zs = wide.flatMap(([ax, az], i) => {
      const [bx, bz] = wide[(i + 1) % wide.length];
      return ax > x != bx > x ? [az + ((bz - az) * (x - ax)) / (bx - ax)] : [];
    });
    return [Math.min(...zs), Math.max(...zs)];
  };
  const place = (x, share) => {
    const [north, south] = span(x),
      rise = Math.min(4.6, (south - north) * 0.075);
    return [x, EAVES + 1.7 + rise * (1 - Math.abs(2 * share - 1) ** 2.3), between(north, south, share)];
  };
  // closer together at the round end
  const xs = steps(0, 1, 44).map((s) => {
    const share = 0.014 + 0.9854 * (1 - (1 - s) ** 1.7);
    return isEast ? between(from, to, share) : between(to, from, share);
  });
  if (!isEast) xs.reverse();
  const shares = [1, 0.97, 0.91, 0.82, 0.7, 0.6, 0.5, 0.4, 0.3, 0.18, 0.09, 0.03, 0];
  sheet(b, shares.map((share) => xs.map((x) => place(x, share))), PALE_ROOF, { wall: METAL }); // prettier-ignore
  // five long lights where it widens
  const [near, far] = isEast ? [-2836, -2722] : [-3632, -3746];
  for (let k = 0; k < 5; k++) {
    const share = 0.2 + k * 0.15,
      points = steps(near + (isEast ? 1 : -1) * Math.abs(k - 2) * 7, far, 8).map((x) => place(x, share));
    points.slice(1).forEach(([x, y, z], i) => {
      const [px, py, pz] = points[i],
        [[ax, ay, az], [bx, by, bz]] = px < x ? [[px, py, pz], [x, y, z]] : [[x, y, z], [px, py, pz]]; // prettier-ignore
      b.quad([[ax, ay + 0.35, az + 1.1], [bx, by + 0.35, bz + 1.1], [bx, by + 0.75, bz - 1.1], [ax, ay + 0.75, az - 1.1]], GLASS, { wall: GLOW, across: 4 }); // prettier-ignore
      b.quad([[ax, ay - 0.2, az + 1.1], [bx, by - 0.2, bz + 1.1], [bx, by + 0.35, bz + 1.1], [ax, ay + 0.35, az + 1.1]], WHITE); // prettier-ignore
      b.quad([[bx, by - 0.2, bz - 1.1], [ax, ay - 0.2, az - 1.1], [ax, ay + 0.75, az - 1.1], [bx, by + 0.75, bz - 1.1]], WHITE); // prettier-ignore
    });
  }
};
/** The terminal for international departures of 2018 and the one for private planes: plain halls beside the large one */
const makeSideHalls = (b) => {
  for (const [outline, height] of [
    [OUTLINES.side, 13],
    [OUTLINES.aviation, 9],
  ]) {
    b.walls(outline, 0, height, [0.46, 0.455, 0.44], { wall: PIERS, bay: 7, storey: height / 2 }, false);
    flatRoof(b, outline, height, PALE_ROOF, { thick: 0.9, over: 0.5, wall: METAL, edge: EDGE });
  }
  for (const [x, z] of [
    [-3500, 20320],
    [-3470, 20320],
    [-3440, 20320],
    [-3036, 20356],
  ])
    b.box([7, 1.8, 4], [x, x < -3100 ? 13.9 : 9.9, z], WHITE, {}, EDGE);
};
export const makeTerminal = (b) => {
  makeHall(b);
  makeCanopy(b);
  makePier(b, OUTLINES.westPier, false);
  makePier(b, OUTLINES.eastPier, true);
  makeSideHalls(b);
  for (const ramp of RAMPS) deck(b, ramp, { colour: [0.5, 0.49, 0.46], thick: 1.6, pier: { every: 32, width: 2.2 } });
  for (const gate of GATES) makeGate(b, gate, [0.56, 0.56, 0.545], { floor: 5 });
};
