import { makeCar } from '../../src/engine/vehicles/cars.js';
import { everyday, makeCityBus } from '../../src/engine/vehicles/liveries.js';
import { makeCycleRickshaw, makeRickshaw } from '../../src/engine/vehicles/rickshaws.js';

// painted after photos of the real ones on Wikimedia Commons: DTC buses in green and red, blue electric ones, green and yellow autos
const BOARDS = [
    '505 महरौली MEHRAULI',
    '419 लाल क़िला RED FORT',
    '720 उत्तम नगर UTTAM NAGAR',
    '261 नंद नगरी NAND NAGRI',
    '615 आर के पुरम R K PURAM',
    '181 निज़ामुद्दीन NIZAMUDDIN',
  ],
  dtc = { boards: BOARDS, name: 'दिल्ली परिवहन निगम DTC', length: 12, roof: [0.5, 0.51, 0.5] },
  green = makeCityBus({
    ...dtc,
    number: 'DL 1PC 6240',
    hump: [[-4.4, -0.6, 0.3, '#2b6b34']],
    bands: [
      [2.66, 3.15, '#2f7d3b'],
      [1.0, 1.07, '#e6d24a'],
    ],
    words: [
      ['दिल्ली परिवहन निगम', 1.1, 0.7, 0.24, '#f4f1e2', 2.4],
      ['CNG  LOW FLOOR', -2.05, 0.7, 0.2, '#f4f1e2', 1.75],
    ],
    dust: 0.45,
  }),
  red = makeCityBus({
    ...dtc,
    number: 'DL 1PC 8117',
    hump: [[-3.6, 1.8, 0.32, '#8c1d1b']],
    bands: [
      [2.66, 3.15, '#93201d'],
      [1.0, 1.05, '#e9e4d8'],
    ],
    words: [
      ['दिल्ली परिवहन निगम', 1.1, 0.7, 0.24, '#f6efe2', 2.4],
      ['वातानुकूलित  A/C', -2.05, 0.7, 0.22, '#f6efe2', 1.75],
    ],
  }),
  electric = makeCityBus({
    ...dtc,
    number: 'DL 1PD 4433',
    hump: [[-3.2, 3.2, 0.34, '#e9edef']],
    roof: [0.58, 0.61, 0.63],
    bands: [
      [2.62, 3.15, '#1c5f9e'],
      [0.3, 0.6, '#1c5f9e'],
    ],
    words: [
      ['DTC  ELECTRIC', 1, 0.88, 0.24, '#f2f7f9', 2.4],
      ['देवी DEVI', -2.05, 0.88, 0.24, '#f2f7f9', 1.75],
    ],
  });

const auto = (words, plate) => () =>
  makeRickshaw({ colours: { body: '#1f6b34', hood: '#c79f2c', band: '#c79f2c', mask: '#1f6b34' }, words, plate });
const TAXI = { plate: 'DL 1T 3306', plateColour: '#f2b807' };

/** What drives in Delhi. role and share: see src/engine/city/traffic.js. mix: how often each role is seen */
export const VEHICLES = {
  mix: { two: 30, car: 46, rickshaw: 14, bus: 6, van: 4 },
  types: [
    { role: 'bus', share: 40, make: green, paints: ['#3d9449'] },
    { role: 'bus', share: 26, make: red, paints: ['#942f2b'] },
    { role: 'bus', share: 34, make: electric, paints: ['#3f97d0'] },
    { role: 'rickshaw', share: 42, make: auto('दिल्ली', 'DL 1RN 5120'), paints: ['#ffffff'] },
    { role: 'rickshaw', share: 34, make: auto('मेरा भारत महान', 'DL 1RT 0871'), paints: ['#ffffff'] },
    {
      role: 'rickshaw',
      share: 24,
      make: () => makeCycleRickshaw({ hood: '#1f4f8a', seat: '#b3231d' }),
      paints: ['#8f1d1a', '#1f5c3a'],
    },
    {
      role: 'taxi',
      share: 50,
      make: () => makeCar('classic', { ...TAXI, roof: [0.6, 0.4, 0.06], isTaxi: true, hasLadder: true }),
      paints: ['#141414'],
    },
    { role: 'taxi', share: 50, make: () => makeCar('sedan', TAXI), paints: ['#f2f2ee'] },
    { role: 'car', share: 4, make: () => makeCar('classic', { plate: 'DL 2C 0045' }), paints: ['#f2f2ee'] },
    ...everyday({ plates: ['DL 8C AK 2915', 'DL 3C BZ 7044', 'HR 26 DK 5518'], van: 'जय माता दी' }),
  ],
};
