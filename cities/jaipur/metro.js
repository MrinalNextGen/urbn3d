/* What the trip planner and the drawing of the lines need to know about the metro of Jaipur, besides public/data/jaipur/net.json */
export const METRO = {
  lineNames: { PINK: 'Pink' },
  lineLetters: { PINK: 'P' },
  trackLetters: {},
  fronts: { PINK: ['round', 0] },
  high: {},
  quickPicks: ['BADI', 'RAIL', 'MANA'],
  wellKnown: ['BADI', 'CHOT', 'RAIL', 'SIND', 'MANA', 'CIVI', 'CHAN', 'SHYA'],
  popular: ['BADI', 'CHOT', 'RAIL', 'SIND', 'MANA', 'CIVI'],
  sample: { from: 'Jaipur Junction', to: 'Hawa Mahal', text: 'Jaipur Junction to Hawa Mahal, door to door' },
  middle: { x: 300, z: -600 },
  named: ['MANA', 'SHYA', 'CIVI', 'RAIL', 'SIND', 'BADI'],
  namedWhenLarge: ['MANA', 'NAM', 'VIVE', 'SHYA', 'RAMN', 'CIVI', 'RAIL', 'SIND', 'CHAN', 'CHOT', 'BADI'],
  cardDiscount: { busy: 0.1, quiet: 0.1 },
  openNote: '{n} stations are open.',
};
