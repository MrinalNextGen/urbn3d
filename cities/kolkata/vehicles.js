import { makeCar } from '../../src/engine/vehicles/cars.js';
import { everyday, makeCityBus } from '../../src/engine/vehicles/liveries.js';
import { makeCycleRickshaw, makeRickshaw } from '../../src/engine/vehicles/rickshaws.js';

// painted after photos of the real ones on Wikimedia Commons: blue and white WBTC buses, private ones in blue and yellow, yellow Ambassadors, green autos
const BOARDS = [
    'AC 9 যাদবপুর JADAVPUR',
    'S 9 করুণাময়ী KARUNAMOYEE',
    'E 1 হাওড়া HOWRAH',
    'V 1 বিমানবন্দর AIRPORT',
    'AC 12 সাঁতরাগাছি SANTRAGACHI',
    'S 7 গড়িয়া GARIA',
  ],
  wbtc = { boards: BOARDS, name: 'WBTC', length: 12 },
  cooled = makeCityBus({
    ...wbtc,
    number: 'WB 04 F 2217',
    hump: [[-3.6, 1.8, 0.32, '#e8ecee']],
    roof: [0.55, 0.57, 0.58],
    bands: [
      [0.36, 0.98, '#1a4f9c'],
      [2.66, 3.15, '#1a4f9c'],
    ],
    words: [
      ['পশ্চিমবঙ্গ পরিবহন নিগম', 1.0, 0.7, 0.24, '#f4f6f8', 2.7],
      ['A/C', -2.05, 0.7, 0.24, '#f4f6f8', 1],
    ],
    dust: 0.32,
  }),
  electric = makeCityBus({
    ...wbtc,
    number: 'WB 04 H 0951',
    roof: [0.5, 0.55, 0.52],
    bands: [
      [2.66, 3.15, '#e9eeec'],
      [0.98, 1.06, '#e9eeec'],
    ],
    words: [
      ['ELECTRIC', 1.0, 0.7, 0.26, '#eef4ee', 2],
      ['WBTC', -2.05, 0.7, 0.24, '#eef4ee', 1.4],
    ],
    dust: 0.3,
  }),
  own = makeCityBus({
    kind: 'plain',
    length: 10.4,
    boards: ['215 হাওড়া HOWRAH', '44 বাগুইআটি BAGUIATI', '45 বিমানবন্দর AIRPORT', '230 কামারহাটি KAMARHATI'],
    name: 'হাওড়া',
    number: 'WB 11 D 6408',
    roof: [0.32, 0.36, 0.42],
    bands: [
      [0.4, 0.92, '#d9a21c'],
      [0.92, 0.98, '#a3201a'],
      [2.42, 2.62, '#d9a21c'],
    ],
    words: [
      ['হাওড়া  শিয়ালদহ', 0.6, 0.68, 0.24, '#7a1512', 3],
      ['জয় মা কালী', -2.7, 0.68, 0.22, '#7a1512', 1.8],
    ],
    dust: 0.55,
  });

const auto = (colours, words, plate) => () => makeRickshaw({ colours, words, plate });
const GREEN = { body: '#1f7a3a', hood: '#d2a72c', band: '#d2a72c', mask: '#1f7a3a' };

/** What drives in Kolkata. role and share: see src/engine/city/traffic.js. mix: how often each role is seen */
export const VEHICLES = {
  mix: { two: 30, car: 34, rickshaw: 12, taxi: 14, bus: 6, van: 4 },
  types: [
    { role: 'bus', share: 34, make: cooled, paints: ['#eef1f2'] },
    { role: 'bus', share: 22, make: electric, paints: ['#2f7fae'] },
    { role: 'bus', share: 44, make: own, paints: ['#1f4f8f', '#23598f'] },
    { role: 'rickshaw', share: 70, make: auto(GREEN, 'কলকাতা', 'WB 05 7723'), paints: ['#ffffff'] },
    {
      role: 'rickshaw',
      share: 30,
      make: () => makeCycleRickshaw({ hood: '#27496b', seat: '#a8322a' }),
      paints: ['#7c1d1a', '#1f5a3a'],
    },
    // the Ambassador, made in Uttarpara up the river until 2014
    { role: 'taxi', share: 78, make: () => makeCar('classic', { plate: 'WB 04 E 9126', plateColour: '#f2b807' }), paints: ['#e0a411', '#d99c10'] }, // prettier-ignore
    { role: 'taxi', share: 22, make: () => makeCar('sedan', { plate: 'WB 05 A 3370', plateColour: '#f2b807' }), paints: ['#eef0f0'] }, // prettier-ignore
    ...everyday({ plates: ['WB 06 K 4182', 'WB 02 AH 7705', 'WB 12 Z 1346'], van: 'জয় মা তারা' }),
  ],
};
