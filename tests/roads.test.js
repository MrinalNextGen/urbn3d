import assert from 'node:assert/strict';
import { test } from 'node:test';
import './setup.js';

const { makeRoads } = await import('../src/engine/city/road-mesh.js');

/** What is drawn of one road: its corners, and what the shader learns about each */
const draw = (points, rank = 5) => {
  const road = { points: new Float32Array(points), rank, isOneWay: false },
    { attributes, index } = makeRoads([road]),
    corners = Array.from({ length: attributes.position.count }, (_, i) => ({
      x: attributes.position.getX(i),
      z: attributes.position.getY(i),
      look: attributes.aRoad.getW(i),
    }));
  return { road, corners, indices: [...index.array], sides: corners.filter(({ look }) => look < 20) };
};
const isNear = (a, b) => assert.ok(Math.abs(a - b) < 0.02, `${a} is not ${b}`);

test('a road keeps its width in a bend', () => {
  const { road, sides } = draw([0, 0, 100, 0, 100, 100]);
  // both corners of the bend are as far from the first half as from the second
  for (const { x, z } of sides.slice(2, 4)) {
    isNear(Math.abs(z), road.halfWidth);
    isNear(Math.abs(x - 100), road.halfWidth);
  }
});

test('the ends of a road are round and reach half its width past its last point', () => {
  const { road, corners } = draw([0, 0, 100, 0]);
  isNear(Math.min(...corners.map(({ x }) => x)), -road.halfWidth);
  isNear(Math.max(...corners.map(({ x }) => x)), 100 + road.halfWidth);
});

test('a road that turns back or has a point twice has no broken corners', () => {
  for (const points of [
    [0, 0, 50, 0, 0, 0],
    [0, 0, 50, 0, 50, 0, 90, 10],
  ]) {
    const { corners, indices } = draw(points);
    assert.ok(corners.every(({ x, z }) => Number.isFinite(x) && Number.isFinite(z) && Math.hypot(x, z) < 200));
    assert.ok(indices.every((i) => i < corners.length));
  }
});
