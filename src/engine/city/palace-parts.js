import { hillAt } from './hill-height.js';
import { grown, level, rim, sheet } from './airport-parts.js';
import { CARVED, GILDED, JALI, STONE } from './landmark-builder.js';
import { GOLD, chhatri } from './landmark-parts.js';
import { archLine, merlons } from './monument-parts.js';

/* What the palaces, forts and temples of Rajasthan and Gujarat are made of. b is a builder (see landmark-builder.js), places are in its metres */

const darker = (colour, by) => colour.map((c) => c * by);

/** A roof bent like a bow, whose corners hang down. at: middle of its foot. hasEnds: closed in front and behind */
export const bangla = (b, [wide, deep], high, [x, y, z], colour, { droop = 0.35, finials = 3, sides = 10 } = {}) => {
  const across = 8,
    at = (i, j) => {
      const [u, v] = [(i / sides) * 2 - 1, (j / across) * 2 - 1],
        up = (1 - Math.abs(u) ** 2.2) * (1 + droop) - droop;
      return [x + (u * wide) / 2, y + high * (up * 0.62 + 0.38 * Math.sqrt(Math.max(0, 1 - v * v))), z - (v * deep) / 2];
    };
  sheet(b, Array.from({ length: across + 1 }, (_, j) => Array.from({ length: sides + 1 }, (_, i) => at(i, j))), colour); // prettier-ignore
  for (const j of [0, across])
    for (let i = 0; i < sides; i++) {
      const [p, q] = [at(i, j), at(i + 1, j)],
        foot = y - high * droop * 0.62;
      b.quad([[p[0], foot, p[2]], [q[0], foot, q[2]], q, p], darker(colour, 0.9)); // prettier-ignore
    }
  for (let k = 0; k < finials; k++) {
    const u = finials > 1 ? (k / (finials - 1) - 0.5) * 1.1 : 0,
      up = (1 - Math.abs(u) ** 2.2) * (1 + droop) - droop;
    finial(b, [x + (u * wide) / 2, y + high * (up * 0.62 + 0.38) - 0.05, z], Math.min(1.6, wide * 0.16));
  }
};
export const finial = (b, at, high, colour = GOLD) =>
  b.round([[0.05, 0], [0.16, 0.14], [0.2, 0.24], [0.07, 0.36], [0.13, 0.48], [0.05, 0.6], [0.02, 1], [0, 1.02]].map(([r, h]) => [r * high, h * high]), at, colour, { sides: 6, wall: GILDED }); // prettier-ignore

/**
 * A window that stands out of a wall on brackets, with three or five sides: the jharokha. It looks to +z from the wall at z.
 * roof: 'bangla', 'dome' or nothing. glass: what is behind its lattice
 */
export const jharokha = (
  b,
  {
    at: [x, y, z],
    wide,
    out,
    high,
    colour,
    trim,
    roof = 'bangla',
    glass = [0.07, 0.085, 0.075],
    wall = JALI,
    foot = high * 0.24,
    crown,
  },
) => {
  const half = wide / 2,
    line = [[-half, 0], [-half * 0.56, out], [half * 0.56, out], [half, 0]], // prettier-ignore
    bigger = (by) => line.map(([px, pz]) => [px * (1 + by / half), pz && pz + by]),
    band = (low, up, by, tint, look, next = by) => {
      const [from, to] = [bigger(by), bigger(next)];
      for (let i = 0; i < 3; i++) {
        const [[ax, az], [bx, bz], [cx, cz], [dx, dz]] = [from[i], from[i + 1], to[i + 1], to[i]];
        b.quad([[x + ax, y + low, z + az], [x + bx, y + low, z + bz], [x + cx, y + up, z + cz], [x + dx, y + up, z + dz]], tint, look); // prettier-ignore
      }
    },
    cover = (up, by, tint, isUnder) => {
      const p = bigger(by).map(([px, pz]) => [x + px, y + up, z + pz]);
      b.quad(isUnder ? [p[3], p[2], p[1], p[0]] : p, tint);
    };
  // a pointed foot of petals, the sill, a screen with an arch in each side, and eaves
  band(-foot, 0, -half * 0.72, darker(colour, 0.8), {}, 0.1);
  band(0, high * 0.06, 0.12, trim);
  cover(0, 0.12, trim, true);
  band(high * 0.06, high * 0.26, 0, colour);
  band(high * 0.26, high * 0.31, 0.06, trim);
  band(high * 0.31, high * 0.8, 0, glass, { wall, across: 1, up: 1 });
  for (let i = 0; i < 4; i++) {
    const [px, pz] = line[i];
    b.box([0.16, high * 0.5, 0.16], [x + px * 0.99, y + high * 0.31, z + Math.max(0.05, pz)], trim);
  }
  band(high * 0.8, high * 0.94, 0, colour);
  band(high * 0.9, high * 0.94, 0, trim, {}, 0.42);
  band(high * 0.94, high, 0.42, colour, {}, 0.1);
  cover(high, 0.1, darker(colour, 0.9));
  if (roof == 'bangla')
    bangla(b, [wide * 1.16, out * 2.1], crown ?? wide * 0.42, [x, y + high, z], colour, { finials: 3, sides: 8 });
  if (roof == 'dome') {
    const radius = Math.min(half * 0.95, out * 1.15);
    b.round([[radius * 0.96, 0], [radius * 1.08, radius * 0.3], [radius, radius * 0.75], [radius * 0.66, radius * 1.15], [radius * 0.2, radius * 1.45], [0, radius * 1.55]], [x, y + high, z], colour, { sides: 10 }); // prettier-ignore
    finial(b, [x, y + high + radius * 1.5, z], wide * 0.3);
  }
};

/** Thin lines of white paint on a wall that looks to +z: frames in rows, and an arch in each. at: left foot of the wall */
export const paintedPanels = (b, [x, y, z], wide, high, trim, { columns, rows = 1, isArched = true, line = 0.09, fill } = {}) => {
  const [w, h] = [wide / columns, high / rows],
    front = z + 0.04;
  const bar = (left, low, width, tall) =>
    b.quad([[left, low, front], [left + width, low, front], [left + width, low + tall, front], [left, low + tall, front]], trim); // prettier-ignore
  for (let c = 0; c < columns; c++)
    for (let r = 0; r < rows; r++) {
      const [left, low] = [x + c * w + w * 0.09, y + r * h + h * 0.08],
        [inW, inH] = [w * 0.82, h * 0.84];
      bar(left, low, inW, line);
      bar(left, low + inH - line, inW, line);
      bar(left, low, line, inH);
      bar(left + inW - line, low, line, inH);
      if (!isArched) continue;
      const arch = archLine(inW * 0.62, inH * 0.46, inH * 0.28, 'cusped'),
        middle = left + inW / 2;
      if (fill) {
        const half = Math.floor(arch.length / 2);
        for (let i = 0; i < half; i++) {
          const [p, q, s, t] = [arch[i], arch[arch.length - 1 - i], arch[arch.length - 2 - i], arch[i + 1]];
          b.quad([p, q, s, t].map(([px, py]) => [middle + px, low + inH * 0.1 + py, front - 0.015]), fill); // prettier-ignore
        }
      }
      for (let i = 0; i < arch.length - 1; i++) {
        const [[ax, ay], [bx, by]] = [arch[i], arch[i + 1]],
          grow = 1 + (line * 2) / inW / 0.62;
        b.quad([[bx, by], [ax, ay], [ax * grow, ay + line], [bx * grow, by + line]].map(([px, py]) => [middle + px, low + inH * 0.1 + py, front]), trim); // prettier-ignore
      }
    }
};

/** The outline of a rectangle around 0, 0 or around another place */
export const plot = (wide, deep, x = 0, z = 0) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => [x + (sx * wide) / 2, z + (sz * deep) / 2]); // prettier-ignore

/** A wall that goes up and down with the hills, with battlements and round towers at its bends. line: places on the map. The builder must stand at 0, 0 */
export const rampart = (
  b,
  line,
  high,
  thick,
  colour,
  { towers = 60, tower = thick * 1.5 + 2, every = 2.2, isClosed, trim = colour, step = 12, hasCaps } = {},
) => {
  let since = towers;
  const points = isClosed ? [...line, line[0]] : line;
  for (let i = 1; i < points.length; i++) {
    const [[ax, az], [bx, bz]] = [points[i - 1], points[i]],
      long = Math.hypot(bx - ax, bz - az);
    if (long < 0.5) continue;
    const pieces = Math.max(1, Math.round(long / step)),
      [ox, oz] = [(-(bz - az) / long) * (thick / 2), ((bx - ax) / long) * (thick / 2)];
    for (let k = 0; k < pieces; k++) {
      const [px, pz, qx, qz] = [k, k + 1].flatMap((n) => [ax + ((bx - ax) * n) / pieces, az + ((bz - az) * n) / pieces]),
        [from, to] = [hillAt(px, pz), hillAt(qx, qz)],
        shade = darker(colour, 0.9 + ((i * 7 + k * 5) % 9) * 0.025);
      for (const side of [1, -1]) {
        const [mx, mz, nx, nz, low, up] = side > 0 ? [px, pz, qx, qz, from, to] : [qx, qz, px, pz, to, from],
          [sx, sz] = [ox * side, oz * side],
          bays = Math.max(1, Math.round(Math.hypot(nx - mx, nz - mz) / 4));
        b.quad([[mx + sx * 1.25, low - 7, mz + sz * 1.25], [nx + sx * 1.25, up - 7, nz + sz * 1.25], [nx + sx, up + high, nz + sz], [mx + sx, low + high, mz + sz]], shade, { wall: STONE, across: bays, up: 2 }); // prettier-ignore
        // battlements like shields, along the slope
        const count = Math.max(1, Math.round(Math.hypot(nx - mx, nz - mz) / every)),
          at = (share, height) => [mx + sx + (nx - mx) * share, low + (up - low) * share + high + height, mz + sz + (nz - mz) * share]; // prettier-ignore
        b.quad([at(0, 0), at(1, 0), at(1, 0.6), at(0, 0.6)], trim);
        for (let n = 0; n < count; n++) {
          const [l, r, m] = [0.08, 0.92, 0.5].map((part_) => (n + part_) / count);
          b.quad([at(l, 0.6), at(r, 0.6), at(r, 1.5), at(l, 1.5)], shade);
          b.quad([at(l, 1.5), at(r, 1.5), at(m + 0.2 / count, 2), at(m - 0.2 / count, 2)], shade);
        }
      }
      b.quad([[px - ox, from + high, pz - oz], [px + ox, from + high, pz + oz], [qx + ox, to + high, qz + oz], [qx - ox, to + high, qz - oz]], darker(colour, 0.85)); // prettier-ignore
    }
    since += long;
    if (since < towers) continue;
    since = 0;
    const foot = hillAt(bx, bz),
      top = high + 1.6;
    b.round([[tower * 1.14, -9], [tower, top - 1], [tower * 1.07, top - 0.8], [tower * 1.07, top], [0, top]], [bx, foot, bz], colour, { sides: 14, wall: STONE }); // prettier-ignore
    merlons(b, Array.from({ length: 12 }, (_, n) => [bx + Math.cos((n * Math.PI) / 6) * tower * 1.05, bz + Math.sin((n * Math.PI) / 6) * tower * 1.05]), foot + top, colour, { high: 1.6, every: 1.8 }); // prettier-ignore
    if (hasCaps) chhatri(b, tower * 0.55, tower * 1.7, [bx, foot + top, bz], colour);
  }
};

/** Leaves of an outline: two or three storeys around a yard, with ledges and battlements. foot: metres the walls go down below y */
export const range = (
  b,
  outline,
  y,
  storeys,
  colour,
  { trim, wall, bay = 3.6, foot = 0, roof = darker(colour, 0.85), hasMerlons = true, out = 0.9 } = {},
) => {
  let up = y;
  if (foot) b.walls(outline, y - foot, foot, colour, { wall: STONE }, false);
  for (const high of storeys) {
    b.walls(outline, up, high, colour, { wall, bay, storey: high }, false);
    up += high;
    rim(b, outline, up - 0.45, [[0, 0], [out, -0.2], [out, -0.05], [0, 0.3]], trim ?? colour); // prettier-ignore
  }
  level(b, grown(outline, -0.2), up - 0.1, roof);
  b.walls(outline, up - 0.1, 0.7, colour, {}, false);
  if (hasMerlons) merlons(b, outline, up + 0.5, trim ?? colour, { high: 1.1, every: 1.3 });
  return up;
};

/** A temple tower of the north: it bends inwards, with ribs and small copies of itself on its sides. at: middle of its foot */
export const shikhara = (
  b,
  [x, y, z],
  wide,
  high,
  colour,
  { shade = darker(colour, 0.92), copies = 1, wall = CARVED, gold = GOLD } = {},
) => {
  const line = [[0.5, 0], [0.5, 0.12], [0.485, 0.28], [0.455, 0.44], [0.405, 0.58], [0.335, 0.7], [0.25, 0.79], [0.17, 0.84]].map(([r, h]) => [r * wide * 1.3, h * high]), // prettier-ignore
    plan = [[1, 0.34], [1, -0.34], [0.86, -0.34], [0.86, -0.66], [0.66, -0.66], [0.66, -0.86], [0.34, -0.86], [0.34, -1]], // prettier-ignore
    full = [[1, 0], [0, -1], [-1, 0], [0, 1]].flatMap(([c, s]) => plan.map(([u, v]) => [u * c + v * s, u * s + v * c])); // prettier-ignore
  for (let k = 1; k < line.length; k++)
    full.forEach((from, i) => {
      const to = full[(i + 1) % full.length],
        put = ([u, v], [r, h]) => [x + u * r * 0.76, y + h, z + v * r * 0.76];
      b.quad([put(from, line[k - 1]), put(to, line[k - 1]), put(to, line[k]), put(from, line[k])], i % 2 ? shade : colour, { wall }); // prettier-ignore
    });
  b.round([[0.15, 0.82], [0.13, 0.86], [0.24, 0.875], [0.27, 0.9], [0.22, 0.925], [0.1, 0.935]].map(([r, h]) => [r * wide, h * high]), [x, y, z], colour, { sides: 20 }); // prettier-ignore
  b.round([[0.05, 0.93], [0.09, 0.95], [0.03, 0.97], [0.01, 1.01], [0, 1.02]].map(([r, h]) => [r * wide, h * high]), [x, y, z], gold, { sides: 10, wall: GILDED }); // prettier-ignore
  if (copies)
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) // prettier-ignore
      shikhara(b, [x + dx * wide * 0.44, y, z + dz * wide * 0.44], wide * 0.36, high * 0.56, colour, { shade, wall, gold, copies: copies - 1 }); // prettier-ignore
};
/** A roof of flat steps like a pyramid, over the hall before a shrine */
export const steppedRoof = (
  b,
  [x, y, z],
  [wide, deep],
  count,
  colour,
  { rise = 1.05, shade = darker(colour, 0.92), top = 0.2 } = {},
) => {
  for (let i = 0; i < count; i++) {
    const size = 1 - (i / count) * (1 - top);
    b.box([wide * size, rise * 0.7, deep * size], [x, y + i * rise, z], colour);
    b.box([wide * size * 0.94, rise * 0.3, deep * size * 0.94], [x, y + (i + 0.7) * rise, z], shade);
  }
  const small = Math.min(wide, deep);
  b.round([[small * 0.12, 0], [small * 0.17, small * 0.04], [small * 0.14, small * 0.09], [small * 0.04, small * 0.14], [0, small * 0.24]], [x, y + count * rise, z], colour, { sides: 14 }); // prettier-ignore
};

/** Roofs between an outline and the yards in it: strips from west to east, cut where a yard is open */
export const roofAround = (b, outline, holes, y, colour) => {
  const STEP = 2.4,
    zs = outline.map(([, pz]) => pz),
    crossings = (line, at) =>
      line.flatMap(([ax, az], i) => {
        const [bx, bz] = line[(i + 1) % line.length];
        return az > at != bz > at ? [ax + ((bx - ax) * (at - az)) / (bz - az)] : [];
      });
  for (let at = Math.min(...zs) + STEP / 2; at < Math.max(...zs); at += STEP) {
    const ends = [...crossings(outline, at), ...holes.flatMap((hole) => crossings(hole, at))].sort((p, q) => p - q);
    for (let i = 0; i + 1 < ends.length; i += 2) b.quad([[ends[i], y, at + STEP / 2], [ends[i + 1], y, at + STEP / 2], [ends[i + 1], y, at - STEP / 2], [ends[i], y, at - STEP / 2]], colour); // prettier-ignore
  }
};
