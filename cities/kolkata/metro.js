/* What the trip planner and the drawing of the lines need to know about the metro of Kolkata, besides public/data/kolkata/net.json */
export const METRO = {
  lineNames: { BLUE: 'Blue', GREEN: 'Green', PURPLE: 'Purple', ORANGE: 'Orange', YELLOW: 'Yellow' },
  lineLetters: { BLUE: 'B', GREEN: 'G', PURPLE: 'P', ORANGE: 'O', YELLOW: 'Y' },
  trackLetters: {},
  fronts: { BLUE: ['round', 0], GREEN: ['slanted', 1], PURPLE: ['round', 0], ORANGE: ['round', 0], YELLOW: ['round', 0] },
  high: {},
  quickPicks: ['ESPL', 'HOWR2', 'JAIH'],
  wellKnown: ['ESPL', 'HOWR2', 'JAIH', 'SEAL', 'PARK', 'DAKS', 'KALI', 'SLSV'],
  popular: ['ESPL', 'HOWR2', 'JAIH', 'SEAL', 'PARK', 'DAKS'],
  sample: { from: 'Howrah Station', to: 'Victoria Memorial', text: 'Howrah Station to Victoria Memorial, door to door' },
  middle: { x: 400, z: 1200 },
  named: ['ESPL', 'HOWR2', 'DAKS', 'NOAP', 'JAIH', 'SLSV', 'SEAL', 'MAJE', 'JOKA', 'BELE', 'KAVI32', 'SHAH'],
  namedWhenLarge: ['ESPL', 'HOWR2', 'DAKS', 'NOAP', 'JAIH', 'SLSV', 'SEAL', 'MAJE', 'JOKA', 'BELE', 'KAVI32', 'SHAH', 'PARK', 'KALI', 'DUMD', 'SHYA', 'HEMA', 'BEHA2', 'CITY', 'RABI'], // prettier-ignore
  cardDiscount: { busy: 0, quiet: 0 },
  openNote: '{n} stations are open.',
};
