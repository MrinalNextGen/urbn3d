import { makeCar } from '../../src/engine/vehicles/cars.js';
import { everyday, makeCityBus } from '../../src/engine/vehicles/liveries.js';
import { makeRickshaw } from '../../src/engine/vehicles/rickshaws.js';

// painted after photos of the real ones on Wikimedia Commons: TGSRTC buses, yellow autos with a black hood
const BOARDS = [
    '10H కొండాపూర్ KONDAPUR',
    '5K సికింద్రాబాద్ SECUNDERABAD',
    '65G చార్మినార్ CHARMINAR',
    '49M మెహదీపట్నం MEHDIPATNAM',
    '218 పటాన్‌చెరు PATANCHERU',
    '1P ఆఫ్జల్‌గంజ్ AFZALGUNJ',
  ],
  rtc = { boards: BOARDS, name: 'TGSRTC' },
  // the ordinary bus of the city: white above, red below
  ordinary = makeCityBus({
    ...rtc,
    kind: 'plain',
    number: 'TS 09 Z 7624',
    length: 11,
    roof: [0.6, 0.59, 0.55],
    bands: [
      [0.3, 1.02, '#9a2f28'],
      [1.02, 1.12, '#f0b429'],
      [2.44, 2.5, '#9a2f28'],
    ],
    words: [
      ['TGSRTC', 0.6, 1.24, 0.17, '#a01d17', 1.6],
      ['సిటీ ఆర్డినరీ', -0.6, 0.66, 0.26, '#f6efdf', 2.4],
    ],
    dust: 0.45,
  }),
  // Metro Express: with green
  express = makeCityBus({
    ...rtc,
    kind: 'plain',
    number: 'TS 08 Z 0318',
    length: 11.4,
    roof: [0.58, 0.58, 0.53],
    bands: [
      [0.3, 0.98, '#1f7a43'],
      [0.98, 1.06, '#f3efe2'],
      [2.46, 2.56, '#1f7a43'],
    ],
    words: [['మెట్రో ఎక్స్‌ప్రెస్  METRO EXPRESS', -0.8, 0.64, 0.25, '#f6efdf', 5]],
  }),
  electric = makeCityBus({
    ...rtc,
    number: 'TG 07 Z 0142',
    length: 11.9,
    hump: [[-3.2, 2.6, 0.32, '#e6eaec']],
    roof: [0.6, 0.62, 0.63],
    bands: [
      [0.3, 0.72, '#1b57a6'],
      [2.62, 3.15, '#1b57a6'],
    ],
    shapes: [
      [
        [
          [-5.9, 0.72],
          [-1.6, 0.72],
          [-4, 1.3],
          [-5.9, 1.3],
        ],
        '#3da3dc',
      ],
    ],
    words: [
      ['TGSRTC', 1.4, 0.98, 0.24, '#1b57a6', 1.8],
      ['ELECTRIC', -2.05, 0.5, 0.22, '#f1f6f8', 1.75],
    ],
  });

const auto = (words, plate) => () =>
  makeRickshaw({ colours: { body: '#c99c2a', hood: '#1a1a18', band: '#1a1a18', mask: '#c99c2a' }, words, plate });

/** What drives in Hyderabad. role and share: see src/engine/city/traffic.js. mix: how often each role is seen */
export const VEHICLES = {
  mix: { two: 46, car: 30, rickshaw: 13, bus: 6, van: 5 },
  types: [
    { role: 'bus', share: 50, make: ordinary, paints: ['#ece8dc'] },
    { role: 'bus', share: 28, make: express, paints: ['#ebe6d6'] },
    { role: 'bus', share: 22, make: electric, paints: ['#eef1f2'] },
    { role: 'rickshaw', share: 55, make: auto('హైదరాబాద్', 'TS 13 UC 5521'), paints: ['#ffffff'] },
    { role: 'rickshaw', share: 45, make: auto('మాషా అల్లాహ్', 'AP 11 TA 9034'), paints: ['#ffffff'] },
    {
      role: 'taxi',
      share: 100,
      make: () => makeCar('sedan', { plate: 'TS 07 UK 3308', plateColour: '#f2b807' }),
      paints: ['#f2f2ee'],
    },
    ...everyday({ plates: ['TS 09 FA 6120', 'TG 08 B 2217', 'AP 28 DK 4405'], van: 'జై తెలంగాణ' }),
  ],
};
