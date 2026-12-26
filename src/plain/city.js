import { wordsForMadeTimes } from '../i18n/city-words.js';

const SHOPS = ['BAKERY', 'MEDICALS', 'HOTEL', 'SWEETS', 'MOBILES', 'SNACKS', 'STORES', 'TEA'];

/** A city that tools/make_city.py has just made, in English. Whatever is given replaces what is here: see cities/README.md */
export const plainCity = ({ name, words = {}, ...own }) => ({
  name,
  title: `${name.en} in 3D`,
  titleInScript: 'Every line. Every train.',
  languages: [['en', 'English', 'A']],
  script: { family: 'Latin', letter: 'A' },
  words: wordsForMadeTimes({ city: { hi: name.en, ...name }, operator: 'the metro', busOperator: 'the city buses', ...words }),
  busStop: { roof: '#3f6b8f', frame: '#a3a7a8', poster: '#e6dfcf' },
  shops: { font: '"Anek Latin Variable",sans-serif', words: SHOPS.map((word) => [word, word]) },
  credits: [
    'Metro lines, stations and exits: OpenStreetMap. Times and fares are examples, not a timetable.',
    'Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), through Overture Maps Foundation,',
    'including Google Open Buildings (CC BY 4.0) and Microsoft building footprints, under ODbL.',
    'Building heights: World Settlement Footprint 3D by DLR (CC BY 4.0).',
    'Green areas from afar: [Sentinel-2 cloudless](https://s2maps.eu) by EOX IT Services GmbH',
    '(contains modified Copernicus Sentinel data), CC BY 4.0.',
    'Fonts: Anek by Ek Type. 3D: three.js.',
  ],
  ...own,
});
