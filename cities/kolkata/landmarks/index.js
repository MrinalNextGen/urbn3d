import { landmarkSet } from '../../../src/engine/city/landmark-parts.js';
import { highTowers } from '../../../src/engine/city/towers.js';
import TOWERS from '../towers.json';
import { RIVER } from './bridges.js';
import { NEW_CITY } from './new-city.js';
import { RAJ } from './raj.js';
import { TEMPLES } from './temples.js';

const OWN = ['The 42'];

export const { buildings, rooms, clearings, boxes, trees, people } = landmarkSet([
  ...RIVER,
  ...RAJ,
  ...TEMPLES,
  ...NEW_CITY,
  ...highTowers(TOWERS.filter(([name]) => !OWN.includes(name)), {}, 0.85), // prettier-ignore
]);
