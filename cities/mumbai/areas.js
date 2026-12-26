import { block, oval, row } from '../../src/engine/city/outlines.js';
import { officePlots } from '../../src/engine/city/offices.js';
import { PROMENADE } from './landmarks/shore.js';
import OFFICES from './offices.json';

/* What is on the ground around the landmarks. Metres, z is south */
// prettier-ignore
const DHARAVI = [
  [-2440, 1640], [-2280, 1590], [-1960, 1485], [-1880, 1430], [-1745, 1310], [-1590, 1285], [-1180, 1325], [-1080, 1345], [-830, 1470],
  [-860, 1600], [-960, 1760], [-1060, 1930], [-1200, 2140], [-1280, 2280], [-1330, 2380], [-1440, 2540], [-1700, 2425], [-1870, 2330],
  [-2060, 2060], [-2230, 1870], [-2270, 1800], [-2440, 1800],
];
export const AREAS = [
  // the square of the Gateway, and the garden beside it
  // prettier-ignore
  { kind: 'paving', points: [[-3772, 15281], [-3742, 15313], [-3734, 15311], [-3695, 15283], [-3695, 15275], [-3720, 15243], [-3700, 15182], [-3764, 15184], [-3786, 15206], [-3796, 15240]] },
  { kind: 'lawn', points: [[-3812, 15219], [-3799, 15206], [-3788, 15198], [-3774, 15193], [-3848, 15174]], hasKerb: true }, // prettier-ignore
  { kind: 'flowers', points: oval(-3808, 15195, 12), hasKerb: true },
  { kind: 'paving', points: [[-6442, 8588], [-6446, 8618], [-6444, 8634], [-6377, 8766], [-6354, 8818], [-6345, 8815], [-6367, 8762], [-6433, 8632], [-6436, 8618], [-6432, 8592]] }, // prettier-ignore
  { kind: 'paving', points: block(-3849, 15305, 150, 9, -1.155) },
  // in front of the terminus: its court, and the pavement before the wings
  { kind: 'paving', points: block(-3672, 13300, 100, 44, 1.46) },
  { kind: 'paving', points: block(-3741, 13250, 60, 26, -0.535) },
  { kind: 'paving', points: block(-4212, 14270, 150, 16, 1.71) },
  { kind: 'paving', points: block(-4209, 14427, 70, 44, 1.57) },
  // the walk along Marine Drive
  { kind: 'paving', points: PROMENADE },
  { kind: 'asphalt', points: oval(-4659, 13405, 250, 216) },
  { kind: 'paving', points: oval(-6741, -18618, 146) },
  { kind: 'paving', points: block(-6731.6, -18524, 26, 90, 0.1) },
  { kind: 'paving', points: block(-4167, 4772, 46, 50, -0.68) },
  // Bandra Kurla Complex: the works for the fast train, and a plot around every office
  { kind: 'earth', points: block(-548, -862, 540, 96, -0.573) },
  ...officePlots(OFFICES),
  // Dharavi has no grass between its houses
  { kind: 'earth', points: DHARAVI },
];
export const PARKED = [
  ...row('taxi', -3693, 13274, 9, 5.4, 1.46, 1.46),
  ...row('taxi', -3818, 15262, 10, 5.4, -1.155, -1.155),
  ...row('car', -4560, 13310, 18, 2.8, 0.2, 1.5),
];
