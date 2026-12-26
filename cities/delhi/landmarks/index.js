import { landmarkSet } from '../../../src/engine/city/landmark-parts.js';
import { highTowers } from '../../../src/engine/city/towers.js';
import TOWERS from '../towers.json';
import { LUTYENS } from './lutyens.js';
import { MODERN } from './modern.js';
import { MUGHAL } from './mughal.js';
import { PARLIAMENT } from './parliament.js';
import { PRAGATI } from './pragati.js';
import { QUTUB } from './qutub.js';
import { TEMPLES } from './temples.js';

const STYLES = { 'Supernova Spira': { look: 3, spire: 0, narrower: 0.7 } };

export const { buildings, rooms, clearings, boxes, trees, people } = landmarkSet([
  ...MUGHAL,
  ...QUTUB,
  ...LUTYENS,
  ...PARLIAMENT,
  ...TEMPLES,
  ...MODERN,
  ...PRAGATI,
  ...highTowers(TOWERS, STYLES, 0.75),
]);
