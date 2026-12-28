import * as THREE from 'three';
import { bridgeAt } from './bridges.js';

const WIDTHS = [10.5, 10, 8.6, 7.4, 6.2, 5.4, 3.6], // metres, for each class of road
  BOTH_WAYS = 10, // added to the class, for the shader
  ROUND_END = 20, // and this at the ends
  END_PARTS = 8,
  SMALL = 5; // from this class on there are no lanes and no pavement

const halfWidthOf = ({ rank, isOneWay }) => {
  const isMain = rank < SMALL;
  return (WIDTHS[rank] * (isMain && !isOneWay ? 1.55 : 1)) / 2 + (isMain ? 1.7 : 0);
};

/** Where a point of a road has its two sides: a direction, longer in a bend so that the road keeps its width */
const acrossAt = (p, k) => {
  const directionOf = (from) => {
    if (from < 0 || from + 3 >= p.length) return null;
    const [dx, dz] = [p[from + 2] - p[from], p[from + 3] - p[from + 1]],
      length = Math.hypot(dx, dz);
    return length ? [dx / length, dz / length] : null;
  };
  const after = directionOf(k) ?? directionOf(k - 2) ?? [1, 0],
    before = directionOf(k - 2) ?? after,
    [x, z] = [before[0] + after[0], before[1] + after[1]],
    length = Math.hypot(x, z);
  if (length < 0.2) return [-after[1], after[0]]; // it turns back
  const longer = Math.min(1.8, 2 / length);
  return [(-z / length) * longer, (x / length) * longer];
};

/** Adds to each road { halfWidth, length } and puts all of them into one geometry, the largest on top. Its ends are round: they fill the joints */
export const makeRoads = (roads) => {
  roads.sort((a, b) => b.rank - a.rank);
  const points = roads.reduce((sum, road) => sum + road.points.length / 2, 0),
    corners = points * 2 + roads.length * 2 * (END_PARTS + 2),
    positions = new Float32Array(corners * 2),
    looks = new Int16Array(corners * 4),
    strips = [],
    ends = [];
  let corner = 0;
  const put = (x, z, ...look) => {
    positions.set([x, z], corner * 2);
    looks.set(look, corner * 4);
    return corner++;
  };
  /** Half a circle at the first or the last point. outwards: the direction there */
  const addEnd = (x, z, outwards, halfWidth, look) => {
    const middle = put(x, z, 0, 0, halfWidth * 100, look + ROUND_END),
      from = Math.atan2(outwards[1], outwards[0]) - Math.PI / 2;
    for (let i = 0; i <= END_PARTS; i++) {
      const angle = from + (i / END_PARTS) * Math.PI,
        rim = put(
          x + Math.cos(angle) * halfWidth,
          z + Math.sin(angle) * halfWidth,
          halfWidth * 100,
          0,
          halfWidth * 100,
          look + ROUND_END,
        );
      if (i) ends.push(middle, rim - 1, rim);
    }
  };
  for (const road of roads) {
    const { points: p, rank } = road,
      halfWidth = halfWidthOf(road),
      look = rank + (road.isOneWay ? 0 : BOTH_WAYS),
      end = p.length - 2;
    let along = 0,
      wasLifted = false;
    for (let k = 0; k <= end; k += 2) {
      const isLifted = bridgeAt(p[k], p[k + 1]) !== null, // a bridge has a road of its own
        [x, z] = acrossAt(p, k);
      if (k) along += Math.hypot(p[k] - p[k - 2], p[k + 1] - p[k - 1]);
      for (const side of [-halfWidth, halfWidth])
        put(p[k] + x * side, p[k + 1] + z * side, side * 100, Math.min(32000, along * 10), halfWidth * 100, look);
      if (k && !(isLifted && wasLifted)) for (const back of [4, 3, 2, 3, 1, 2]) strips.push(corner - back);
      wasLifted = isLifted;
    }
    for (const [k, turn] of [
      [0, -1],
      [end, 1],
    ])
      // prettier-ignore
      if (bridgeAt(p[k], p[k + 1]) === null) {
        const [x, z] = acrossAt(p, k);
        addEnd(p[k], p[k + 1], [z * turn, -x * turn], halfWidth, look);
      }
    road.halfWidth = halfWidth;
    road.length = along;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 2));
  geometry.setAttribute('aRoad', new THREE.BufferAttribute(looks, 4));
  geometry.setIndex([...ends, ...strips]);
  return geometry;
};
const LAMP_EVERY = 34; // as in road.frag.glsl
/** Where the lamps stand along the main roads: [x, z, direction x, direction z] towards the middle of the road */
export const lampsOf = (roads) => {
  const lamps = [];
  for (const { points: p, rank, halfWidth, length } of roads) {
    if (rank >= SMALL - 1 || length < 60) continue;
    let along = 0,
      next = LAMP_EVERY / 2,
      side = 1;
    for (let k = 2; k < p.length; k += 2) {
      const [dx, dz] = [p[k] - p[k - 2], p[k + 1] - p[k - 1]],
        step = Math.hypot(dx, dz) || 1;
      for (; next < along + step; next += LAMP_EVERY) {
        const share = (next - along) / step,
          [ux, uz] = [dx / step, dz / step];
        side = -side;
        const [x, z] = [
          p[k - 2] + dx * share - uz * side * (halfWidth - 0.7),
          p[k - 1] + dz * share + ux * side * (halfWidth - 0.7),
        ];
        if (bridgeAt(x, z) === null) lamps.push([x, z, uz * side, -ux * side]);
      }
      along += step;
    }
  }
  return lamps;
};
/** Long and wide enough for cars */
export const hasTraffic = ({ rank, length }) => length > (rank < SMALL ? 45 : 90) && rank <= SMALL;
