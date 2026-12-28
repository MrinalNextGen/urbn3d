import { makeCar } from '../../src/engine/vehicles/cars.js';
import { everyday, makeCityBus } from '../../src/engine/vehicles/liveries.js';
import { makeRickshaw } from '../../src/engine/vehicles/rickshaws.js';

// painted after photos of the real ones on Wikimedia Commons: red AMTS buses, the older ones red and cream, the Janmarg of the BRTS, green autos with a yellow hood
const BOARDS = [
    '151 લાલ દરવાજા LAL DARWAJA',
    '401 સરખેજ SARKHEJ',
    '60 મણિનગર MANINAGAR',
    '88 નરોડા NARODA',
    '32 ઇસ્કોન ISKCON',
    '201 એરપોર્ટ AIRPORT',
  ],
  amts = { boards: BOARDS, name: 'AMTS' },
  red = makeCityBus({
    ...amts,
    length: 11.8,
    number: 'GJ 01 CT 6085',
    roof: [0.5, 0.48, 0.46],
    bands: [
      [2.66, 3.15, '#a81f1c'],
      [0.98, 1.06, '#e8a12a'],
    ],
    words: [
      ['અમદાવાદ મ્યુ. ટ્રાન્સપોર્ટ', 1.0, 0.7, 0.24, '#fbf3e4', 2.7],
      ['AMTS', -2.05, 0.7, 0.26, '#fbf3e4', 1.3],
    ],
    dust: 0.4,
  }),
  old = makeCityBus({
    ...amts,
    kind: 'plain',
    length: 11,
    number: 'GJ 01 BV 9417',
    roof: [0.45, 0.4, 0.36],
    bands: [
      [0.4, 0.98, '#8e1b1d'],
      [2.44, 2.9, '#8e1b1d'],
    ],
    words: [['અમદાવાદ મ્યુ. ટ્રાન્સપોર્ટ', 0.4, 0.7, 0.24, '#f3e6c8', 3]],
    dust: 0.55,
  }),
  janmarg = makeCityBus({
    boards: ['1 મણિનગર MANINAGAR', '7 નારોલ NAROL', '9 મણિનગર MANINAGAR', '12 RTO સર્ક્યુલર RTO CIRCULAR'],
    name: 'BRTS',
    length: 12,
    number: 'GJ 01 KT 0733',
    hump: [[-3.4, 2, 0.34, '#d6dadc']],
    roof: [0.56, 0.58, 0.6],
    bands: [
      [0.36, 0.72, '#2b5fa3'],
      [2.66, 3.15, '#2b5fa3'],
    ],
    words: [
      ['જનમાર્ગ', 1.0, 0.94, 0.28, '#1f4d8c', 1.8],
      ['JANMARG', -2.05, 0.94, 0.24, '#1f4d8c', 1.6],
    ],
    dust: 0.3,
  });

const GREEN = { body: '#1f7038', hood: '#d2a42b', band: '#d2a42b', mask: '#1f7038' };
const auto = (words, plate) => () => makeRickshaw({ colours: GREEN, words, plate });

/** What drives in Ahmedabad. role and share: see src/engine/city/traffic.js. mix: how often each role is seen */
export const VEHICLES = {
  mix: { two: 50, car: 27, rickshaw: 15, taxi: 2, bus: 4, van: 2 },
  types: [
    { role: 'bus', share: 42, make: red, paints: ['#c8302a'] },
    { role: 'bus', share: 22, make: old, paints: ['#d9b45f', '#e6dcc4'] },
    { role: 'bus', share: 36, make: janmarg, paints: ['#e4e8ea'] },
    { role: 'rickshaw', share: 60, make: auto('અમદાવાદ', 'GJ 01 TF 4286'), paints: ['#ffffff'] },
    { role: 'rickshaw', share: 40, make: auto('જય માતાજી', 'GJ 27 W 1530'), paints: ['#ffffff'] },
    { role: 'taxi', share: 100, make: () => makeCar('sedan', { plate: 'GJ 01 XX 3361', plateColour: '#f2b807' }), paints: ['#eef0f0'] }, // prettier-ignore
    ...everyday({ plates: ['GJ 01 RK 5120', 'GJ 27 BE 7746', 'GJ 18 BH 2093'], van: 'જય અંબે' }),
  ],
};
