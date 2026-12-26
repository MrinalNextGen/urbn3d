import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { ARCHES, GOTHIC, JALI, NICHES, PIERS, SCRIPT, WATER } from '../../../src/engine/city/landmark-builder.js';
import { along, clock, gable, pinnacle, storeys, tiled, veranda } from '../../../src/engine/city/gothic-parts.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { chhatri, fromMap } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import OUTLINES from './outlines.json';

/* The Bombay of the 19th century, around the old fort. Outlines from OpenStreetMap, heights and looks after photos on Wikimedia Commons */

const BASALT = [0.28, 0.225, 0.155], // the yellow stone of the Gateway
  LIGHT = [0.34, 0.28, 0.2],
  CLAY_RED = [0.2, 0.088, 0.068],
  STATION = { stone: [0.235, 0.18, 0.125], trim: [0.38, 0.32, 0.24], roof: CLAY_RED },
  TOWN_HALL = { stone: [0.155, 0.135, 0.115], trim: [0.36, 0.31, 0.24], roof: [0.17, 0.075, 0.058] },
  COURT = { stone: [0.085, 0.08, 0.074], trim: [0.3, 0.255, 0.19], roof: CLAY_RED },
  LIBRARY = { stone: [0.27, 0.215, 0.15], trim: [0.42, 0.37, 0.29], roof: [0.18, 0.078, 0.06] },
  WET = [0.035, 0.08, 0.075],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; // prettier-ignore
const block = (width, depth, x = 0, z = 0) => corners.map(([sx, sz]) => [x + (sx * width) / 2, z + (sz * depth) / 2]);

const gateway = {
  ...{ x: -3730, z: 15280, angle: -0.65, room: [120, 110] },
  boxes: [
    [0, 0, 20, 15, 25],
    [-15.6, 0, 13, 13, 19],
    [15.6, 0, 13, 13, 19],
  ],
  people: [...crowd([-34, -84, 34, -16], 90), ...crowd([-26, 11, 26, 15], 20, { seed: 5 })],
  trees: [
    ...rowOfTrees([-38, -84], [-38, -34], 10, { kind: 'palm', high: 11 }),
    ...rowOfTrees([-28, -92], [34, -92], 13, { high: 8 }),
  ],
  make(b) {
    const { x, z, angle } = gateway;
    b.walls(grown(block(46, 20), 2.4), 0, 0.5, LIGHT);
    b.walls(grown(block(46, 20), 1.2), 0.5, 0.5, BASALT);
    for (const turn of [0, Math.PI]) {
      b.moveTo(x, z, angle + turn);
      // the great arch, and a lower one with a stone screen over its door on both sides
      part.portal(b, { wide: 11.4, high: 22, thick: 8.4, open: 9.2, spring: 10.4, rise: 6.6, at: [0, 1, 4.2], colour: BASALT, trim: LIGHT, frame: 0.5, isOpen: true }); // prettier-ignore
      b.box([10.6, 1.5, 0.2], [0, 20.4, 8.44], LIGHT, { wall: SCRIPT });
      for (const side of [-1, 1]) {
        part.portal(b, { wide: 12, high: 16.4, thick: 6.8, deep: 1.6, open: 6, spring: 7, rise: 4.4, at: [side * 15.8, 1, 3.4], colour: BASALT, trim: LIGHT, frame: 0.36, back: JALI, door: [2.8, 4.8, 1.8], inside: [0.19, 0.15, 0.105] }); // prettier-ignore
        for (const end of [-1, 1]) b.box([1.5, 16.4, 0.7], [side * 15.8 + end * 5.4, 1, 6.9], LIGHT, { wall: NICHES, bay: 1.5, storey: 5.4 }); // prettier-ignore
        // an arch in the end wall
        b.moveTo(x, z, angle + turn + (side * Math.PI) / 2);
        if (side > 0) part.portal(b, { wide: 13, high: 16.4, thick: 1, deep: 0.9, open: 5.4, spring: 6.6, rise: 4, at: [0, 1, 21.6], colour: BASALT, trim: LIGHT, frame: 0.34, back: JALI, door: [2.4, 4.4, 1.6] }); // prettier-ignore
        b.moveTo(x, z, angle + turn);
      }
    }
    b.moveTo(x, z, angle);
    // brackets under wide eaves, a parapet of leaves
    for (const side of [-1, 1]) {
      const wing = block(12.4, 13.8, side * 15.8, 0);
      part.eaves(b, wing, 17.6, LIGHT, { out: 1.7, drop: 0.5, every: 1.55 });
      b.walls(wing, 17.6, 1.7, BASALT, { wall: SCRIPT });
      part.merlons(b, wing, 19.3, LIGHT, { high: 0.8, every: 0.8 });
    }
    const middle = block(17.4, 17);
    part.eaves(b, middle, 20, LIGHT, { out: 1.8, drop: 0.5, every: 1.6 });
    b.walls(middle, 20, 4.2, BASALT, { wall: SCRIPT, bay: 17, storey: 4.2 });
    rim(b, middle, 24, [[0, 0], [0.7, 0.2], [0.7, 0.6], [0, 0.8]], LIGHT); // prettier-ignore
    part.merlons(b, middle, 24.7, LIGHT, { high: 1, every: 0.9 });
    // four turrets, each with three galleries under a dome
    for (const [sx, sz] of corners) {
      const at = [sx * 8, 1, sz * 8.2];
      b.round([[1.75, 0], [1.75, 1.6], [1.5, 1.9], [1.4, 10], [1.7, 10.4], [1.7, 11], [1.35, 11.3], [1.3, 18.6], [1.9, 19.6], [1.9, 20.2], [1.3, 20.5], [1.25, 25], [1.8, 25.8], [1.8, 26.4], [0, 26.4]], at, BASALT, { sides: 8 }); // prettier-ignore
      for (const [y, r] of [[11, 1.6], [20.2, 1.8]]) part.merlons(b, block(r * 2.3, r * 2.3, at[0], at[2]), y + 1, LIGHT, { high: 0.5, every: 0.6 }); // prettier-ignore
      chhatri(b, 1.35, 5, [at[0], 27.4, at[2]], BASALT, { columns: 8 });
    }
    // steps down to the boats
    b.moveTo(x, z, angle);
    part.flight(b, 26, 1.6, [0, -0.2, 16], [0.22, 0.19, 0.155], { going: 1, rise: 0.3 });
  },
};

const PALACE = { stone: [0.165, 0.145, 0.125], trim: [0.5, 0.455, 0.39], roof: [0.2, 0.08, 0.068] };
const taj = {
  ...{ x: -3862, z: 15312, angle: -1.155, room: [190, 110] },
  boxes: [
    [-6, -7, 110, 26, 25],
    [-49, -44, 26, 50, 25],
    [36, -40, 28, 36, 25],
    [-6, -4, 16, 16, 50],
    [66, -20, 28, 34, 78],
  ],
  trees: [...rowOfTrees([-60, 13], [46, 13], 13, { kind: 'round', high: 6 })],
  people: crowd([-60, 14, 80, 22], 34),
  make(b) {
    const { trim, roof, stone } = PALACE;
    // six floors around a court, white string courses, every second bay with a balcony
    const west = [[-63, -69], [-62, 6], [49, 6], [49, -20], [22, -20], [22, -58], [-3, -58], [-3, -20], [-36, -20], [-36, -69]]; // prettier-ignore
    b.walls(grown(west, 0.5), 0, 5.4, trim, { wall: ARCHES, bay: 4.4, storey: 5.4 });
    for (let floor = 0; floor < 5; floor++) {
      b.walls(west, 5.4 + floor * 3.9, 3.9, stone, { wall: ARCHES, bay: 3.2, storey: 3.9 }, false);
      rim(b, west, 5.2 + floor * 3.9, [[0, 0], [0.5, 0.1], [0.5, 0.4], [0, 0.5]], trim); // prettier-ignore
    }
    rim(b, west, 24.8, [[0, 0], [1.3, 0.3], [1.3, 0.7], [0.2, 0.9], [0.2, 2], [-0.3, 2], [-0.3, 0.6]], trim); // prettier-ignore
    level(b, west, 25.2, [0.3, 0.25, 0.21]);
    along([-50, 6], [37, 6], 8, (px, pz) => {
      if (Math.abs(px + 6.5) < 10) return;
      // a white bay on all floors, with railings, and a small gable on top
      b.box([5.2, 21, 1.7], [px, 4.6, pz + 0.8], trim, { wall: ARCHES, bay: 2.6, storey: 3.9 });
      for (let floor = 0; floor < 5; floor++) b.box([5.8, 0.9, 2.7], [px, 5.2 + floor * 3.9, pz + 1.1], trim, { wall: JALI });
      gable(b, 6, 4, 1.4, [px, 25.6, pz + 0.6], { stone: trim, trim });
    });
    const red = { roof, trim, stone: trim };
    tiled(b, [50, 20], 5.4, [-33, 25.8, -6.6], red, { dormers: 4 });
    tiled(b, [34, 20], 5.4, [23, 25.8, -6.6], red, { dormers: 3 });
    tiled(b, [22, 44], 5.4, [-49.4, 25.8, -44], red, { dormers: 3 });
    tiled(b, [20, 34], 5.4, [9.4, 25.8, -40], red, { dormers: 2 });
    // the great dome over the stairs, with four turrets
    b.box([22, 29, 24], [-6.5, 0, -4.4], stone, { wall: ARCHES, bay: 3.6, storey: 4.8 });
    rim(b, block(22, 24, -6.5, -4.4), 29, [[0, 0], [1.2, 0.3], [1.2, 0.7], [0, 0.9]], trim); // prettier-ignore
    b.round([[8.8, 0], [8.8, 1], [8, 1.4], [8, 8], [9, 8.4], [9, 9.2], [8, 9.6]], [-6.5, 29.8, -4.4], trim, { sides: 24, wall: ARCHES, windows: 16 }); // prettier-ignore
    part.ribbed(b, part.domeLine(8, 10.4, true), [-6.5, 39.2, -4.4], [roof], { ribs: 16, depth: 0.05 });
    chhatri(b, 1.7, 6, [-6.5, 49, -4.4], trim, { dome: roof });
    for (const [sx, sz] of corners) {
      const at = [-6.5 + sx * 10.6, 0, -4.4 + sz * 11.4];
      b.round([[1.7, 0], [1.6, 32], [2.1, 32.5], [2.1, 33.2], [0, 33.2]], at, stone, { sides: 8, wall: NICHES }); // prettier-ignore
      chhatri(b, 1.5, 5.4, [at[0], 33.2, at[2]], trim, { dome: roof });
    }
    // round towers on the corners
    for (const [px, pz] of [
      [-61, 5],
      [48, 5],
      [-61, -67],
    ]) {
      b.round([[5.2, 0], [5.2, 5.2], [4.8, 5.4], [4.8, 27], [5.7, 27.6], [5.7, 28.4], [4.6, 28.8], [4.6, 31.6]], [px, 0, pz], stone, { sides: 16, wall: ARCHES, windows: 8 }); // prettier-ignore
      for (let floor = 1; floor < 6; floor++) b.round([[4.8, 0], [5.4, 0.1], [5.4, 0.8], [4.8, 0.9]], [px, 1.4 + floor * 3.9, pz], trim, { sides: 16 }); // prettier-ignore
      part.ribbed(b, part.domeLine(4.8, 5.8), [px, 31.6, pz], [roof], { ribs: 12, depth: 0.05 });
      b.round([[0.3, 0], [0.5, 0.6], [0.1, 1.4], [0, 3]], [px, 37.2, pz], trim, { sides: 6 }); // prettier-ignore
    }
    // the tower of 1973: arches on every balcony
    const cream = [0.5, 0.46, 0.4];
    b.box([31, 13, 44], [65, 0, -20], cream, { wall: ARCHES, bay: 4.6, storey: 6.5 });
    b.box([29, 62, 19], [65, 13, -20], cream, { wall: ARCHES, bay: 2.9, storey: 3.3 });
    for (let floor = 0; floor < 19; floor++) rim(b, block(29, 19, 65, -20), 13 + floor * 3.3, [[0, 0], [0.7, 0], [0.7, 0.9], [0, 0.9]], cream); // prettier-ignore
    b.box([32, 1, 22], [65, 75, -20], cream);
    b.box([24, 4, 14], [65, 76, -20], cream, { wall: ARCHES, bay: 2.4, storey: 4 });
  },
};

// Chhatrapati Shivaji Maharaj Terminus: the front looks west, over the square
const AXIS = -4;
const terminus = {
  ...{ x: -3638, z: 13302, angle: 1.46, room: [118, 96] },
  boxes: [
    [AXIS, -13, 104, 40, 23],
    [-43, 22, 26, 34, 24],
    [34, 22, 26, 34, 24],
    [AXIS, 2, 16, 16, 58],
  ],
  trees: [
    ...rowOfTrees([-24, 32], [16, 32], 8, { kind: 'palm', high: 9 }),
    ...rowOfTrees([-24, 24], [16, 24], 10, { high: 4, kind: 'bush' }),
  ],
  people: crowd([-50, 44, 44, 56], 50),
  make(b) {
    const style = STATION,
      { x, z, angle } = terminus,
      map = fromMap(OUTLINES.terminus, terminus);
    const top = storeys(b, map, [7.4, 6.4, 6.2], style, { bay: 3.8 });
    // open verandas around the court
    for (const side of [-1, 1]) veranda(b, 14, 3, [7.2, 6.2, 6], 4, [AXIS + side * 17.6, 0, 7.4], style);
    tiled(b, [98, 26], 7, [AXIS, top, -17], style, { dormers: 8 });
    for (const px of [-43, 34]) {
      tiled(b, [20, 40], 7.6, [px, top, 16], style, { dormers: 3 });
      // the end of each wing: a gable between two turrets, a large window below it
      gable(b, 15, 11, 3, [px, top + 0.6, 38.6], style);
      b.box([15, 1.4, 3], [px, top - 0.6, 38.6], style.stone);
      veranda(b, 12, 2.4, [7.4, 6.4, 6.2], 3, [px, 0, 40.6], style);
      for (const edge of [-1, 1]) {
        pinnacle(b, [px + edge * 11, 0, 39], 2.1, 29, style, { cap: 11 });
        pinnacle(b, [px + edge * 11, 0, -31], 1.7, 24, style, { cap: 8 });
        pinnacle(b, [px + edge * 5, top, 39.4], 0.8, 6.4, style, { cap: 4 });
      }
    }
    // towers with stone caps beside the middle, half round bays with domes in the corners of the court
    for (const side of [-1, 1]) {
      pinnacle(b, [AXIS + side * 10.6, 0, 14], 2.5, 37, style, { cap: 13 });
      b.round([[4.6, 0], [4.6, 22.4], [5.3, 23], [5.3, 23.8], [4.4, 24]], [AXIS + side * 26, 0, 7], style.stone, { sides: 16, wall: GOTHIC, windows: 10 }); // prettier-ignore
      part.ribbed(b, part.domeLine(4.5, 5.4, true), [AXIS + side * 26, 24, 7], [style.trim], { ribs: 12, depth: 0.05 });
    }
    // the middle: porch, clock, gable, and the great dome on its eight sides with the figure of Progress
    b.box([18, 27, 20], [AXIS, 0, 5], style.stone, { wall: GOTHIC, bay: 4.5, storey: 6.75 });
    part.portal(b, { wide: 14, high: 13, thick: 3, deep: 2.6, open: 7, spring: 5.6, rise: 4.4, at: [AXIS, 0, 16.4], colour: style.stone, trim: style.trim, frame: 0.4 }); // prettier-ignore
    b.box([15, 0.8, 4], [AXIS, 13, 16.6], style.trim);
    gable(b, 14, 9, 2, [AXIS, 27, 14.4], style);
    b.moveTo(x, z, angle);
    clock(b, 1.7, [AXIS, 24.4, 15.2]);
    b.round([[9, 0], [9, 0.8], [8.2, 1.2], [8.2, 9], [9.4, 9.8], [9.4, 10.6], [8, 11]], [AXIS, 27, 2], style.stone, { sides: 8, wall: GOTHIC, windows: 16 }); // prettier-ignore
    part.ribbed(b, [[8, 0], [7.8, 2.6], [7.1, 5.6], [6, 8.6], [4.5, 11.4], [2.8, 13.6], [1.7, 14.6]], [AXIS, 38, 2], [[0.3, 0.25, 0.19], [0.23, 0.19, 0.145]], { ribs: 8, depth: 0.05 }); // prettier-ignore
    for (let i = 0; i < 8; i++) {
      const turn = ((i + 0.5) / 8) * 2 * Math.PI;
      pinnacle(b, [AXIS + Math.cos(turn) * 8.8, 34, 2 + Math.sin(turn) * 8.8], 0.75, 5, style, { cap: 3.4 });
    }
    b.round([[1.9, 0], [1.9, 1.6], [2.4, 2], [1.2, 2.6], [1, 3.4]], [AXIS, 52.4, 2], style.trim, { sides: 8 }); // prettier-ignore
    b.round([[0.8, 0], [0.55, 1.6], [0.75, 2.6], [0.5, 3.4], [0.2, 3.6], [0.32, 4.2], [0, 4.6]], [AXIS, 55.8, 2], [0.5, 0.46, 0.4], { sides: 8 }); // prettier-ignore
    b.quad([[AXIS + 0.4, 58.6, 2], [AXIS + 0.9, 58.6, 2], [AXIS + 0.9, 61, 2], [AXIS + 0.6, 61, 2]], [0.5, 0.46, 0.4]); // prettier-ignore
    // the garden in the court, a low wall and gate posts to the street
    b.walls(block(22, 14, AXIS, 27), 0, 0.5, style.trim, {}, [0.05, 0.09, 0.025]);
    for (const px of [-24, -14, 6, 16]) b.box([1.2, 3, 1.2], [px, 0, 43], style.trim);
    b.box([10, 1.4, 0.5], [-19, 0, 43], style.stone);
    b.box([10, 1.4, 0.5], [11, 0, 43], style.stone);
  },
};

// the roofs over the platforms behind it
const platforms = {
  ...{ x: -3630, z: 13140, angle: 1.47, room: [250, 118] },
  boxes: [[0, 0, 230, 96, 9]],
  make(b) {
    for (let i = 0; i < 7; i++) {
      const z = (i - 3) * 14;
      b.vault([232, 13.4, 3.4], [0, 8, z], i % 3 ? [0.3, 0.31, 0.32] : [0.36, 0.35, 0.33]);
      b.box([232, 0.4, 0.5], [0, 7.7, z + 6.7], [0.2, 0.21, 0.22]);
      for (let x = -108; x <= 108; x += 12) b.box([0.35, 8, 0.35], [x, 0, z + 6.7], [0.2, 0.21, 0.22]);
      for (let x = -100; x <= 100; x += 25) b.box([9, 0.9, 3], [x, 11, z], [0.26, 0.27, 0.28]); // openings for smoke
    }
  },
};

/** The town hall opposite: two wings that meet at an angle, the tower over its door in the bend */
const corporation = {
  ...{ x: -3741, z: 13240, angle: -0.535, room: [118, 100] },
  boxes: [
    [0, -2, 16, 16, 66],
    [-30, -24, 26, 26, 24],
    [26, -34, 26, 40, 24],
    [-14, -14, 16, 16, 22],
  ],
  trees: rowOfTrees([-40, 6], [-12, 14], 9, { high: 7 }),
  make(b) {
    const style = TOWN_HALL,
      { x, z, angle } = corporation;
    const top = storeys(b, fromMap(OUTLINES.corporation, corporation), [6.6, 6, 5.6, 4.6], style, { bay: 3.6 });
    // a wing to each side with its roof, a gable at its end and towers with tiled caps
    for (const [mx, mz, turn, long] of [
      [-3780, 13224, 0.61, 58],
      [-3735, 13199, 1.46, 62],
    ]) {
      b.moveTo(mx, mz, turn);
      tiled(b, [long, 18], 8, [0, top, 0], style, { dormers: 5 });
      for (const [px, pz] of [[-long / 2 - 1, -9], [-long / 2 - 1, 9], [long / 2 - 5, 9]]) pinnacle(b, [px, 0, pz], 2, 27, style, { cap: 11, roof: style.roof }); // prettier-ignore
    }
    b.moveTo(x, z, angle);
    // the porch, a gable with a winged figure, and the tower: 71 metres
    part.portal(b, { wide: 13, high: 12, thick: 5, deep: 4.4, open: 6.6, spring: 5.4, rise: 3.8, at: [0, 0, 5.6], colour: style.stone, trim: style.trim, frame: 0.4 }); // prettier-ignore
    for (const side of [-1, 1]) pinnacle(b, [side * 7.6, 0, 3.4], 1.9, 33, style, { cap: 10, roof: style.roof });
    b.box([14, 33, 14], [0, 0, -4], style.stone, { wall: GOTHIC, bay: 4.6, storey: 6.6 });
    gable(b, 13, 9, 2, [0, 33, 2.6], style);
    b.box([11.4, 15, 11.4], [0, 33, -5], style.stone, { wall: GOTHIC, bay: 3.8, storey: 7.5 });
    rim(b, block(11.4, 11.4, 0, -5), 47.4, [[0, 0], [1.1, 0.4], [1.1, 0.9], [0, 1.1]], style.trim); // prettier-ignore
    for (const [sx, sz] of corners) pinnacle(b, [sx * 5.6, 44, -5 + sz * 5.6], 0.9, 6.4, style, { cap: 4.4 });
    b.round([[5.6, 0], [5.6, 6], [6.3, 6.5], [6.3, 7.1], [5.2, 7.4]], [0, 48.2, -5], style.stone, { sides: 8, wall: GOTHIC, windows: 8 }); // prettier-ignore
    part.ribbed(
      b,
      part.domeLine(5.4, 9.4),
      [0, 55.4, -5],
      [
        [0.34, 0.3, 0.24],
        [0.27, 0.235, 0.19],
      ],
      { ribs: 12, depth: 0.05 },
    );
    b.round([[0.7, 0], [0.9, 0.8], [0.3, 1.6], [0.1, 5.2], [0, 5.4]], [0, 64.6, -5], style.trim, { sides: 8 }); // prettier-ignore
  },
};

/** The Rajabai Clock Tower, 85 metres, in front of the library of the university */
const clockTower = {
  ...{ x: -4206, z: 14427, angle: 1.57, room: [96, 80] },
  boxes: [
    [-6, -14, 46, 18, 20],
    [0, 0, 10, 10, 80],
  ],
  trees: [...[-1, 1].flatMap((side) => rowOfTrees([side * 14, 14], [side * 46, 14], 7, { kind: 'palm', high: 12 }))],
  make(b) {
    const style = LIBRARY,
      { x, z, angle } = clockTower,
      hall = block(47, 18, -6.5, -14.4);
    const top = storeys(b, hall, [8.4, 8], style, { bay: 3.9 });
    tiled(b, [44, 16], 7.4, [-6.5, top, -14.4], style, { dormers: 4 });
    for (const [px, pz] of hall) pinnacle(b, [px, 0, pz], 1.8, 22, style, { cap: 10 });
    // four stages: the porch for carriages, two of tall windows, the clocks
    b.box([13, 1, 13], [0, 0, 0], style.trim);
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      part.portal(b, { wide: 11, high: 15, thick: 2.4, open: 5.4, spring: 6.6, rise: 4, at: [0, 1, 4.3], colour: style.stone, trim: style.trim, frame: 0.34, isOpen: true }); // prettier-ignore
      for (const [y, high] of [
        [16, 11],
        [27.4, 12],
      ]) {
        b.box([4.6, high, 0.3], [0, y, 4.7], style.trim, { wall: GOTHIC, bay: 2.3, storey: high });
        for (const px of [-1, 1]) b.box([1.5, high, 0.7], [px * 3.9, y, 4.7], style.trim, { wall: NICHES, bay: 1.5, storey: high / 2 }); // prettier-ignore
      }
      gable(b, 8.4, 5, 0.9, [0, 39.4, 4.6], style);
      b.box([7.6, 8, 0.6], [0, 41, 4.3], style.stone);
      clock(b, 2.25, [0, 44.6, 4.64], side);
    }
    b.moveTo(x, z, angle);
    b.box([9.6, 24.4, 9.6], [0, 15.6, 0], style.stone);
    b.box([8.6, 11, 8.6], [0, 40, 0], style.stone);
    for (const y of [15.8, 27, 39.4, 50.6]) rim(b, block(9.8, 9.8), y, [[0, 0], [0.9, 0.3], [0.9, 0.8], [0, 1]], style.trim); // prettier-ignore
    // the lantern with statues on its corners, and the spire
    for (const [sx, sz] of corners) {
      pinnacle(b, [sx * 5, 38, sz * 5], 0.95, 14, style, { cap: 5.4 });
      pinnacle(b, [sx * 5.3, 0, sz * 5.3], 1.1, 24, style, { cap: 3 });
    }
    b.round([[4.4, 0], [4.2, 1], [4.2, 4.6], [4.6, 5], [4.6, 5.6], [3.9, 6], [3.8, 12.6], [4.8, 13.4], [4.8, 14.2], [3.6, 14.6]], [0, 51.4, 0], style.trim, { sides: 8, wall: GOTHIC, windows: 8 }); // prettier-ignore
    for (let i = 0; i < 8; i++) {
      const turn = ((i + 0.5) / 8) * 2 * Math.PI;
      pinnacle(b, [Math.cos(turn) * 4.3, 61, Math.sin(turn) * 4.3], 0.5, 5.4, style, { cap: 3.6 });
    }
    part.ribbed(b, [[3.5, 0], [2.7, 4.6], [1.8, 9.6], [0.9, 14.6], [0.3, 18]], [0, 66, 0], [style.trim, style.stone], { ribs: 8, depth: 0.1 }); // prettier-ignore
    b.round([[0.3, 0], [0.7, 0.5], [0.2, 1], [0.05, 3], [0, 3]], [0, 83.8, 0], style.trim, { sides: 6 }); // prettier-ignore
  },
};

/** The High Court: black basalt, a high roof between two sharp turrets, palms of the Oval Maidan before it */
const highCourt = {
  ...{ x: -4172, z: 14267, angle: 1.71, room: [176, 84] },
  boxes: [
    [0, 2, 156, 20, 24],
    [-54, -8, 26, 40, 24],
    [56, -8, 26, 40, 24],
    [0, 2, 24, 40, 46],
  ],
  trees: [...rowOfTrees([-82, 27], [-14, 27], 6.4, { kind: 'palm', high: 13 }), ...rowOfTrees([14, 27], [82, 27], 6.4, { kind: 'palm', high: 13 }), ...rowOfTrees([-80, 35], [80, 35], 9, { kind: 'round', high: 8 })], // prettier-ignore
  make(b) {
    const style = COURT;
    const top = storeys(b, fromMap(OUTLINES.highCourt, highCourt), [6.4, 6, 6, 5], style, { bay: 3.9 });
    veranda(b, 28, 2, [6.4, 6, 6], 7, [-31, 0, 13], style);
    veranda(b, 28, 2, [6.4, 6, 6], 7, [30, 0, 13], style);
    tiled(b, [130, 15], 9, [0, top, 4], style, { dormers: 10 });
    for (const px of [-55, 56]) {
      tiled(b, [20, 36], 9.6, [px, top, -5], style, { dormers: 2 });
      gable(b, 15, 10, 2, [px, top, 16.4], style);
      for (const edge of [-1, 1]) pinnacle(b, [px + edge * 9, 0, 16.6], 1.9, 27, style, { cap: 11 });
    }
    for (const px of [-78, 78]) pinnacle(b, [px, 0, 6], 2.3, 30, style, { cap: 13 });
    // the middle: a tall block under a steep roof with a railing, 53 metres
    b.box([23, 36, 40], [0, 0, 6], style.stone, { wall: GOTHIC, bay: 4.6, storey: 6 });
    rim(b, block(23, 40, 0, 6), 35.6, [[0, 0], [1, 0.3], [1, 0.8], [0, 1]], style.trim); // prettier-ignore
    b.tier([24, 41], [9, 20], 14, [0, 36.4, 6], style.roof, { wall: NICHES }, style.roof);
    tiled(b, [23, 40], 15, [0, 36.4, 6], style, { over: 0.8, dormers: 2 });
    for (const [px, y] of [[-4.6, 38], [4.6, 38], [0, 43.4]]) gable(b, 4, 4, 5, [px, y, y > 40 ? 17 : 21], { stone: style.trim, trim: style.trim }); // prettier-ignore
    b.box([13, 11, 6], [0, 0, 29], style.stone, { wall: GOTHIC, bay: 4.3, storey: 5.5 });
    part.balustrade(b, [-6.4, 31.9], [6.4, 31.9], 11, style.trim);
    for (const side of [-1, 1]) {
      pinnacle(b, [side * 14.6, 0, 25], 3.3, 30, style, { cap: 20 });
      pinnacle(b, [side * 11.4, 0, 26.4], 1.5, 40, style, { cap: 7 });
    }
  },
};

const exchange = {
  ...{ x: -3852, z: 14402, angle: -0.44, room: [70, 48] },
  boxes: [[0, 0, 40, 26, 112]],
  make(b) {
    const concrete = [0.5, 0.475, 0.43];
    b.box([62, 16, 42], [0, 0, 0], concrete, { wall: PIERS, bay: 4, storey: 4 });
    b.round([[13, 0], [13, 10], [14, 10.4], [11, 12], [0, 13]], [0, 0, 24], concrete, { sides: 32, wall: PIERS }); // prettier-ignore
    const curve = [...[-20, -12, -4, 4, 12, 20].map((x) => [x, 13 - (1 - (x / 20) ** 2) * 6]), ...[20, 12, 4, -4, -12, -20].map((x) => [x, -13 + (1 - (x / 20) ** 2) * 6])]; // prettier-ignore
    b.walls(curve, 16, 96, concrete, { wall: PIERS, bay: 3, storey: 3.6 });
    for (let floor = 1; floor < 27; floor++) rim(b, curve, 15.6 + floor * 3.56, [[0, 0], [0.45, 0], [0.45, 0.8], [0, 0.8]], concrete); // prettier-ignore
    b.box([16, 6, 12], [0, 112, 0], concrete);
  },
};

/** Flora Fountain, 1864 */
const fountain = {
  ...{ x: -4054, z: 14106, angle: 0, room: [30, 30] },
  boxes: [],
  make(b) {
    const stone = [0.5, 0.48, 0.44];
    const round = Array.from({ length: 28 }, (_, i) => [Math.cos(i * 0.2244) * 8, Math.sin(i * 0.2244) * 8]);
    part.pond(b, round, 0.6, stone, { colour: WET, wall: WATER });
    b.round([[3, 0], [3, 1.4], [2, 1.8], [1.7, 3.4], [2.8, 3.9], [2.9, 4.2], [0.9, 4.4], [0.7, 6], [1.2, 6.4], [0.45, 6.7]], [0, 0, 0], stone, { sides: 14 }); // prettier-ignore
    b.round([[0.5, 0], [0.42, 1.2], [0.5, 2], [0.2, 2.5], [0.26, 2.9], [0, 3.1]], [0, 6.7, 0], stone, { sides: 9 }); // prettier-ignore
  },
};
/** Grass and palms of the Oval Maidan, between the court and the Art Deco houses */
const maidan = {
  ...{ x: -4312, z: 14360, angle: 0.1, room: [1, 1] },
  boxes: [],
  trees: [...rowOfTrees([-64, -190], [-64, 200], 12, { kind: 'palm', high: 13 }), ...scatterTrees([58, -190, 74, 200], 30, { kinds: ['palm', 'round'], high: [8, 14] })], // prettier-ignore
  people: crowd([-50, -120, 50, 160], 40),
  make() {},
};

export const FORT = [gateway, taj, terminus, platforms, corporation, clockTower, highCourt, exchange, fountain, maidan];
