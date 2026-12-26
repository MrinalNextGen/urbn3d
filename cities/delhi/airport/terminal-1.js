import { flatRoof, floorUnderRoof, grown, level, makeGate, rim } from '../../../src/engine/city/airport-parts.js';
import { BARE, COLUMNS, GLOW, HALL, METAL, PIERS } from '../../../src/engine/city/landmark-builder.js';
import { rectangle } from '../../../src/engine/city/landmark-parts.js';
import { GATES, OUTLINES } from './map.js';
import { LEVEL_1 as LEVEL } from './roads.js';

/*
 * Terminal 1 as it was opened in 2024, and Terminal 2 of 1986. T1 is a Y: two wings along the road, and one long pier. Its pale roof has rows of
 * narrow skylights, stands on tall round columns, and has cream coloured tents in front of it
 */

const ROOF = [0.455, 0.44, 0.38],
  WHITE = [0.68, 0.675, 0.65],
  SILVER = [0.36, 0.37, 0.38],
  CREAM = [0.72, 0.665, 0.55],
  INSIDE = [0.24, 0.36, 0.36],
  GLASS = [0.06, 0.085, 0.09],
  WALL = [0.4, 0.4, 0.38],
  SLATE = [0.13, 0.14, 0.145],
  CONCRETE = [0.42, 0.4, 0.36];
const [EAVES, THICK] = [21, 2.2],
  TOP = EAVES + THICK;

/** A narrow skylight with a frame: its middle, length and direction */
const makeSlot = (b, x, z, long, angle, y = TOP) => {
  b.moveTo(x, z, angle);
  b.box([long, 0.7, 5], [0, y, 0], WHITE, {}, false);
  b.quad([[-long / 2 + 0.6, y + 0.72, 1.9], [long / 2 - 0.6, y + 0.72, 1.9], [long / 2 - 0.6, y + 0.72, -1.9], [-long / 2 + 0.6, y + 0.72, -1.9]], GLASS, { wall: GLOW, across: Math.round(long / 2.4) }); // prettier-ignore
  b.quad(
    [
      [-long / 2, y + 0.7, 2.5],
      [long / 2, y + 0.7, 2.5],
      [long / 2, y + 0.7, -2.5],
      [-long / 2, y + 0.7, -2.5],
    ],
    WHITE,
  );
  b.moveTo(0, 0);
};
/** From above: dark fields with two rows of white diamonds, over the halls where the ways meet */
const makeDiamonds = (b, corners, places) => {
  level(b, corners, TOP + 0.1, SLATE);
  for (const [x, z] of places)
    rim(b, [[x - 9, z], [x, z + 5.4], [x + 9, z], [x, z - 5.4]], TOP + 0.1, [[0, 0], [0, 0.5], [-1.5, 0.5], [-1.5, 0]], WHITE); // prettier-ignore
};
/** The corner of glass between the two wings, in triangles */
const makeCrystal = (b) => {
  const corners = [[-9395, 7450], [-9351, 7442], [-9338, 7543], [-9372, 7517], [-9390, 7501]], // prettier-ignore
    y = TOP + 0.12;
  level(b, corners, y, GLASS);
  for (let row = 0; row < 9; row++)
    for (let i = 0; i < 5; i++) {
      const [x, z] = [-9390 + i * 10 + row * 1.6, 7452 + row * 9.6],
        size = 4.3;
      if (x > -9347 + row * 1.1 || (z > 7500 && x < -9390 + (z - 7500) * 1.15)) continue;
      const tip = [x, y + 2.2, z];
      const foot = [[x - size, y, z + size], [x + size, y, z + size], [x + size, y, z - size], [x - size, y, z - size]]; // prettier-ignore
      foot.forEach((p, k) => b.quad([p, foot[(k + 1) % 4], tip, p], k % 2 ? [0.3, 0.33, 0.35] : [0.14, 0.16, 0.18]));
    }
};
/** Along a front from one corner to the other: tall columns, and tents over the road. out: the direction to the road */
const makeFront = (b, [ax, az], [bx, bz], tents) => {
  const long = Math.hypot(bx - ax, bz - az),
    [dx, dz] = [(bx - ax) / long, (bz - az) / long],
    out = [-dz, dx],
    at = (along, far) => [ax + dx * along + out[0] * far, az + dz * along + out[1] * far];
  for (let along = 6; along < long; along += 14) {
    const [x, z] = at(along, -2.6);
    b.round([[0.95, 0], [0.95, EAVES + 0.3]], [x, 0, z], WHITE, { sides: 14 }); // prettier-ignore
  }
  const angle = Math.atan2(dz, dx),
    size = 14;
  for (let i = 0; i < Math.floor((long - tents[0]) / size); i++)
    for (const row of [0, 1]) {
      const [x, z] = at(tents[0] + (i + 0.5) * size, 9 + row * size);
      b.moveTo(x, z, angle + Math.PI / 4);
      b.round([[size * 0.7, 0.4], [size * 0.42, 1], [size * 0.2, 2.2], [0.5, 4.2]], [0, LEVEL + 6.4, 0], CREAM, { sides: 4, wall: BARE }); // prettier-ignore
      b.round([[0.32, 0], [0.24, LEVEL + 10.8]], [0, 0, 0], WHITE, { sides: 8 }); // prettier-ignore
      b.moveTo(0, 0);
    }
  // the floor in front of the doors
  const walk = [at(2, -1), at(long - 2, -1), at(long - 2, 7), at(2, 7)];
  b.walls(walk, LEVEL - 1.4, 1.4, CONCRETE, {}, false);
  floorUnderRoof(b, walk, LEVEL + 0.02, { isPaved: true });
};
const makeTerminal1Halls = (b) => {
  const { t1, t1Side } = OUTLINES,
    glass = grown(t1, -5);
  b.walls(grown(t1, -1), 0, LEVEL - 0.6, WALL, { wall: COLUMNS, bay: 9, storey: LEVEL - 0.6 }, false);
  rim(b, grown(t1, -5), LEVEL - 0.6, [[4, 0], [4.4, 0.2], [4.4, 1.2], [0, 1.3]], SILVER); // prettier-ignore
  b.walls(glass, LEVEL, EAVES - LEVEL + 0.1, INSIDE, { wall: HALL }, false);
  // the broad silver edge of the roof
  const wide = grown(t1, 1.5);
  rim(
    b,
    wide,
    EAVES,
    [
      [-6.4, 0],
      [-1, 0.3],
      [0.2, 1],
      [0.2, 1.7],
      [-0.7, THICK],
    ],
    SILVER,
  );
  level(b, grown(t1, 0.8), TOP, ROOF, { wall: METAL });
  b.walls(t1Side, 0, 9, WALL, { wall: PIERS, bay: 6, storey: 4.5 }, CONCRETE);
  // skylights across the two wings and along the pier
  for (let i = 0; i < 7; i++) {
    makeSlot(b, -9447 + i * 3.4, 7283 + i * 23.5, 40, 0.115);
    if (i < 6) makeSlot(b, -9393 + i * 2.6, 7294 + i * 23.5, 30, 0.115);
  }
  for (let i = 0; i < 6; i++) {
    makeSlot(b, -9391 - i * 17.5, 7568 + i * 23.5, 34, 0.6);
    makeSlot(b, -9441 - i * 17.5, 7540 + i * 23.5, 38, 0.6);
  }
  for (let i = 0; i < 9; i++) {
    const [x, z] = [-10008 + i * 47, 7319 + i * 11.7],
      side = i % 2 ? -7 : 7;
    makeSlot(b, x - side * 0.24, z + side * 0.97, 32, 0.244);
  }
  makeSlot(b, -9532, 7414, 34, -0.12);
  makeSlot(b, -9545, 7458, 30, 0.6);
  makeDiamonds(b, [[-9543, 7434], [-9520, 7427], [-9498, 7430], [-9501, 7449], [-9505, 7458], [-9528, 7452]], [[-9526, 7437], [-9513, 7443], [-9516, 7433]]); // prettier-ignore
  makeDiamonds(b, [[-9447, 7456], [-9425, 7451], [-9410, 7455], [-9414, 7478], [-9430, 7472]], [[-9431, 7459], [-9420, 7465]]); // prettier-ignore
  makeCrystal(b);
  makeFront(b, [-9337, 7540], [-9369, 7256], [58]);
  makeFront(b, [-9452, 7712], [-9340, 7550], [2]);
  for (const gate of GATES) if (gate.path[0][0] > -11000) makeGate(b, gate, WHITE, { floor: 4.6 });
};
/** The older Terminal 2: a triangle of concrete, with a newer canopy over the road in front of it */
const makeTerminal2 = (b) => {
  const { t2, t2Front, t2Canopy } = OUTLINES,
    OLD = [0.43, 0.4, 0.34];
  b.walls(t2, 0, 4.6, WALL, { wall: COLUMNS, bay: 8, storey: 4.6 }, false);
  b.walls(t2, 4.6, 7.4, INSIDE, { wall: HALL }, false);
  flatRoof(b, t2, 12, OLD, { thick: 2.6, over: 1.6, edge: OLD });
  // square skylights in rows, and the raised middle
  const middle = [-12627, 8017];
  b.walls(t2.map(([x, z]) => [middle[0] + (x - middle[0]) * 0.4, middle[1] + (z - middle[1]) * 0.4]), 14.6, 3, WHITE, { wall: PIERS, bay: 5, storey: 3 }, OLD); // prettier-ignore
  for (let i = 0; i < 9; i++) {
    b.moveTo(-12728 + i * 19, 8000 - i * 8.6, Math.atan2(-88, 196));
    b.box([7, 1, 7], [0, 14.6, 5], WHITE, {}, GLASS);
    if (i > 2) b.box([7, 1, 7], [0, 14.6, 20], WHITE, {}, GLASS);
  }
  b.moveTo(0, 0);
  flatRoof(b, t2Canopy, 14.7, WHITE, { thick: 0.7, over: 3, edge: WHITE });
  for (let i = 0; i < 8; i++) b.round([[0.5, 0], [0.4, 14.6]], [-12692 + i * 11.5, 0, 8047 + i * 8.6], WHITE, { sides: 10 }); // prettier-ignore
  b.walls(t2Front, 0, 9, WALL, { wall: PIERS, bay: 5, storey: 4.5 }, OLD);
  b.walls(rectangle(44, 20).map(([x, z]) => [x - 12684, z + 8112]), 9, 3, WHITE, { wall: PIERS, bay: 5, storey: 3 }, CONCRETE); // prettier-ignore
  for (const { path, heads } of GATES)
    if (path[0][0] > -12800 && path[0][0] < -11000 && path[0][1] < 8300) makeGate(b, { path, heads }, CONCRETE);
};
export const makeTerminals1And2 = (b) => {
  makeTerminal1Halls(b);
  makeTerminal2(b);
};
