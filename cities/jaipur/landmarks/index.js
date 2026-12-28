import { landmarkSet } from '../../../src/engine/city/landmark-parts.js';
import { highTowers } from '../../../src/engine/city/towers.js';
import TOWERS from '../towers.json';
import { FORTS } from './forts.js';
import { NEW_CITY } from './new-city.js';
import { OLD_CITY } from './old-city.js';

const set = landmarkSet([...OLD_CITY, ...FORTS, ...NEW_CITY, ...highTowers(TOWERS)]);
export const { buildings, clearings, boxes, trees, people } = set;
// the map has houses on the forecourt of terminal 2 that are not there
export const rooms = [...set.rooms, { x: -1290, z: 9600, width: 260, depth: 90, angle: -0.087 }];
