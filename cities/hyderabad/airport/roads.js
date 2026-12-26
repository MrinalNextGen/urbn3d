/* The raised road to the departures, under the canopy. Metres, z is south */

export const LEVEL = 7.5;
/** The floor in front of the doors: [west, east, north, south] */
export const FORECOURT = [-3412, -3086, 20244, 20327];

const top = LEVEL - 0.06, // a little lower than the forecourt, so the two are never at the same height
  UP = { points: [[-2909, 20172], [-2917, 20188], [-2930, 20200], [-2985, 20221], [-3040, 20243], [-3088, 20264]], width: 17, height: top, ramp: 165, ends: [true, false] }, // prettier-ignore
  DOWN = { points: [[-3410, 20272], [-3440, 20262], [-3573, 20215], [-3590, 20203], [-3602, 20185], [-3604, 20160]], width: 17, height: top, ramp: 165, ends: [false, true] }; // prettier-ignore
const [west, east, north] = FORECOURT;
export const RAMPS = [UP, DOWN];
export const BRIDGES = [
  // only what drives on it is lifted by this: its model is part of the terminal
  { points: [[east, north + 30], [west, north + 30]], width: 44, height: LEVEL, ends: [false, false], isFloor: true }, // prettier-ignore
  ...RAMPS,
];
