import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { crowd, rowOfTrees } from '../../../src/engine/city/gardens.js';
import { CURTAIN, GRASS, HALL, METAL, PIERS, SOLAR } from '../../../src/engine/city/landmark-builder.js';
import { oval, strut } from '../../../src/engine/city/landmark-parts.js';
import { nataraja } from '../../../src/engine/city/statue-parts.js';
import OUTLINES from './outlines.json';

/* Pragati Maidan: the convention centre Bharat Mandapam of 2023 and the exhibition halls. Outlines from OpenStreetMap, looks after Wikimedia Commons */

const TERRACOTTA = [0.2, 0.058, 0.04],
  BRICK = [0.25, 0.115, 0.078],
  STONE = [0.42, 0.385, 0.34],
  STEEL = [0.3, 0.29, 0.28],
  GLASS = [0.045, 0.075, 0.095],
  FLOOR = 3.4; // of the terrace it stands on

const bharatMandapam = {
  ...{ x: 2515, z: 1335, angle: 0.625, room: [230, 190] },
  boxes: [[0, 0, 128, 98, 36], [0, 0, 160, 60, 36]], // prettier-ignore
  people: [...crowd([-70, 70, 70, 130], 50), ...crowd([-26, 130, 26, 190], 20, { seed: 4 })],
  trees: [-1, 1].flatMap((side) => [
    ...rowOfTrees([side * 62, 84], [side * 62, 186], 11, { high: 7 }),
    ...rowOfTrees([side * 76, 90], [side * 76, 180], 13, { high: 9, kind: 'umbrella' }),
    ...rowOfTrees([side * 20, 190], [side * 74, 190], 12, { high: 6 }),
  ]),
  make(b) {
    // a terrace with green slopes
    const terrace = oval(206, 128, 64);
    rim(b, terrace, 0, [[9, 0], [1, FLOOR]], [0.09, 0.14, 0.04], { wall: GRASS }); // prettier-ignore
    level(b, grown(terrace, 1), FLOOR, STONE);
    // a wide dish on leaning legs: red bands, glass between them, further out the higher
    const foot = oval(150, 106, 72),
      at = (profile, colour, look) => rim(b, foot, FLOOR, profile, colour, look);
    b.walls(grown(foot, -20), FLOOR, 11, [0.3, 0.26, 0.2], { wall: HALL, bay: 6, storey: 11 }, false);
    at([[-21, 9.4], [-8, 10.2], [1, 12], [4, 14.4], [4.6, 16.2]], TERRACOTTA); // prettier-ignore
    at([[4.2, 16.2], [6.8, 21.6]], GLASS, { wall: CURTAIN }); // prettier-ignore
    at([[6.4, 21.4], [8, 21.8], [8.3, 23.6], [7, 24]], TERRACOTTA); // prettier-ignore
    at([[7.2, 24], [8.4, 29.4]], GLASS, { wall: CURTAIN }); // prettier-ignore
    at([[8, 29.2], [10, 29.8], [9.4, 33.6], [7.4, 35], [1, 35.6]], TERRACOTTA); // prettier-ignore
    level(b, grown(foot, 1), FLOOR + 35.6, [0.4, 0.34, 0.29]);
    rim(b, grown(foot, -15), FLOOR + 35.6, [[0, 0], [0, 1.8], [-1, 2], [-12, 2.4]], [0.36, 0.3, 0.26]); // prettier-ignore
    level(b, grown(foot, -27), FLOOR + 38, [0.32, 0.3, 0.28], { wall: SOLAR });
    for (let i = 0; i < 40; i++) {
      const point = (turn, wide, deep, y) => [(Math.cos(turn) * wide) / 2, y, (Math.sin(turn) * deep) / 2],
        turn = (i / 40) * 2 * Math.PI;
      for (const lean of [-0.055, 0.055]) strut(b, point(turn, 122, 78, FLOOR), point(turn + lean, 146, 102, FLOOR + 11.2), 0.85, 0.6, STEEL, 6); // prettier-ignore
    }
    // steps and hedges down to the water, the dancing Shiva above them
    for (let i = 0; i < 6; i++) {
      const [z, high] = [63.5 + i * 3.2, FLOOR * (1 - i / 6)];
      b.box([22, high, 3.2], [0, 0, z], i % 2 ? STONE : STONE.map((c) => c * 0.88));
      for (const side of [-1, 1]) {
        b.box([24, high, 3.2], [side * 23, 0, z], STONE);
        b.box([22, high + 0.6, 1.5], [side * 23, 0, z], [0.06, 0.11, 0.03], { wall: GRASS });
      }
    }
    b.tier([7, 7], [5.4, 5.4], 1.9, [0, 0, 84], [0.1, 0.095, 0.09]);
    nataraja(b, [0, 2.2, 84], 8.4, [0.3, 0.22, 0.12]);
    // masts for the flags of the guests
    for (const side of [-1, 1])
      for (let i = 0; i < 14; i++) {
        const x = side * (13 + i * 2.2),
          colour = [[0.45, 0.05, 0.04], [0.04, 0.12, 0.4], [0.6, 0.6, 0.58], [0.05, 0.28, 0.1], [0.55, 0.38, 0.04]][(i * 3) % 5]; // prettier-ignore
        b.round([[0.08, 0], [0.05, 11]], [x, 0, 86], [0.6, 0.6, 0.6], { sides: 4 }); // prettier-ignore
        for (const turned of [0, 1]) {
          const flag = [[x, 9, 86], [x + 1.7, 8.7, 86.2], [x + 1.7, 10.5, 86.2], [x, 10.8, 86]]; // prettier-ignore
          b.quad(turned ? [flag[1], flag[0], flag[3], flag[2]] : flag, colour);
        }
      }
  },
};
const halls = OUTLINES.halls.map(({ x, z, angle, outline }, i) => {
  const [wide, deep] = [0, 1].map((k) => Math.max(...outline.map((p) => p[k])) - Math.min(...outline.map((p) => p[k]))),
    high = [19, 19, 17, 15, 17, 14][i];
  return {
    ...{ x, z, angle, room: [wide + 8, deep + 8] },
    boxes: [[0, 0, wide * 0.8, deep * 0.72, high]],
    make(b) {
      // glass at the foot, fins of brick above, a pale roof with panels
      b.walls(outline, 0, 5, GLASS, { wall: CURTAIN, bay: 4, storey: 5 }, false);
      rim(b, outline, 4.6, [[0, 0], [2.6, 0.2], [2.6, 0.8], [0, 1]], STEEL); // prettier-ignore
      b.walls(outline, 5, high - 5, BRICK, { wall: PIERS, bay: 3, storey: high - 5 }, false);
      rim(b, outline, high - 0.8, [[0, 0], [0.7, 0], [0.7, 2], [-0.5, 2], [-0.5, 0.6]], TERRACOTTA); // prettier-ignore
      level(b, outline, high, [0.5, 0.49, 0.47], { wall: METAL });
      const [long, broad] = [wide * 0.5, deep * 0.3];
      for (const side of [-1, 1]) b.box([long, 1.6, broad * 0.5], [0, high, side * broad * 0.42], [0.42, 0.42, 0.41], {}, [0.3, 0.31, 0.32]); // prettier-ignore
    },
  };
});
// paving and gardens where the map still has the pavilions of before 2017
const grounds = { x: 2590, z: 1480, angle: 0, room: [430, 560], boxes: [], make() {} };

export const PRAGATI = [grounds, bharatMandapam, ...halls];
