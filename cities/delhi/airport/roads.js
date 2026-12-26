/* The raised roads to the departures of the three terminals. Metres, z is south */

export const LEVEL = 8, // of the floor in front of the doors of Terminal 3
  LEVEL_1 = 7.5; // and of Terminal 1
const [top, top1] = [LEVEL - 0.06, LEVEL_1 - 0.06]; // a little lower, so the two are never at the same height

const T3_UP = { points: [[-12430, 8654], [-12690, 8584], [-12718, 8576], [-12736, 8566], [-12750, 8552]], width: 21, height: top, ramp: 190, ends: [true, false] }; // prettier-ignore
const T3_DOWN = { points: [[-12908, 8280], [-12906, 8266], [-12894, 8257], [-12877, 8255], [-12759, 8285], [-12640, 8317]], width: 17, height: top, ramp: 160, ends: [false, true] }; // prettier-ignore
const T2_ROAD = { points: [[-12806, 8130], [-12800, 8110], [-12788, 8088], [-12770, 8064], [-12753, 8049], [-12738, 8042], [-12722, 8043], [-12706, 8050], [-12675, 8074], [-12612, 8121], [-12606, 8134], [-12621, 8170], [-12641, 8203], [-12640, 8214], [-12622, 8229]], width: 13, height: 6, ramp: 90 }; // prettier-ignore
const T1_ROAD = { points: [[-9292, 7223], [-9313, 7247], [-9316, 7270], [-9313, 7317], [-9294, 7481], [-9298, 7506], [-9313, 7519], [-9336, 7533], [-9365, 7556], [-9393, 7583], [-9470, 7700], [-9490, 7738], [-9492, 7798], [-9478, 7811]], width: 17, height: top1, ramp: 85 }; // prettier-ignore
export const RAMPS = [T3_UP, T3_DOWN, T2_ROAD, T1_ROAD];
export const BRIDGES = [
  // only what drives on it is lifted by this: its model is part of the terminal
  { points: [[-12748, 8554], [-12910, 8278]], width: 34, height: LEVEL, ends: [false, false], isFloor: true }, // prettier-ignore
  ...RAMPS,
];
