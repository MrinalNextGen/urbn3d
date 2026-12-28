import { grown, level, makeGate, rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { CURTAIN, GLOW, HALL, METAL, NICHES, SLATS } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { GATES, OUTLINES } from './map.js';

/* The terminal of 2013, two arms of glass under one white roof in waves. After photos on Wikimedia Commons */

const WHITE = [0.64, 0.65, 0.65],
  UNDER = [0.55, 0.55, 0.54],
  GLASS = [0.05, 0.085, 0.1],
  STEEL = [0.5, 0.51, 0.52],
  CONCRETE = [0.42, 0.41, 0.39];
const mix = ([ax, az], [bx, bz], share) => [ax + (bx - ax) * share, az + (bz - az) * share];

/** A roof between the edge over the road and that of the planes, both [from, to] on the map. waves: across it */
const wavyRoof = (b, road, field, waves, { over = 17, beyond = 5, high = 21 } = {}) => {
  const [COLUMNS, ROWS] = [waves * 8, 12],
    at = (i, j, thick = 0) => {
      const share = i / COLUMNS,
        [p, q] = [mix(...road, share), mix(...field, share)],
        long = Math.hypot(q[0] - p[0], q[1] - p[1]),
        u = (j / ROWS) * (long + over + beyond) - over,
        [x, z] = mix(p, q, u / long),
        v = j / ROWS,
        wave = Math.abs(Math.sin(share * waves * Math.PI)) ** 0.8;
      return [x, high - thick - 7.4 * v ** 1.4 + 1.6 * Math.sin(v * 9.4) + wave * (3.4 - 1.8 * v), z];
    },
    rows = (thick) => Array.from({ length: ROWS + 1 }, (_, j) => Array.from({ length: COLUMNS + 1 }, (_, i) => at(i, j, thick)));
  sheet(b, rows(0), WHITE, { wall: METAL });
  sheet(b, rows(0.9).map((row) => row.toReversed()), UNDER, { wall: SLATS }); // prettier-ignore
  const [top, low] = [rows(0), rows(0.9)];
  const edge = (upper, lower, turned) => {
    for (let i = 1; i < upper.length; i++) {
      const ring = [lower[i - 1], lower[i], upper[i], upper[i - 1]];
      b.quad(turned ? ring.toReversed() : ring, WHITE);
    }
  };
  edge(top[0], low[0], false);
  edge(top[ROWS], low[ROWS], true);
  edge(top.map((row) => row[0]), low.map((row) => row[0]), true); // prettier-ignore
  edge(top.map((row) => row.at(-1)), low.map((row) => row.at(-1)), false); // prettier-ignore
  // columns like trees along the road
  for (let k = 0; k <= waves; k++) {
    const i = Math.min(COLUMNS - 1, Math.max(1, k * 8)),
      y = at(i, 1)[1],
      foot = at(i, 1.8);
    b.round([[0.7, 0], [0.55, y - 7]], [foot[0], 0, foot[2]], WHITE, { sides: 10 }); // prettier-ignore
    for (const [di, dj] of [
      [-2, 0.6],
      [2, 0.6],
      [-2, 3],
      [2, 3],
    ]) {
      // prettier-ignore
      const to = at(Math.min(COLUMNS, Math.max(0, i + di)), dj, 0.9);
      strut(b, [foot[0], y - 7, foot[2]], to, 0.3, 0.18, WHITE, 6);
    }
    if (k < waves) {
      // a band of light in every wave
      const [p, q, r, s] = [at(k * 8 + 4.5, 4), at(k * 8 + 3.5, 4), at(k * 8 + 3.5, 8), at(k * 8 + 4.5, 8)].map(([px, py, pz]) => [px, py + 0.12, pz]); // prettier-ignore
      b.quad([p, s, r, q], GLASS, { wall: GLOW });
    }
  }
};

export const makeTerminal = (b) => {
  const line = OUTLINES.main;
  b.moveTo(0, 0);
  b.walls(line, 0, 5.4, CONCRETE, { wall: NICHES, bay: 6, storey: 5.4 }, false);
  b.walls(line, 5.4, 8.8, [0.2, 0.22, 0.22], { wall: HALL, bay: 7 }, false);
  rim(b, line, 4.8, [[0, 0], [1, 0.1], [1, 0.7], [0, 0.9]], WHITE); // prettier-ignore
  level(b, grown(line, -0.5), 13.8, CONCRETE);
  // the long arm to the north, and the one to the west
  wavyRoof(b, [[7721, -7966], [7694.7, -7655]], [[7853, -7966], [7819, -7640]], 7); // prettier-ignore
  wavyRoof(b, [[7712, -7668], [7552, -7600]], [[7806, -7596], [7600, -7505]], 5); // prettier-ignore
  b.walls([[7600, -7505], [7511.3, -7466.9], [7503.6, -7484.8], [7591.1, -7523.3]], 13.6, 3, GLASS, { wall: CURTAIN, bay: 2.6, storey: 3 }, WHITE); // prettier-ignore
  for (const gate of GATES) makeGate(b, gate, WHITE, { glass: [0.06, 0.08, 0.09] });
  makeOld(b);
  makeCargo(b);
  makeControlTower(b, 7933.4, -8787.4);
};

/** The terminals from before, in the north */
const makeOld = (b) => {
  const line = OUTLINES.old,
    cream = [0.5, 0.46, 0.38];
  b.walls(line, 0, 11, cream, { wall: NICHES, bay: 4.4, storey: 5.5 }, [0.4, 0.39, 0.37]);
  for (const y of [5, 10.4]) rim(b, line, y, [[0, 0], [0.9, 0.1], [0.9, 0.7], [0, 0.9]], WHITE); // prettier-ignore
  b.box([44, 4.4, 70], [7812, 11, -8110], cream, { wall: NICHES, bay: 4.4, storey: 4.4 });
};
/** The hall for cargo, between the old terminals and the tower */
const makeCargo = (b) => {
  const line = OUTLINES.cargo;
  b.walls(line, 0, 12, [0.2, 0.27, 0.34], { wall: SLATS, bay: 3, storey: 6 }, [0.29, 0.3, 0.3]);
  rim(b, line, 0, [[0, 0], [0.2, 0], [0.2, 4.6], [0, 4.7]], CONCRETE); // prettier-ignore
  rim(b, line, 11, [[0, 0], [0.7, 0.1], [0.7, 1], [0, 1.2]], WHITE); // prettier-ignore
};
const makeControlTower = (b, x, z) => {
  b.box([24, 9, 18], [x - 6, 0, z + 6], CONCRETE, { wall: NICHES, bay: 4, storey: 4.5 });
  b.round([[4.6, 0], [3.9, 24], [3.9, 44]], [x, 0, z], WHITE, { sides: 18 }); // prettier-ignore
  b.round([[3.9, 0], [6.8, 4], [6.8, 5]], [x, 42, z], STEEL, { sides: 18 }); // prettier-ignore
  b.round([[6.2, 0], [7.4, 4]], [x, 47, z], GLASS, { sides: 18, wall: GLOW }); // prettier-ignore
  b.round([[8, 0], [8, 0.8], [0, 1.6]], [x, 51, z], WHITE, { sides: 18 }); // prettier-ignore
  strut(b, [x, 52, z], [x, 58, z], 0.16, 0.05, WHITE, 5);
};
