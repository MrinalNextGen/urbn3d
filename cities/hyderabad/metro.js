/* What the trip planner and the drawing of the lines need to know about the metro of Hyderabad, besides public/data/hyderabad/net.json */
export const METRO = {
  lineNames: { RED: 'Red', BLUE: 'Blue', GREEN: 'Green' },
  lineLetters: { RED: 'R', BLUE: 'B', GREEN: 'G' },
  trackLetters: {},
  fronts: { RED: ['round', 0], BLUE: ['round', 0], GREEN: ['round', 0] },
  high: {},
  quickPicks: ['HITE', 'SECU', 'AMEE'],
  wellKnown: ['HITE', 'SECU', 'AMEE', 'MBS', 'LBN', 'RAID', 'MIYA', 'BEGU'],
  popular: ['HITE', 'SECU', 'AMEE', 'MBS', 'LBN', 'MIYA'],
  sample: { from: 'Charminar', to: 'Cyber Towers', text: 'Charminar to Cyber Towers, door to door' },
  middle: { x: 600, z: 600 },
  named: ['AMEE', 'MBS', 'PARA', 'MIYA', 'LBN', 'NAGO', 'RAID'],
  namedWhenLarge: ['AMEE', 'MBS', 'PARA', 'MIYA', 'LBN', 'NAGO', 'RAID', 'HITE', 'SECU', 'JHC', 'JBS'],
  cardDiscount: { busy: 0, quiet: 0.1 },
  openNote: '{n} stations are open.',
};
