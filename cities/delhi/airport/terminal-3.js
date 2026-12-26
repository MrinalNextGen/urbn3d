import { flatRoof, floorUnderRoof, grown, level, makeGate, parkingDeck, rim } from '../../../src/engine/city/airport-parts.js';
import { COLUMNS, GLOW, HALL, METAL, SLATS } from '../../../src/engine/city/landmark-builder.js';
import { rectangle, strut } from '../../../src/engine/city/landmark-parts.js';
import { GATES, OUTLINES } from './map.js';
import { LEVEL } from './roads.js';

/*
 * Terminal 3, of 2010: a hall of 313 by 265 metres under a roof of broad folds, a white canopy on slanting struts over the road in front of it,
 * and two piers of more than a kilometre together. Outlines are from the map, the folds from above, the canopy is 27 metres high
 */

const ROOF = [0.42, 0.4, 0.35],
  PIER_ROOF = [0.4, 0.385, 0.34],
  WHITE = [0.66, 0.655, 0.63],
  CLADDING = [0.5, 0.505, 0.5],
  GREY = [0.23, 0.235, 0.235],
  STEEL = [0.62, 0.62, 0.61],
  INSIDE = [0.27, 0.32, 0.34],
  DARK_GLASS = [0.045, 0.07, 0.09],
  WALL = [0.36, 0.36, 0.35],
  CONCRETE = [0.4, 0.39, 0.37],
  LAWN = [0.07, 0.13, 0.04];
// x along the front from its north end, z from the road to the planes
const PLACE = { x: -12924, z: 8291, angle: Math.atan2(270, 158) },
  [LONG, DEEP] = [313, 264],
  FOLDS = 12,
  EAVES = 19.5,
  BAND = [122, 150]; // the flat part of the roof between the two halves, with the machines

/** Broad strips from the front to the back. Each is lifted along one side, more and more towards the band, with a window under it */
const makeFolds = (b, from, to, rise) => {
  const wide = LONG / FOLDS,
    parts = 8,
    lift = (share) => rise * Math.max(0, (share - 0.36) / 0.64) ** 1.1; // nothing at the far end
  for (let i = 0; i < FOLDS; i++) {
    const [low, high] = [i * wide, (i + 1) * wide];
    for (let k = 0; k < parts; k++) {
      const [s, t] = [k / parts, (k + 1) / parts],
        [z0, z1] = [s, t].map((share) => from + (to - from) * share),
        [y0, y1] = [lift(s), lift(t)].map((up) => EAVES + 1.4 + up),
        flat = EAVES + 1.4;
      const [near, far, yn, yf] = z0 > z1 ? [z0, z1, y0, y1] : [z1, z0, y1, y0];
      b.quad([[low, flat, near], [high, yn, near], [high, yf, far], [low, flat, far]], ROOF, { wall: METAL }); // prettier-ignore
      if (Math.max(yn, yf) > flat + 0.05)
        b.quad([[high, flat, near], [high, flat, far], [high, yf, far], [high, yn, near]], DARK_GLASS, { wall: GLOW, across: 4 }); // prettier-ignore
    }
    b.box([0.5, 0.35, Math.abs(to - from)], [low + 0.3, EAVES + 1.4, (from + to) / 2], WHITE);
    // the open end of a fold at the band
    const up = EAVES + 1.4 + lift(1);
    b.quad([[low, EAVES + 1.4, to], [high, EAVES + 1.4, to], [high, up, to], [low, EAVES + 1.41, to]], DARK_GLASS, { wall: GLOW, across: 9 }); // prettier-ignore
    // small skylights in a row
    for (const share of [0.12, 0.27])
      b.box([1.6, 0.4, 1.6], [low + wide / 2, EAVES + 1.4, from + (to - from) * share], WHITE, {}, GREY);
  }
};
const makeHall = (b) => {
  const middle = [LONG / 2, 0, DEEP / 2];
  b.box([LONG - 6, LEVEL, DEEP - 4], [middle[0], 0, middle[2]], WALL, { wall: COLUMNS, bay: 9, storey: LEVEL }, false);
  b.box([LONG - 10, EAVES - LEVEL, DEEP - 8], [middle[0], LEVEL, middle[2]], INSIDE, { wall: HALL }, false);
  flatRoof(b, rectangle(LONG, DEEP).map(([x, z]) => [x + middle[0], z + middle[2]]), EAVES, GREY, { thick: 1.4, over: 1.5, edge: WHITE }); // prettier-ignore
  makeFolds(b, 3, BAND[0], 3.4);
  makeFolds(b, DEEP - 3, BAND[1], 5.4);
  // machines, and two long skylights
  const y = EAVES + 1.4;
  for (const x of [52, 258]) {
    b.box([44, 1.8, 11], [x, y, 136], CLADDING, {}, false);
    b.box([42, 0.3, 9], [x, y + 1.8, 136], DARK_GLASS, { wall: GLOW }, [0.3, 0.32, 0.33]);
  }
  for (let i = 0; i < 26; i++) {
    const x = 8 + i * 11.8;
    if (Math.abs(x - 52) > 28 && Math.abs(x - 258) > 28) b.box([5, 2.2, 3.4], [x, y, 129 + ((i * 7) % 15)], CLADDING, {}, GREY);
  }
};
/** In front of the doors: slanting glass, the road, and the canopy over both */
const makeForecourt = (b) => {
  const floor = [[-9, -36], [LONG + 9, -36], [LONG + 9, 3], [-9, 3]]; // prettier-ignore
  floorUnderRoof(b, floor, LEVEL);
  rim(b, floor, LEVEL - 1.8, [[0, 0], [0.4, 0.2], [0.4, 2.9], [0, 2.9], [0, 1.8]], CLADDING); // prettier-ignore
  level(b, floor, LEVEL - 1.8, CONCRETE, { isCeiling: true });
  for (const [z, wide] of [
    [-4.5, 13],
    [-19.5, 4],
    [-33.5, 3],
  ]) {
    b.box([LONG, 0.16, wide], [LONG / 2, LEVEL, z], CONCRETE, {}, false);
    floorUnderRoof(b, rectangle(LONG, wide).map(([x, dz]) => [x + LONG / 2, z + dz]), LEVEL + 0.16, { isPaved: true }); // prettier-ignore
  }
  // the glass leans out under the canopy
  b.quad(
    [
      [0, LEVEL, 1],
      [LONG, LEVEL, 1],
      [LONG, 22, -7],
      [0, 22, -7],
    ],
    DARK_GLASS,
    { wall: GLOW, across: 104, up: 6 },
  );
  for (let i = 0; i <= 26; i++) {
    const x = (i * LONG) / 26;
    b.box([0.35, 14, 0.35], [x, LEVEL, -6.6], STEEL);
  }
  // eight broad sheets, higher at the edge than over the doors
  const [OVER_DOORS, EDGE] = [22, 27],
    count = 8,
    wide = LONG / count,
    fold = 1.7;
  for (let i = 0; i < count; i++) {
    const [x0, x1] = [i * wide, (i + 1) * wide],
      xm = x1 - wide * 0.24;
    for (const [from, to, up0, up1] of [
      [x0, xm, 0, fold],
      [xm, x1, fold, 0],
    ]) {
      const at = (x, up, z, y) => [x, y + up, z];
      const sheet = (thick) => [at(from, up0 - thick, -39, EDGE), at(to, up1 - thick, -39, EDGE), at(to, up1 - thick, 5, OVER_DOORS), at(from, up0 - thick, 5, OVER_DOORS)]; // prettier-ignore
      const [a, c, d, e] = sheet(0),
        [f, g, h, k] = sheet(1.3);
      b.quad([a, c, d, e], WHITE, { wall: METAL });
      b.quad([k, h, g, f], WHITE, { wall: SLATS });
      b.quad([f, g, c, a], WHITE);
      b.quad([h, k, e, d], WHITE);
    }
    b.box([1.2, 0.35, 2.6], [x0 + wide * 0.4, 24.9, -15], GREY);
  }
  for (const x of [0, LONG])
    b.quad([[x, EDGE - 1.3, -39], [x, OVER_DOORS - 1.3, 5], [x, OVER_DOORS, 5], [x, EDGE, -39]], WHITE); // prettier-ignore
  // white struts that open like a V, in two rows
  const under = (z) => EDGE - 1.1 + ((z + 39) / 44) * (OVER_DOORS - EDGE);
  for (let i = 0; i <= count * 2; i++) {
    const x = (i * LONG) / (count * 2);
    for (const [z, spread] of [
      [-32, 6],
      [-19.5, 7],
    ]) {
      b.round([[1, 0], [0.75, 7]], [x, LEVEL, z], WHITE, { sides: 14 }); // prettier-ignore
      for (const side of [-1, 1]) {
        const toX = Math.min(LONG, Math.max(0, x + side * spread));
        for (const [dz, thin] of [
          [-3.5, 0.2],
          [4.5, 0.2],
        ])
          strut(b, [x, LEVEL + 6.8, z], [toX, under(z + dz), z + dz], 0.34, thin, WHITE, 7);
      }
    }
  }
};
/** Two lower roofs over the roads for the arrivals */
const makeArrivals = (b) => {
  const HIGH = 13;
  for (const [from, to, z] of [
    [46, 305, -49],
    [58, 294, -69.5],
  ]) {
    const [long, x] = [to - from, (from + to) / 2];
    for (const side of [-1, 1])
      b.quad([[from, HIGH + 0.2, z + side * 8], [to, HIGH + 0.2, z + side * 8], [to, HIGH + 1.6, z], [from, HIGH + 1.6, z]], WHITE, { wall: METAL }); // prettier-ignore
    b.box([long, 0.5, 16], [x, HIGH - 0.4, z], WHITE);
    for (let at = 7; at < long; at += 14.5) {
      for (const side of [-4, 4]) {
        b.box([1.7, 0.4, 1.7], [from + at, HIGH + 0.85, z + side], WHITE, {}, GREY);
      }
      b.round([[0.45, 0], [0.4, HIGH - 0.4]], [from + at, 0, z], WHITE, { sides: 10 }); // prettier-ignore
    }
  }
};
/** Long halls with the gates: glass between a white frame and a flat roof with a raised middle */
const makePiers = (b) => {
  const [FLOOR, HIGH] = [4.6, 13.8];
  for (const outline of [OUTLINES.t3North, OUTLINES.t3South]) {
    b.walls(outline, 0, FLOOR, WALL, { wall: COLUMNS, bay: 9, storey: FLOOR }, false);
    b.walls(outline, FLOOR, HIGH - FLOOR, INSIDE, { wall: HALL }, false);
    rim(b, outline, FLOOR - 0.6, [[0, 0], [0.8, 0.1], [0.8, 1.2], [0, 1.3]], CLADDING); // prettier-ignore
    flatRoof(b, outline, HIGH, PIER_ROOF, { thick: 1.6, over: 3.4, wall: METAL, edge: CLADDING });
    const raised = grown(outline, -13);
    rim(b, raised, HIGH + 1.6, [[0, 0], [0, 1.5], [-0.8, 1.9]], GREY, { wall: undefined }); // prettier-ignore
    level(b, grown(raised, -0.8), HIGH + 3.5, PIER_ROOF, { wall: METAL });
  }
};
/** Five floors for cars, the way to it, and the station of the Airport Express */
const makeGroundside = (b) => {
  parkingDeck(b, OUTLINES.t3Parking, 17, 5, CONCRETE, [0.3, 0.29, 0.27]);
  const [x, z] = [-12566, 8515];
  b.moveTo(x, z, Math.atan2(-26, 95));
  for (const [dx, dz] of [
    [-62, 0],
    [-20, 0],
    [22, 0],
    [64, 0],
  ])
    b.box([14, 1.4, 88], [dx, 17, dz], WHITE, {}, LAWN);
  b.moveTo(0, 0);
  for (const outline of [OUTLINES.t3Station, OUTLINES.t3Walk]) {
    b.walls(outline, 0, 7, CONCRETE, { wall: COLUMNS, bay: 8, storey: 7 }, false);
    b.walls(outline, 7, 5, INSIDE, { wall: HALL }, false);
    flatRoof(b, outline, 12, WHITE, { thick: 0.9, over: 1.2, edge: CLADDING });
  }
};
export const makeTerminal3 = (b) => {
  b.moveTo(PLACE.x, PLACE.z, PLACE.angle);
  makeHall(b);
  makeForecourt(b);
  makeArrivals(b);
  b.moveTo(0, 0);
  makePiers(b);
  makeGroundside(b);
  for (const gate of GATES) if (gate.path[0][0] < -12800 || gate.path[0][1] > 8300) makeGate(b, gate, CLADDING, { floor: 4.6 });
};
