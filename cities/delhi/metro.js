/* What the trip planner and the drawing of the lines need to know about the metro of Delhi, besides public/data/delhi/net.json */
export const METRO = {
  // prettier-ignore
  lineNames: {
    RED: 'Red', YELLOW: 'Yellow', BLUE: 'Blue', BLUE2: 'Blue branch', GREEN: 'Green', GREEN2: 'Green branch', VIOLET: 'Violet',
    ORANGE: 'Airport Express', PINK: 'Pink', MAGENTA: 'Magenta', MAGENTA2: 'Magenta, north', GREY: 'Grey', AQUA: 'Aqua (Noida)', RAPID: 'Rapid Metro',
  },
  // prettier-ignore
  lineLetters: {
    RED: '1', YELLOW: '2', BLUE: '3', BLUE2: '4', GREEN: '5', GREEN2: '5', VIOLET: '6', PINK: '7', MAGENTA: '8', MAGENTA2: '8', GREY: '9',
    ORANGE: 'A', AQUA: 'N', RAPID: 'R',
  },
  trackLetters: {},
  // prettier-ignore
  fronts: {
    RED: ['round', 0], YELLOW: ['round', 0], BLUE: ['round', 0], BLUE2: ['round', 0], GREEN: ['round', 0], GREEN2: ['round', 0], VIOLET: ['round', 0],
    PINK: ['slanted', 1], MAGENTA: ['slanted', 1], MAGENTA2: ['slanted', 1], GREY: ['round', 0], ORANGE: ['slanted', 0], AQUA: ['slanted', 0], RAPID: ['slanted', 0],
  },
  high: {},
  quickPicks: ['RAJI', 'NEWD', 'IGIA'],
  wellKnown: ['RAJI', 'NEWD', 'IGIA', 'KASH', 'HAUZ', 'CHAN', 'NS232', 'MGR'],
  popular: ['RAJI', 'NEWD', 'IGIA', 'KASH', 'HAUZ', 'CHAN'],
  sample: { from: 'Red Fort', to: 'Qutub Minar', text: 'Red Fort to Qutub Minar, door to door' },
  middle: { x: 600, z: 1200 },
  named: ['RAJI', 'KASH', 'NEWD', 'HAUZ', 'IGIA', 'DS2', 'BOTA'],
  namedWhenLarge: [
    'RAJI',
    'KASH',
    'NEWD',
    'HAUZ',
    'IGIA',
    'DS2',
    'BOTA',
    'RITH',
    'SAMA',
    'VAIS',
    'MCCG',
    'RNS',
    'CHAN',
    'CENT',
    'NEC',
  ],
  cardDiscount: { busy: 0.1, quiet: 0.2 },
  openNote: '{n} stations are open.',
};
