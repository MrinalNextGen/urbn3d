import { flatRoof, level, makeGate, rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { CURTAIN, GLOW, HALL, METAL, NICHES, PANELS } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { GATES, OUTLINES } from './map.js';

/* The two terminals: the international one of 2010 with a white roof on leaning tubes, the older domestic one. After photos on Wikimedia Commons */

const WHITE = [0.64, 0.65, 0.65],
  UNDER = [0.52, 0.53, 0.55],
  GLASS = [0.05, 0.085, 0.11],
  STEEL = [0.45, 0.47, 0.5],
  CONCRETE = [0.42, 0.41, 0.39];

/** A roof that bends a little from the road to the planes. road, field: its edges on the map [from, to] */
const longRoof = (b, road, field, high, over = 15) => {
  const [COLUMNS, ROWS] = [24, 12],
    [[ax, az], [bx, bz]] = road,
    [[cx, cz], [dx, dz]] = field;
  const at = (i, j, thick = 0) => {
    const u = i / COLUMNS,
      [px, pz, qx, qz] = [ax + (bx - ax) * u, az + (bz - az) * u, cx + (dx - cx) * u, cz + (dz - cz) * u],
      long = Math.hypot(qx - px, qz - pz),
      v = (-over + (j / ROWS) * (long + over + 6)) / long;
    return [px + (qx - px) * v, high - thick + 4.4 * Math.sin((j / ROWS) * Math.PI * 0.8) - (j / ROWS) * 4, pz + (qz - pz) * v];
  };
  const rows = (thick) => Array.from({ length: ROWS + 1 }, (_, j) => Array.from({ length: COLUMNS + 1 }, (_, i) => at(i, j, thick))); // prettier-ignore
  sheet(b, rows(0), WHITE, { wall: METAL });
  sheet(b, rows(0).map((row) => row.toReversed()), UNDER); // prettier-ignore
  sheet(b, rows(2.2), UNDER);
  sheet(b, rows(2.2).map((row) => row.toReversed()), UNDER); // prettier-ignore
  for (const j of [0, ROWS])
    for (let i = 0; i < COLUMNS; i++) {
      const edge = [at(i, j, 2.2), at(i + 1, j, 2.2), at(i + 1, j), at(i, j)];
      b.quad(edge, WHITE);
      b.quad(edge.toReversed(), WHITE);
    }
  // tubes that lean in pairs along the road
  for (let i = 1; i < COLUMNS; i += 2) {
    const [x, , z] = at(i, 0.9),
      [near, far] = [at(i - 0.9, 0.6, 2.2), at(i + 0.9, 0.6, 2.2)];
    for (const head of [near, far]) strut(b, [x, 0, z], head, 0.36, 0.3, STEEL, 8);
  }
};

export const makeTerminal = (b) => {
  b.moveTo(0, 0);
  const { international, domestic, cargo } = OUTLINES;
  b.walls(international, 0, 5.2, CONCRETE, { wall: NICHES, bay: 6, storey: 5.2 }, false);
  b.walls(international, 5.2, 9.4, [0.2, 0.22, 0.24], { wall: HALL, bay: 7 }, false);
  rim(b, international, 4.6, [[0, 0], [1, 0.1], [1, 0.7], [0, 0.9]], WHITE); // prettier-ignore
  level(b, international, 14.4, CONCRETE);
  longRoof(b, [[5254.7, -5686.1], [5503.7, -5938.2]], [[5313, -5618.1], [5565.7, -5876.5]], 18); // prettier-ignore

  b.walls(domestic, 0, 11.4, [0.5, 0.45, 0.37], { wall: PANELS, bay: 5, storey: 5.7 }, false);
  rim(b, domestic, 5, [[0, 0], [1.1, 0.1], [1.1, 0.8], [0, 1]], WHITE); // prettier-ignore
  flatRoof(b, domestic, 11.4, WHITE, { thick: 1.6, over: 3 });
  // its porch over the road, and a band of glass above
  longRoof(b, [[4942, -5573], [5054, -5463]], [[4918, -5548], [5030, -5438]], 12.4, 12); // prettier-ignore
  b.moveTo(4953, -5474, -0.77);
  b.box([110, 3.4, 40], [0, 13, 0], GLASS, { wall: CURTAIN, bay: 3, storey: 3.4 });
  b.box([113, 0.9, 43], [0, 16.4, 0], WHITE);
  b.moveTo(0, 0);
  if (cargo) {
    b.walls(cargo, 0, 11, [0.48, 0.5, 0.52], { wall: PANELS, bay: 8, storey: 11 }, [0.5, 0.52, 0.53]);
    rim(b, cargo, 10, [[0, 0], [0.8, 0.1], [0.8, 1], [0, 1.2]], WHITE); // prettier-ignore
  }
  for (const gate of GATES) makeGate(b, gate, WHITE, { glass: [0.06, 0.08, 0.09] });
  makeControlTower(b, 5127.3, -5283.1);
};
const makeControlTower = (b, x, z) => {
  b.round([[5, 0], [3.6, 6], [3.2, 30]], [x, 0, z], WHITE, { sides: 18 }); // prettier-ignore
  for (const y of [8, 15, 22]) b.round([[3.75, 0], [3.75, 0.8]], [x, y, z], [0.45, 0.12, 0.08], { sides: 18 }); // prettier-ignore
  b.round([[3.2, 0], [6.2, 3.4], [6.2, 4.4]], [x, 29, z], STEEL, { sides: 18 }); // prettier-ignore
  b.round([[5.6, 0], [6.6, 3.6]], [x, 33.4, z], GLASS, { sides: 18, wall: GLOW }); // prettier-ignore
  b.round([[7.2, 0], [7.2, 0.7], [0, 1.5]], [x, 37, z], WHITE, { sides: 18 }); // prettier-ignore
  strut(b, [x, 38, z], [x, 44, z], 0.16, 0.05, WHITE, 5);
};
