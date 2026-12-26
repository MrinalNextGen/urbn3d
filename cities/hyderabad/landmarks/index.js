import { landmarkSet } from '../../../src/engine/city/landmark-parts.js';
import { highTowers } from '../../../src/engine/city/towers.js';
import TOWERS from '../towers.json';
import { ASSEMBLY } from './assembly.js';
import { GOLCONDA, TOMBS } from './golconda.js';
import { NEW_CITY } from './new-city.js';
import { OLD_CITY } from './old-city.js';

export const { buildings, rooms, clearings, boxes, trees, people } = landmarkSet([
  ...OLD_CITY,
  ...ASSEMBLY,
  ...GOLCONDA,
  ...TOMBS,
  ...NEW_CITY,
  ...highTowers(TOWERS),
]);
