import { makeCar } from '../../src/engine/vehicles/cars.js';
import { everyday, makeCityBus } from '../../src/engine/vehicles/liveries.js';
import { makeRickshaw } from '../../src/engine/vehicles/rickshaws.js';

// painted after photos of the real ones on Wikimedia Commons: red BEST buses, black and yellow taxis and autos
const BOARDS = [
    '1 कुलाबा COLABA',
    '83 सांताक्रूझ SANTACRUZ',
    '302 मुलुंड MULUND',
    '332 अंधेरी ANDHERI',
    '66 शीव SION',
    '461 बोरिवली BORIVALI',
  ],
  RED = '#9a2d28',
  best = { boards: BOARDS, name: 'बेस्ट BEST', number: 'MH 01 DR 4071' },
  low = makeCityBus({
    ...best,
    length: 11.9,
    hump: [[-3.6, 1.2, 0.3, '#c7cbcc']],
    roof: [0.42, 0.43, 0.43],
    bands: [
      [2.62, 3.15, '#9ea3a4'],
      [1.12, 1.18, '#e9e4d8'],
    ],
    words: [
      ['बेस्ट', 1.5, 0.74, 0.34, '#f4efe2', 1.4],
      ['BEST  ELECTRIC', -2.05, 0.82, 0.22, '#f4efe2', 1.75],
    ],
  }),
  midi = makeCityBus({
    ...best,
    number: 'MH 01 CV 2284',
    length: 8.8,
    height: 2.95,
    roof: [0.42, 0.43, 0.43],
    bands: [
      [2.58, 2.95, '#9ea3a4'],
      [0.3, 0.52, '#8c1613'],
    ],
    words: [['BEST बेस्ट', 0.9, 0.84, 0.26, '#f4efe2', 2]],
  }),
  doubleDecker = makeCityBus({
    ...best,
    kind: 'double',
    number: 'MH 01 EE 0917',
    length: 9.8,
    roof: [0.36, 0.05, 0.04],
    bands: [
      [2.24, 2.76, '#a8352e'],
      [2.5, 2.56, '#f1ece0'],
    ],
    words: [
      ['BEST', 0, 2.38, 0.24, '#f4efe2', 2],
      ['बेस्ट उपक्रम', -2.2, 0.8, 0.26, '#f4efe2', 2.4],
    ],
  }),
  premium = makeCityBus({
    ...best,
    boards: ['चलो CHALO  BKC', 'S-112 BKC', 'S-103 POWAI', 'चलो CHALO  THANE', 'S-115 ANDHERI', 'S-100 GUNDAVALI'],
    number: 'MH 01 EM 3350',
    length: 11.9,
    hump: [[-3.4, 0.8, 0.28, '#1c2a44']],
    roof: [0.05, 0.075, 0.13],
    bands: [[0.98, 1.06, '#4fa6d8']],
    words: [['chalo PREMIUM', 0.6, 0.7, 0.26, '#e8f1f6', 2.6]],
  });

const TAXI = { plate: 'MH 01 AT 5527', plateColour: '#f2b807' },
  YELLOW = [0.6, 0.4, 0.06];
const auto = (words, plate) => () =>
  makeRickshaw({ colours: { body: '#141414', hood: '#15140f', band: '#cc9d2c', mask: '#cc9d2c' }, words, plate });

/** What drives in Mumbai. role and share: see src/engine/city/traffic.js. mix: how often each role is seen */
export const VEHICLES = {
  mix: { two: 24, car: 50, rickshaw: 13, bus: 9, van: 4 },
  // no autos south of Mahim and Sion: they may not drive there
  banned: { role: 'rickshaw', instead: 'taxi', isIn: (x, z) => z > 1900 && x < 3000 },
  types: [
    { role: 'bus', share: 40, make: low, paints: [RED] },
    { role: 'bus', share: 32, make: midi, paints: ['#a0332c'] },
    { role: 'bus', share: 16, make: doubleDecker, paints: ['#9a2d28'] },
    { role: 'bus', share: 12, make: premium, paints: ['#23355c'] },
    { role: 'rickshaw', share: 50, make: auto('मुंबई', 'MH 02 FA 8113'), paints: ['#ffffff'] },
    { role: 'rickshaw', share: 50, make: auto('मीटर', 'MH 03 BX 4420'), paints: ['#ffffff'] },
    {
      role: 'taxi',
      share: 40,
      make: () => makeCar('classic', { ...TAXI, roof: YELLOW, isTaxi: true, hasLadder: true }),
      paints: ['#141414'],
    },
    { role: 'taxi', share: 60, make: () => makeCar('hatchback', { ...TAXI, roof: YELLOW, isTaxi: true }), paints: ['#141414'] },
    {
      role: 'car',
      share: 9,
      make: () => makeCar('classic', { ...TAXI, roof: YELLOW, isTaxi: true, hasLadder: true }),
      paints: ['#141414'],
    },
    { role: 'car', share: 17, make: () => makeCar('hatchback', { ...TAXI, roof: YELLOW, isTaxi: true }), paints: ['#141414'] },
    ...everyday({ plates: ['MH 02 EK 3186', 'MH 47 AG 9042', 'MH 01 BY 7715'], van: 'जय महाराष्ट्र' }),
  ],
};
