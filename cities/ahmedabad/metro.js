/* What the trip planner and the drawing of the lines need to know about the metro of Ahmedabad, besides public/data/ahmedabad/net.json */
export const METRO = {
  lineNames: { BLUE: 'Blue', RED: 'Red', YELLOW: 'Yellow', VIOLET: 'Violet' },
  lineLetters: { BLUE: 'B', RED: 'R', YELLOW: 'Y', VIOLET: 'V' },
  trackLetters: {},
  fronts: { BLUE: ['slanted', 1], RED: ['slanted', 1], YELLOW: ['slanted', 1], VIOLET: ['slanted', 1] },
  high: {},
  quickPicks: ['OHC', 'KRS', 'MOTE'],
  wellKnown: ['OHC', 'KRS', 'MOTE', 'MAHA', 'GIFT', 'THAL2', 'APMC', 'VAST'],
  popular: ['OHC', 'KRS', 'MOTE', 'THAL', 'PALD', 'MAHA'],
  sample: {
    from: 'Kalupur Railway Station',
    to: 'Narendra Modi Stadium',
    text: 'Kalupur Station to Narendra Modi Stadium, door to door',
  },
  middle: { x: 1500, z: -3000 },
  named: ['OHC', 'KRS', 'MOTE', 'APMC', 'VAST', 'THAL2', 'MAHA', 'GIFT', 'KOTE', 'GNLU', 'SACH'],
  namedWhenLarge: ['OHC', 'KRS', 'MOTE', 'APMC', 'VAST', 'THAL2', 'MAHA', 'GIFT', 'KOTE', 'GNLU', 'SACH', 'SABA', 'PALD', 'GURU', 'INFO', 'KOBA2', 'APPA', 'AKSH'], // prettier-ignore
  cardDiscount: { busy: 0.1, quiet: 0.1 },
  openNote: '{n} stations are open.',
};
