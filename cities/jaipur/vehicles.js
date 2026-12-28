import { makeCar } from '../../src/engine/vehicles/cars.js';
import { everyday, makeCityBus } from '../../src/engine/vehicles/liveries.js';
import { makeCycleRickshaw, makeRickshaw } from '../../src/engine/vehicles/rickshaws.js';

// painted after photos of the real ones on Wikimedia Commons: dark red and green JCTSL buses, yellow and black autos, green ones on gas
const BOARDS = [
    '3A बड़ी चौपड़ BADI CHAUPAR',
    '3B सांगानेर SANGANER',
    '5 आमेर AMER',
    '7 जगतपुरा JAGATPURA',
    '9A अजमेरी गेट AJMERI GATE',
    '16 चांदपोल CHANDPOLE',
  ],
  jctsl = { boards: BOARDS, name: 'JCTSL', length: 12 },
  red = makeCityBus({
    ...jctsl,
    number: 'RJ 14 PC 4417',
    hump: [[-3.6, 1.8, 0.32, '#7c1a1c']],
    roof: [0.5, 0.5, 0.48],
    bands: [
      [2.66, 3.15, '#7c1a1c'],
      [1.0, 1.05, '#e9e0cf'],
    ],
    words: [
      ['जयपुर सिटी ट्रांसपोर्ट', 1.1, 0.7, 0.24, '#f6efe2', 2.6],
      ['A/C  LOW FLOOR', -2.05, 0.7, 0.2, '#f6efe2', 1.75],
    ],
    dust: 0.42,
  }),
  green = makeCityBus({
    ...jctsl,
    number: 'RJ 14 PB 2083',
    roof: [0.5, 0.52, 0.48],
    bands: [
      [2.66, 3.15, '#2c6b3a'],
      [1.0, 1.05, '#e9e4d0'],
    ],
    words: [
      ['जयपुर सिटी ट्रांसपोर्ट', 1.1, 0.7, 0.24, '#f4f1e2', 2.6],
      ['LOW FLOOR', -2.05, 0.7, 0.2, '#f4f1e2', 1.6],
    ],
    dust: 0.48,
  });

const YELLOW = { body: '#c9981f', hood: '#191918', band: '#191918', mask: '#c9981f' },
  GREEN = { body: '#1f6b34', hood: '#c79f2c', band: '#c79f2c', mask: '#1f6b34' };
const auto = (colours, words, plate) => () => makeRickshaw({ colours, words, plate });
const TAXI = { plate: 'RJ 14 TD 7120', plateColour: '#f2b807' };

/** What drives in Jaipur. role and share: see src/engine/city/traffic.js. mix: how often each role is seen */
export const VEHICLES = {
  mix: { two: 48, car: 30, rickshaw: 14, bus: 4, van: 4 },
  types: [
    { role: 'bus', share: 62, make: red, paints: ['#8e2224'] },
    { role: 'bus', share: 38, make: green, paints: ['#3c8a4b'] },
    { role: 'rickshaw', share: 44, make: auto(YELLOW, 'पधारो म्हारे देस', 'RJ 14 PE 6032'), paints: ['#ffffff'] },
    { role: 'rickshaw', share: 34, make: auto(GREEN, 'जयपुर', 'RJ 14 PF 1948'), paints: ['#ffffff'] },
    {
      role: 'rickshaw',
      share: 22,
      make: () => makeCycleRickshaw({ hood: '#a8322a', seat: '#d99a1f' }),
      paints: ['#8f1d1a', '#1f4f7a'],
    },
    { role: 'taxi', share: 100, make: () => makeCar('sedan', TAXI), paints: ['#f2f2ee'] },
    ...everyday({ plates: ['RJ 14 CK 5206', 'RJ 45 CD 8811', 'RJ 14 GB 3074'], van: 'जय श्री श्याम' }),
  ],
};
