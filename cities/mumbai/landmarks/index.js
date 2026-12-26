import { landmarkSet } from '../../../src/engine/city/landmark-parts.js';
import { highTowers } from '../../../src/engine/city/towers.js';
import TOWERS from '../towers.json';
import { BKC } from './bkc.js';
import { FORT } from './fort.js';
import { MODERN } from './modern.js';
import { SHORE } from './shore.js';

const isOwn = ([, , x, z]) => Math.abs(x + 6021) < 20 && Math.abs(z - 9847) < 70; // the Imperial has a model
const STYLES = { 'World One': { look: 1, spire: 0, narrower: 0.86 }, 'Palais Royale': { look: 4, spire: 0, narrower: 0.7 } };

export const { buildings, rooms, clearings, boxes, trees, people } = landmarkSet([
  ...FORT,
  ...SHORE,
  ...MODERN,
  ...BKC,
  ...highTowers(
    TOWERS.filter((tower) => !isOwn(tower)),
    STYLES,
    0.75,
  ),
]);
