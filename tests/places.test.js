import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { CITY } from '../src/core/city.js';
import { addStations, placeName, setLang } from '../src/i18n/index.js';
import { city, planner, readJson } from './helpers.js';

const build = JSON.parse(readFileSync(new URL(`../cities/${city}/build.json`, import.meta.url))),
  onlyHindi = !(city != 'bangalore' && CITY.languages.some(([lang]) => lang == 'hi')) && 'has its own list, or no Hindi',
  names = new Map(readJson('names.json').map(([name, , hindi]) => [name.toLowerCase(), hindi]));

test('hi: every well-known place has a name', { skip: onlyHindi }, async () => {
  globalThis.document ??= { documentElement: {} }; // setLang writes the language there
  addStations(planner.stations);
  await setLang('hi');
  const isStation = (name) => planner.stations.some((station) => station.name.toLowerCase() == name.toLowerCase());
  assert.deepEqual(
    build.places
      .map(([name]) => name)
      .filter((name) => placeName(name) == name && !names.get(name.toLowerCase()) && !isStation(name)),
    [],
  );
});
