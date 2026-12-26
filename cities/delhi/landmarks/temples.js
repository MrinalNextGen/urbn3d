import { grown, level, rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { ARCADE, ARCHES, CARVED, GILDED, NICHES, STONE, WATER } from '../../../src/engine/city/landmark-builder.js';
import { crowd, rowOfTrees, scatterTrees } from '../../../src/engine/city/gardens.js';
import { GOLD, chhatri, fromMap } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';

/* Houses of prayer from our times. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

const WHITE = [0.6, 0.58, 0.54],
  corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; // prettier-ignore
const block = (width, depth, x = 0, z = 0) => corners.map(([sx, sz]) => [x + (sx * width) / 2, z + (sz * depth) / 2]);

/* The Lotus Temple: nine sides, each with three leaves of concrete under white marble */
const SHELL = [0.6, 0.6, 0.585],
  TURN = 0.13; // where the first leaf points
/**
 * A leaf is folded along its middle, like an open book, and curves on both halves.
 * foot, tip, belly: how far out it stands at the ground, at its tip, and where it swells; wide: half its width at the ground
 */
const leaf = (b, turn, { foot, tip, belly, high, wide, from, fold, thick = 0.5 }) => {
  const [cosine, sine] = [Math.cos(turn), Math.sin(turn)],
    steps = 12;
  const at = (up, aside, inwards) => {
    // the edges run together at the tip in a soft curve
    const half = wide * (1 - up ** 1.55) ** 0.82,
      out =
        foot +
        (tip - foot) * up +
        belly * Math.sin(Math.PI * up ** 0.85) -
        fold * Math.abs(aside) ** 1.5 * (1 - up * 0.8) -
        inwards,
      side = aside * half * (1 - inwards * 0.05);
    return [cosine * out - sine * side, from + high * up - inwards * 0.2, sine * out + cosine * side];
  };
  for (const inwards of [0, thick])
    for (const [left, right] of [
      [-1, 0],
      [0, 1],
    ]) {
      const rows = Array.from({ length: steps + 1 }, (_, j) => {
        const up = j / steps;
        return Array.from({ length: 5 }, (_, i) => at(up, left + ((right - left) * i) / 4, inwards));
      });
      sheet(b, inwards ? rows : rows.map((row) => row.toReversed()), inwards ? [0.4, 0.4, 0.385] : SHELL, { wall: STONE });
    }
  // the edge between the two sides
  for (const side of [-1, 1])
    for (let j = 0; j < steps; j++) {
      const [low, high_] = [j / steps, (j + 1) / steps];
      b.quad([at(low, side, 0), at(low, side, thick), at(high_, side, thick), at(high_, side, 0)], SHELL);
    }
};
/** The leaves over the nine doors: a hood that rises from two feet on the ground and points outwards */
const hood = (b, turn, wide, from) => {
  const [cosine, sine] = [Math.cos(turn), Math.sin(turn)],
    at = (along, aside, inwards) => {
      const half = wide * (1 - along ** 1.5) ** 0.8,
        arch = 1 - Math.abs(aside) ** 1.7,
        ridge = 11.5 - 4.6 * along ** 1.4,
        edge = 6.4 * along ** 1.15,
        out = 26 + 12 * along - arch * 4.6 * (1 - along) - inwards,
        up = from + edge + (ridge - edge) * arch - inwards * 0.6;
      return [cosine * out - sine * aside * half, up, sine * out + cosine * aside * half];
    };
  for (const inwards of [0, 0.4]) {
    const rows = Array.from({ length: 9 }, (_, j) => Array.from({ length: 11 }, (_, i) => at(j / 8, i / 5 - 1, inwards)));
    sheet(b, rows, inwards ? [0.42, 0.42, 0.4] : SHELL, { wall: STONE });
  }
};
const LOTUS_ROOM = 340;
const lotus = {
  ...{ x: 4100, z: 8660, angle: 0, room: [LOTUS_ROOM, LOTUS_ROOM] },
  boxes: [
    [0, 0, 44, 44, 22],
    [0, 0, 22, 22, 34],
    [0, 0, 84, 84, 3],
  ],
  people: [
    ...crowd([-7, 70, 7, 160], 34),
    ...crowd([-60, -60, 60, 60], 40, { isFree: (x, z) => Math.hypot(x, z) > 62, seed: 4 }),
  ],
  trees: [
    ...[-1, 1].flatMap((side) => rowOfTrees([side * 13, 66], [side * 13, 164], 9, { kind: 'tall', high: 5 })),
    ...scatterTrees([-165, -165, 165, 165], 170, { kinds: ['round', 'umbrella', 'tall', 'round', 'red'], high: [5, 11], isFree: (x, z) => Math.hypot(x, z) > 92 && !(Math.abs(x) < 17 && z > 0) }), // prettier-ignore
  ],
  make(b) {
    const step = (2 * Math.PI) / 9,
      sand = [0.3, 0.155, 0.125];
    // a round terrace of red sandstone; below it nine ponds between nine bridges
    b.round([[66, 0], [66, 0.5], [0, 0.5]], [0, 0, 0], sand, { sides: 54 }); // prettier-ignore
    for (let i = 0; i < 9; i++) {
      const turn = TURN + (i + 0.5) * step,
        edge = (radius, share, count = 9) => Array.from({ length: count }, (_, k) => turn + (k / (count - 1) - 0.5) * step * share).map((a) => [Math.cos(a) * radius, Math.sin(a) * radius]); // prettier-ignore
      const [cosine, sine] = [Math.cos(turn), Math.sin(turn)];
      const outer = [...edge(36, 0.8), ...[[56, 0.3], [59, 0]].map(([r, s]) => [Math.cos(turn + s * step) * r, Math.sin(turn + s * step) * r]), [Math.cos(turn - 0.3 * step) * 56, Math.sin(turn - 0.3 * step) * 56]]; // prettier-ignore
      part.pond(b, outer, 0.62, [0.42, 0.28, 0.23], { colour: [0.045, 0.2, 0.225], wall: WATER, wide: 1.4 });
      // the walk around the hall, on short walls, white at its edge
      const path = [...edge(38.5, 1.01), ...edge(27, 1.01).reverse()];
      b.walls(path, 3.4, 0.5, WHITE, {}, [0.42, 0.27, 0.22]);
      part.balustrade(b, edge(38.3, 1)[0], edge(38.3, 1)[8], 3.9, WHITE, { high: 0.9, every: 1.6 });
      b.moveTo(4100, 8660, turn - step / 2);
      b.box([26, 0.5, 6], [47, 3.4 - 1.5, 0], WHITE, {}, [0.42, 0.27, 0.22]);
      b.box([12, 1.9, 0.7], [32, 0.5, 0], WHITE);
      b.moveTo(4100, 8660);
      b.quad([[cosine * 27 - sine * 9.6, 0.5, sine * 27 + cosine * 9.6], [cosine * 27 + sine * 9.6, 0.5, sine * 27 - cosine * 9.6], [cosine * 27 + sine * 9.6, 3.4, sine * 27 - cosine * 9.6], [cosine * 27 - sine * 9.6, 3.4, sine * 27 + cosine * 9.6]], [0.06, 0.07, 0.075]); // prettier-ignore
    }
    b.round([[27, 0], [0, 0.02]], [0, 3.9, 0], [0.42, 0.4, 0.37], { sides: 36 }); // prettier-ignore
    b.round([[17, 0], [16, 9], [12, 18], [6, 23.5], [0, 25]], [0, 3.9, 0], [0.1, 0.115, 0.125], { sides: 36 }); // prettier-ignore
    for (let i = 0; i < 9; i++) {
      const turn = TURN + i * step;
      // leaves of the entrance open outwards, between them others close over the hall, and the bud in the middle
      hood(b, turn, 7.8, 3.9);
      leaf(b, turn + step / 2, { foot: 27, tip: 17.4, belly: 5, high: 21.4, wide: 10.6, from: 3.9, fold: 7.6 });
      leaf(b, turn, { foot: 17, tip: 4.6, belly: 5.4, high: 30, wide: 10.4, from: 3.9, fold: 6.4 });
    }
    // the path between hedges
    for (const side of [-1, 1]) b.box([1.2, 0.8, 100], [side * 9, 0, 118], [0.03, 0.07, 0.018]);
  },
};

/* Akshardham: carved pink stone on a row of 148 elephants, around it a pond and a cloister on two floors */
const PINK = [0.3, 0.185, 0.155],
  PALE = [0.39, 0.265, 0.225];
/** A bay of the wall in steps, like a star seen from above: the walls of a temple turn a corner every metre or two */
const stepped = (wide, deep, by = 1.6, steps = 3) =>
  corners.flatMap(([sx, sz]) => {
    const line = [];
    for (let i = 0; i <= steps; i++) {
      const [px, pz] = [wide / 2 - (steps - i) * by, deep / 2 - i * by];
      line.push([sx * px, sz * pz]);
      if (i < steps) line.push([sx * px, sz * (pz - by)]);
    }
    return sx * sz > 0 ? line.reverse() : line;
  });
const DOME = [[1, 0], [1.02, 0.1], [0.98, 0.26], [0.9, 0.42], [0.78, 0.58], [0.6, 0.74], [0.4, 0.87], [0.2, 0.95], [0.12, 1]]; // prettier-ignore
/** A dome of rings with a pot of gold and a flag */
const ringed = (b, [x, y, z], radius, high, drum = radius * 0.5) => {
  b.round([[radius * 1.02, 0], [radius * 1.02, drum * 0.8], [radius * 1.2, drum * 0.9], [radius * 1.2, drum]], [x, y, z], PINK, { sides: 28, wall: CARVED }); // prettier-ignore
  const rows = DOME.flatMap(([r, h], i) => (i ? [[r * radius * 1.04, h * high - high * 0.03], [r * radius, h * high]] : [[r * radius, h * high]])); // prettier-ignore
  b.round(rows, [x, y + drum, z], PALE, { sides: 28 });
  b.round([[0.05, 0], [0.16, 0.05], [0.2, 0.12], [0.08, 0.2], [0.13, 0.26], [0.03, 0.4], [0, 0.42]].map(([r, h]) => [r * radius * 1.4, h * radius * 1.4]), [x, y + drum + high, z], GOLD, { sides: 12, wall: GILDED }); // prettier-ignore
};
const AK = { x: 5930.5, z: 2104, angle: 1.045 };
const akshardham = {
  ...AK,
  ...{ room: [330, 330] },
  boxes: [
    [0, 0, 62, 50, 14],
    [0, 0, 24, 24, 40],
    [0, -92, 210, 10, 10],
    [0, 92, 210, 10, 10],
    [-104, 0, 10, 180, 10],
    [104, 0, 10, 180, 10],
  ],
  people: [...crowd([-60, -52, 60, -40], 30, { y: 1.2 }), ...crowd([-14, 100, 14, 150], 30, { seed: 6 })],
  trees: [
    ...[-1, 1].flatMap((side) => [...rowOfTrees([side * 118, -100], [side * 118, 100], 11, { kind: 'tall', high: 7 }), ...rowOfTrees([side * 22, 108], [side * 22, 160], 9, { kind: 'palm', high: 8 })]), // prettier-ignore
    ...scatterTrees([-160, 104, 160, 162], 60, {
      kinds: ['round', 'bush', 'pink', 'umbrella'],
      high: [3, 8],
      isFree: (x) => Math.abs(x) > 26,
    }),
  ],
  make(b) {
    const { x, z, angle } = AK;
    b.walls(block(196, 172), 0, 0.3, [0.36, 0.25, 0.21], {}, [0.33, 0.235, 0.2]);
    // the pond of 151 holy rivers around the temple, and the band of elephants at its foot
    level(b, block(116, 98), 0.42, [0.03, 0.085, 0.09], { wall: WATER });
    rim(b, block(118, 100), 0.3, [[0, 0], [0, 0.6], [-1.2, 0.6], [-1.2, 0]], PALE); // prettier-ignore
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      b.box([13, 1, 26], [0, 0.3, side % 2 ? 52 : 44], PALE);
      part.flight(b, 11, 4.4, [0, 1.3, side % 2 ? 38 : 31], PALE, { going: 0.75, rise: 0.36 });
    }
    b.moveTo(x, z, angle);
    const foot = stepped(74, 58, 2.6, 4);
    b.walls(foot, 0.3, 1.2, PALE);
    b.walls(grown(foot, -1), 1.5, 3, PINK, { wall: CARVED }, false);
    foot.forEach(([ax, az], i) => {
      const [bx, bz] = foot[(i + 1) % foot.length],
        long = Math.hypot(bx - ax, bz - az),
        count = Math.floor(long / 2.6);
      for (let k = 0; k < count; k++) {
        // an elephant: body, head, trunk
        const share = (k + 0.5) / count,
          [px, pz] = [ax + (bx - ax) * share, az + (bz - az) * share];
        b.round([[0.5, 0], [0.62, 0.7], [0.55, 1.4], [0.2, 1.8], [0, 1.85]], [px, 1.5, pz], PALE, { sides: 7 }); // prettier-ignore
        const [ux, uz] = [((bx - ax) / long) * 0.8, ((bz - az) / long) * 0.8];
        b.round([[0.24, 0], [0.4, 0.6], [0.34, 1.05], [0, 1.2]], [px + ux, 1.9, pz + uz], PALE, { sides: 6 }); // prettier-ignore
      }
    });
    rim(b, foot, 4.5, [[-1, 0], [0.4, 0.3], [0.4, 0.9], [-1, 1]], PALE); // prettier-ignore
    level(b, foot, 5.4, [0.33, 0.235, 0.2]);
    // the walls of the hall, carved all over, with ledges between the rows
    const body = stepped(56, 42, 2.4, 4);
    b.walls(body, 5.4, 10.6, PINK, { wall: CARVED }, false);
    for (const y of [6.6, 8.4, 12, 14]) rim(b, body, y, [[0, 0], [0.5, 0.15], [0.5, 0.4], [0, 0.6]], PALE); // prettier-ignore
    rim(b, body, 15.6, [[0, 0], [1.6, -0.5], [1.8, -0.2], [0.3, 0.9], [0.3, 1.6]], PALE); // prettier-ignore
    level(b, body, 16.4, [0.33, 0.235, 0.2]);
    // open porches with columns on four sides and on the corners, each under a dome
    const porch = (px, pz, size, top, radius) => {
      b.box([size + 1.4, 0.6, size + 1.4], [px, 5.4, pz], PALE);
      const line = block(size, size, px, pz);
      for (const [cx, cz] of line)
        for (const [ox, oz] of [
          [0, 0],
          [1.4, 0],
          [0, 1.4],
        ]) {
          const at = [cx - Math.sign(cx - px) * ox, 6, cz - Math.sign(cz - pz) * oz];
          b.round([[0.55, 0], [0.55, 0.8], [0.36, 1.1], [0.42, 2.2], [0.3, 2.6], [0.34, 5], [0.46, 5.4], [0.32, 5.8], [0.66, 7.2], [0.7, top - 6.6]], at, PALE, { sides: 9 }); // prettier-ignore
        }
      b.walls(line, top - 0.6, 1.2, PINK, { wall: CARVED });
      rim(b, line, top, [[0, 0], [1.5, -0.6], [1.7, -0.3], [0.2, 0.7], [0.2, 1.4], [-1.4, 1.4]], PALE); // prettier-ignore
      ringed(b, [px, top + 1, pz], radius, radius * 0.95, radius * 0.35);
    };
    for (const [px, pz] of [[0, 25], [0, -25], [33, 0], [-33, 0]]) porch(px, pz, 11, 15.4, 5.6); // prettier-ignore
    for (const [sx, sz] of corners) porch(sx * 24, sz * 17, 8.4, 14.6, 4.4);
    // it rises in steps to the great dome, 43 metres
    b.walls(stepped(36, 32, 2, 4), 16.4, 5, PINK, { wall: CARVED }, [0.33, 0.235, 0.2]);
    rim(b, stepped(36, 32, 2, 4), 20.8, [[0, 0], [1, -0.3], [1.2, 0], [0, 0.8]], PALE); // prettier-ignore
    for (const [sx, sz] of corners) {
      ringed(b, [sx * 13, 21.4, sz * 11.6], 4.2, 4.6, 2.4);
      ringed(b, [sx * 20.6, 16.4, sz * 5.6], 2.6, 2.8, 1.4);
      ringed(b, [sx * 7, 16.4, sz * 17.4], 2.4, 2.6, 1.4);
    }
    b.walls(stepped(22, 22, 1.5, 4), 21.4, 6, PINK, { wall: CARVED }, [0.33, 0.235, 0.2]);
    rim(b, stepped(22, 22, 1.5, 4), 26.8, [[0, 0], [1, -0.3], [1.2, 0], [0, 0.8]], PALE); // prettier-ignore
    for (const [sx, sz] of corners) ringed(b, [sx * 7.4, 27.4, sz * 7.4], 2, 2.4, 1.4);
    ringed(b, [0, 27.4, 0], 7.6, 8, 3.6);
    b.round([[0.06, 0], [0.05, 5]], [0, 40, 0], GOLD, { sides: 5 }); // prettier-ignore
    b.box([1.6, 0.9, 0.05], [0.9, 43.8, 0], [0.5, 0.06, 0.03]);
    // the cloister: open arches on two floors, pavilions on its corners and in the middle of its sides
    for (let side = 0; side < 4; side++) {
      b.moveTo(x, z, angle + (side * Math.PI) / 2);
      const [long, away] = side % 2 ? [184, 104] : [208, 92];
      b.box([long + 10, 0.8, 10], [0, 0, away], PALE);
      for (const floor of [0, 1]) {
        const at = [0, 0.8 + floor * 4.4, away];
        b.box([long, 4.4, 5], [0, at[1], away], PINK, { wall: ARCADE, bay: 4, storey: 4.4 });
        for (const edge of [-1, 1])
          for (let i = 0; i <= long / 8; i++) b.round([[0.4, 0], [0.4, 0.5], [0.26, 0.7], [0.26, 3.2], [0.44, 3.9], [0.44, 4.2]], [(i - long / 16) * 8, at[1], away + edge * 4.2], PALE, { sides: 7 }); // prettier-ignore
        rim(b, block(long, 8.8, 0, away), at[1] + 4, [[0, 0], [1.1, -0.3], [1.2, 0], [0, 0.5], [-2.4, 0.5]], PALE); // prettier-ignore
      }
      level(b, block(long, 8, 0, away), 9.7, [0.33, 0.235, 0.2]);
      for (const px of [-long / 2, -long / 4, 0, long / 4]) chhatri(b, 2.3, 6.6, [px, 9.7, away], PINK, { dome: PALE });
    }
    b.moveTo(x, z, angle);
  },
};

const HOLY = [[-824, 473], [-861, 531], [-802, 568], [-765, 511]], // prettier-ignore
  BANGLA = { x: -745, z: 577, angle: 0.57 };
const banglaSahib = {
  ...BANGLA,
  ...{ room: [230, 190] },
  boxes: [
    [0, 0, 44, 26, 14],
    [0, 0, 13, 13, 30],
  ],
  people: crowd([-34, -24, 34, -16], 26, { y: 0.6 }),
  make(b) {
    b.walls(block(62, 46), 0, 0.6, WHITE, {}, [0.5, 0.48, 0.44]);
    b.box([42, 9.6, 26], [0, 0.6, 0], WHITE, { wall: ARCHES, bay: 3.6, storey: 4.8 });
    part.eaves(b, block(42, 26), 10, WHITE, { out: 1.3, drop: 0.5, every: 2.4 });
    b.walls(block(42, 26), 10.2, 1.6, WHITE, { wall: NICHES, bay: 1.6, storey: 1.6 });
    for (const front of [0, Math.PI]) {
      b.moveTo(BANGLA.x, BANGLA.z, BANGLA.angle + front);
      part.portal(b, { wide: 13, high: 13.4, thick: 5, deep: 3.4, open: 6, spring: 5, rise: 3, kind: 'cusped', at: [0, 0.6, 13.6], colour: WHITE, trim: [0.52, 0.5, 0.45], frame: 0.24, door: [3, 3.4, 1.4] }); // prettier-ignore
      for (const side of [-1, 1]) {
        chhatri(b, 1.4, 5, [side * 5, 14, 13.6], WHITE, { dome: GOLD });
        chhatri(b, 1.5, 5.4, [side * 18.6, 11.8, 10.6], WHITE, { dome: GOLD });
        chhatri(b, 1.3, 4.6, [side * 11.6, 11.8, 11], WHITE);
        b.box([5, 4.6, 5], [side * 11, 0.6, 16.6], WHITE, { wall: ARCHES, bay: 2.5, storey: 4.6 });
        part.bulb(b, 2.3, 2.6, [side * 11, 5.2, 16.6], WHITE, { sides: 20, finial: 0.8 });
      }
    }
    b.moveTo(BANGLA.x, BANGLA.z, BANGLA.angle);
    b.box([14, 8, 14], [0, 10, 0], WHITE, { wall: ARCHES, bay: 3.5, storey: 4 });
    part.eaves(b, block(14, 14), 18, WHITE, { out: 1.1, drop: 0.4 });
    b.round([[5.4, 0], [5.4, 2.4], [5.9, 2.6], [5.9, 3]], [0, 18, 0], WHITE, { sides: 28, wall: NICHES, windows: 14 }); // prettier-ignore
    part.ribbed(b, part.domeLine(5.8, 8), [0, 21, 0], [GOLD, [0.7, 0.44, 0.09]], { ribs: 20, depth: 0.05, wall: GILDED });
    b.round([[0.5, 0], [0.7, 0.4], [0.2, 0.9], [0.4, 1.3], [0.06, 1.8], [0.04, 3.4], [0, 3.5]], [0, 28.8, 0], GOLD, { sides: 10, wall: GILDED }); // prettier-ignore
    for (const [sx, sz] of corners) chhatri(b, 1.3, 4.6, [sx * 5.8, 18.6, sz * 5.8], WHITE, { dome: GOLD });
    // the holy flag on its high mast, wrapped in saffron cloth
    b.round([[0.5, 0], [0.32, 30], [0.7, 30.4], [0.1, 31.6], [0, 32.6]], [27, 0.6, -17], [0.6, 0.24, 0.02], { sides: 10 }); // prettier-ignore
    b.quad(
      [
        [27.3, 26, -17],
        [31, 27.4, -17],
        [27.3, 29.4, -17],
        [27.3, 26, -17],
      ],
      [0.6, 0.24, 0.02],
    );
    // the holy pond, with a walk and an arcade around it
    const water = fromMap(HOLY, BANGLA);
    b.walls(grown(water, 9), 0, 0.5, WHITE, {}, [0.5, 0.48, 0.44]);
    part.pond(b, water, 0.55, WHITE, { colour: [0.03, 0.12, 0.13], wall: WATER, wide: 1.6, deep: 0.3 });
    b.moveTo(0, 0);
    HOLY.forEach(([ax, az], i) => {
      const [bx, bz] = HOLY[(i + 1) % 4],
        long = Math.hypot(bx - ax, bz - az),
        [nx, nz] = [(-(bz - az) / long) * -13, ((bx - ax) / long) * -13],
        isOut = Math.hypot((ax + bx) / 2 + nx + 813, (az + bz) / 2 + nz - 520) > 40 ? 1 : -1;
      if (i == 2) return; // open towards the temple
      b.moveTo((ax + bx) / 2 + nx * isOut, (az + bz) / 2 + nz * isOut, Math.atan2(bz - az, bx - ax));
      b.box([long + 16, 4.6, 4], [0, 0, 0], WHITE, { wall: ARCHES, bay: 3.4, storey: 4.6 });
      part.eaves(b, block(long + 16, 4), 4.8, WHITE, { out: 1, drop: 0.35 });
    });
    b.moveTo(BANGLA.x, BANGLA.z, BANGLA.angle);
  },
};

export const TEMPLES = [lotus, akshardham, banglaSahib];
