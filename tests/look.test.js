import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LOOK } from '../src/engine/city/look.js';
import { FACADES } from '../src/engine/textures/facades.js';

test('the walls can be drawn, with those of an old quarter where a city has one', () => {
  assert.equal(FACADES.length, 13 + (LOOK.quarter ? 2 : 0));
  for (const [seed, paint] of FACADES) assert.ok(seed > 0 && typeof paint == 'function');
});
