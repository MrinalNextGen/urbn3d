/* The elevated road from the highway to the doors of Terminal 2, on the fourth floor. Metres, z is south */

export const LEVEL = 12;
const top = LEVEL - 0.06; // a little lower than the floor in front of the doors, so the two are never at the same height

/** Up from the north on the east side, past the doors, and down again on the west side */
const UP = { points: [[681, -4730], [684, -4676], [686, -4526], [686, -4461], [683, -4432], [673, -4410], [648, -4392]], width: 17, height: top, ramp: 190, ends: [true, false] }; // prettier-ignore
const DOWN = { points: [[312, -4392], [286, -4400], [268, -4414], [257, -4440], [254, -4531], [253, -4610], [249, -4660], [247, -4730]], width: 17, height: top, ramp: 190, ends: [false, true] }; // prettier-ignore
/** Back to the start, in front of the garden */
const ACROSS = { points: [[684, -4522], [668, -4509], [645, -4503], [588, -4502], [312, -4499], [283, -4499], [268, -4509], [256, -4524]], width: 10, height: top - 0.06, ends: [false, false] }; // prettier-ignore
export const RAMPS = [UP, DOWN, ACROSS];
export const BRIDGES = [
  // only what drives on it is lifted by this: its model is part of the terminal
  { points: [[304, -4380], [654, -4380]], width: 104, height: LEVEL, ends: [false, false], isFloor: true }, // prettier-ignore
  ...RAMPS,
];
