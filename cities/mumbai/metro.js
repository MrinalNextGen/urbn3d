/* What the trip planner and the drawing of the lines need to know about the metro of Mumbai, besides public/data/mumbai/net.json */
export const METRO = {
  lineNames: { BLUE: 'Line 1', YELLOW: 'Line 2A', YELLOW2: 'Line 2B', RED: 'Lines 7 and 9', AQUA: 'Line 3' },
  lineLetters: { BLUE: '1', YELLOW: '2A', YELLOW2: '2B', RED: '7', AQUA: '3' },
  trackLetters: {},
  fronts: { BLUE: ['round', 0], YELLOW: ['slanted', 0], YELLOW2: ['slanted', 0], RED: ['slanted', 0], AQUA: ['slanted', 1] },
  high: {},
  quickPicks: ['CSMT', 'BKC', 'AIRP2'],
  wellKnown: ['CSMT', 'BKC', 'AIRP2', 'DADA', 'CHUR', 'WORL', 'GHAT', 'ANDH2'],
  popular: ['CSMT', 'BKC', 'AIRP2', 'DADA', 'GHAT', 'ANDH2'],
  sample: { from: 'Gateway of India', to: 'Juhu Beach', text: 'Gateway of India to Juhu Beach, door to door' },
  middle: { x: 600, z: -2600 },
  named: ['CSMT', 'BKC', 'VERS', 'GHAT', 'DAHI', 'KASH', 'CUFF'],
  namedWhenLarge: ['CSMT', 'BKC', 'VERS', 'GHAT', 'DAHI', 'KASH', 'CUFF', 'AIRP2', 'DADA', 'WORL', 'MAND'],
  cardDiscount: { busy: 0, quiet: 0.05 },
  openNote: '{n} stations are open.',
};
