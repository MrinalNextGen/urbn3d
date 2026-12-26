import { between, grown, level, outwards, rim } from '../../../src/engine/city/airport-parts.js';
import { CURTAIN, JALI, NICHES, PIERS } from '../../../src/engine/city/landmark-builder.js';
import { rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { chhatri } from '../../../src/engine/city/landmark-parts.js';
import OUTLINES from './outlines.json';

/* The new Parliament of 2023: a triangle with cut corners. After photos on Wikimedia Commons */

const PALE = [0.52, 0.43, 0.33],
  RED = [0.25, 0.125, 0.095],
  DARK_RED = [0.19, 0.095, 0.075],
  ROOF = [0.36, 0.325, 0.285],
  LIGHT_ROOF = [0.42, 0.38, 0.335],
  BRONZE = [0.1, 0.066, 0.036],
  WALL_TOP = 17,
  MIDDLE = [0, -6]; // of the triangle, below the lions
const SHAPE = outwards([[-49, 42], [-69, 8], [-20, -74], [20, -74], [69, 8], [49, 42]]); // prettier-ignore
const towards = (share, [mx, mz] = MIDDLE) => SHAPE.map(([x, z]) => [between(mx, x, share), between(mz, z, share)]);
/** The yard with trees, open to the sky, on the side of the long front */
const YARD = [[-21, 24], [21, 24], [8, 7], [-8, 7]]; // prettier-ignore

/** Fins in pairs before tall dark windows, blank stone at both ends, a gate in a frame on the short sides */
const front = (b, [ax, az], [bx, bz], place) => {
  const long = Math.hypot(bx - ax, bz - az);
  b.moveTo(...place((ax + bx) / 2, (az + bz) / 2), Math.atan2(bz - az, bx - ax) + place.angle);
  // the wall looks to +z here
  if (long < 60) {
    b.box([17, 13.4, 2.4], [0, 0, 0.6], PALE);
    for (const side of [-1, 1]) b.box([2.6, 12, 3.4], [side * 6.4, 0, 0.8], RED);
    b.box([10, 9.6, 0.5], [0, 0.4, 2], [0.12, 0.075, 0.05], { wall: NICHES, bay: 2.5, storey: 4.8 });
    b.box([16, 1.4, 6.4], [0, 11.6, 3], RED);
    for (let i = 0; i < 6; i++) b.box([20 + i * 1.4, 2.4 - i * 0.4, 0.8], [0, 0, 4 + i * 0.8], i % 2 ? PALE : LIGHT_ROOF);
    for (const side of [-1, 1]) b.box([1.1, 9.6, 1.1], [side * 12.6, 3.6, 0.6], RED);
    return;
  }
  const blank = 9,
    count = Math.round((long - blank * 2) / 3.7);
  for (let i = 0; i <= count; i++)
    for (const side of [-0.55, 0.55])
      b.box([0.5, 11.4, 1.5], [between(-long / 2 + blank, long / 2 - blank, i / count) + side, 4.2, 0.6], PALE);
  for (const side of [-1, 1]) {
    b.box([blank - 1, 13, 1.3], [side * (long / 2 - blank / 2), 3.6, 0.2], PALE);
    b.box([2.2, 6, 1.5], [side * (long / 2 - blank / 2), 7, 0.25], RED, { wall: JALI });
  }
};
/** A roof folded like a star: ridges run from the middle to the corners, valleys between them */
const star = (b, outer, y, high) => {
  const [mx, mz] = MIDDLE;
  outer.forEach(([ax, az], i) => {
    const [bx, bz] = outer[(i + 1) % outer.length],
      valley = [(ax + bx) / 2, y, (az + bz) / 2],
      top = [mx, y + high, mz];
    for (const [corner, isLeft] of [
      [[ax, y + high * 0.35, az], true],
      [[bx, y + high * 0.35, bz], false],
    ])
      // prettier-ignore
      b.quad(isLeft ? [corner, valley, top, top] : [valley, corner, top, top], isLeft ? ROOF : LIGHT_ROOF);
  });
};
/** Four lions back to back on a drum */
const lions = (b, y) => {
  const [x, z] = MIDDLE;
  b.round([[3, 0], [3, 1.2], [2.3, 1.5], [2.3, 1.7]], [x, y, z], BRONZE, { sides: 18 }); // prettier-ignore
  for (const [sx, sz] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) // prettier-ignore
    b.round([[0.9, 0], [1.05, 1.4], [0.9, 2.4], [1.05, 3], [1.05, 3.8], [0.6, 4.5], [0, 4.7]], [x + sx * 0.95, y + 1.6, z + sz * 0.95], BRONZE, { sides: 9 }); // prettier-ignore
};

const newParliament = {
  ...{ x: -661, z: 1602, angle: Math.PI / 2 + 0.04, room: [170, 170] },
  boxes: [[0, 22, 110, 40, 20], [0, -18, 84, 40, 20], [0, -54, 48, 34, 20]], // prettier-ignore
  trees: [
    ...rowOfTrees([-62, 56], [62, 56], 9, { high: 9 }),
    ...rowOfTrees([-84, 0], [-34, -84], 9, { high: 9 }),
    ...rowOfTrees([84, 0], [34, -84], 9, { high: 9 }),
    ...rowOfTrees([-70, 66], [70, 66], 10, { high: 11, kind: 'umbrella' }),
  ],
  make(b) {
    const { x, z, angle } = newParliament,
      [cosine, sine] = [Math.cos(angle), Math.sin(angle)],
      place = Object.assign((px, pz) => [x + px * cosine - pz * sine, z + px * sine + pz * cosine], { angle });
    b.walls(grown(SHAPE, 1.6), 0, 3.6, RED, { wall: NICHES, bay: 4, storey: 3.6 }, RED);
    b.walls(SHAPE, 3.6, 13.4, [0.07, 0.08, 0.085], { wall: CURTAIN, bay: 3.7, storey: 6.7 }, false);
    SHAPE.forEach((point, i) => front(b, point, SHAPE[(i + 1) % SHAPE.length], place));
    b.moveTo(x, z, angle);
    rim(b, SHAPE, WALL_TOP - 2, [[0, 0], [1.9, 0], [1.9, 1.5], [2.6, 1.8], [2.6, 2.4], [0.9, 2.6], [0.9, 4.2], [-0.4, 4.2], [-0.4, 2]], PALE); // prettier-ignore
    rim(
      b,
      SHAPE,
      WALL_TOP + 0.5,
      [
        [0.95, 0],
        [1.05, 0.05],
        [1.05, 1.5],
        [0.95, 1.55],
      ],
      RED,
    );
    // the terrace, then the red storey set back behind it
    const back = towards(0.87),
      inner = towards(0.76);
    level(b, SHAPE, WALL_TOP, LIGHT_ROOF);
    b.walls(back, WALL_TOP, 4.4, RED, { wall: PIERS, bay: 2.6, storey: 4.4 }, false);
    rim(
      b,
      back,
      WALL_TOP + 4,
      [
        [0, 0],
        [0.8, 0.1],
        [0.8, 0.7],
        [0, 0.9],
        [0, 1.5],
        [-0.5, 1.5],
        [-0.5, 0.4],
      ],
      RED,
    );
    level(b, back, WALL_TOP + 4.4, ROOF);
    rim(
      b,
      inner,
      WALL_TOP + 4.4,
      [
        [0, 0],
        [0.3, 0.1],
        [0.3, 1],
        [-0.3, 1],
      ],
      DARK_RED,
    );
    star(b, inner, WALL_TOP + 5.3, 3.4);
    // the yard: its walls stand up out of the roof, with a garden between them
    const up = WALL_TOP + 5,
      yard = YARD.map(([px, pz]) => [px, pz + 2]);
    rim(
      b,
      grown(yard, 1.4),
      up,
      [
        [0, 0],
        [0, 4.2],
        [-0.4, 4.4],
        [-1.4, 4.4],
        [-1.4, 2.6],
      ],
      RED,
    );
    level(b, yard, up + 2.8, [0.07, 0.115, 0.035]);
    for (const [px, pz, r] of [[-13, 21, 3], [0, 21, 3.4], [13, 21, 3], [-6, 14.5, 2.8], [7, 14.5, 3]]) // prettier-ignore
      b.round([[0.4, 0], [r * 0.8, 1], [r, 2.6], [r * 0.7, 4.4], [0, 5.2]], [px, up + 2.8, pz], [0.05, 0.09, 0.025], { sides: 12 }); // prettier-ignore
    // the pavilion with the lions, in steps
    const [mx, mz] = MIDDLE;
    b.round([[15, 0], [15, 4.4], [15.8, 4.6], [15.8, 5.4], [12, 5.6]], [mx, up, mz], DARK_RED, { sides: 8, wall: PIERS, windows: 40 }); // prettier-ignore
    b.round([[10.6, 0], [10.6, 4.2], [11.4, 4.4], [11.4, 5.2], [7, 5.4]], [mx, up + 5.5, mz], RED, { sides: 8, wall: NICHES, windows: 24 }); // prettier-ignore
    b.round(
      [
        [6.4, 0],
        [6.4, 1.6],
        [7, 1.8],
        [7, 2.4],
        [0, 2.4],
      ],
      [mx, up + 10.8, mz],
      PALE,
      { sides: 8 },
    );
    lions(b, up + 13.2);
    for (let i = 0; i < 4; i++) {
      const turn = ((i + 0.5) * Math.PI) / 2;
      chhatri(b, 1.8, 5, [mx + Math.cos(turn) * 13, up + 5.4, mz + Math.sin(turn) * 13], RED, { dome: RED });
    }
  },
};
/** The library of 2002: low and red, so as not to hide the round house; domes of glass, of steel and of small bubbles */
const library = {
  ...OUTLINES.library,
  room: [178, 176],
  boxes: [[0, 0, 110, 96, 10]],
  make(b) {
    const { outline } = OUTLINES.library,
      halls = [[52, 48], [50, -52], [-60, -38], [0, 60], [0, -56], [-72, 14]]; // prettier-ignore
    b.walls(grown(outline, 0.8), 0, 1.6, DARK_RED);
    b.walls(outline, 1.6, 8, RED, { wall: PIERS, bay: 4, storey: 4 }, false);
    rim(b, outline, 9, [[0, 0], [1, 0.2], [1, 0.8], [0.1, 1], [0.1, 1.9], [-0.5, 1.9], [-0.5, 0.4]], PALE); // prettier-ignore
    level(b, outline, 9.6, ROOF);
    // the great dome of steel and glass over the middle, on a drum
    b.round([[19, 0], [19, 2.4], [20, 2.6], [20, 3.2], [17, 3.4]], [0, 9.6, 0], RED, { sides: 32 }); // prettier-ignore
    b.round([[17, 0], [15.6, 3.6], [12.4, 6.8], [7.6, 9], [2.4, 10], [0, 10.1]], [0, 13, 0], [0.16, 0.22, 0.25], { sides: 32, wall: CURTAIN, windows: 32 }); // prettier-ignore
    for (const [x, z] of halls) {
      b.round([[9.4, 0], [9.4, 2], [10, 2.2], [10, 2.8], [8.8, 3]], [x, 9.6, z], RED, { sides: 24 }); // prettier-ignore
      b.round([[8.8, 0], [7.6, 1.9], [5, 3.3], [1.6, 4], [0, 4]], [x, 12.6, z], LIGHT_ROOF, { sides: 24 }); // prettier-ignore
    }
    // bubbles of concrete in rings between them
    for (let i = 0; i < 24; i++) {
      const [r, turn] = [i % 2 ? 29 : 38, (i / 24) * 2 * Math.PI];
      b.round([[2.7, 0], [2.4, 0.9], [1.4, 1.6], [0, 1.9]], [Math.cos(turn) * r, 9.6, Math.sin(turn) * r], PALE, { sides: 12 }); // prettier-ignore
    }
  },
};
/** Trees of the Vice-President's estate */
const enclave = {
  ...{ x: -1277, z: 1676, angle: 0.041, boxes: [], make() {} },
  trees: scatterTrees([-182, -100, 182, 134], 90, {
    kinds: ['round', 'umbrella', 'tall'],
    high: [6, 12],
    seed: 12,
    isFree: (x, z) => !(x > 24 && z > 78),
  }),
};
/** The trees of the estate, between both houses and the ministries */
const estate = {
  ...{ x: -760, z: 1600, angle: 0, boxes: [], make() {} },
  trees: scatterTrees([-215, -140, 215, 150], 190, {
    kinds: ['round', 'umbrella', 'round', 'tall'],
    high: [8, 14],
    seed: 6,
    isFree: (x, z) => Math.hypot(x + 71, z + 12) > 116 && !(Math.abs(x - 99) < 92 && Math.abs(z - 2) < 92),
  }),
};

export const PARLIAMENT = [library, newParliament, enclave, estate];
