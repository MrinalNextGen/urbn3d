import { CURTAIN, PIERS } from '../../../src/engine/city/landmark-builder.js';
import { railYard } from '../../../src/engine/city/rail-yard.js';
import { floodlights, stadium } from '../../../src/engine/city/landmark-parts.js';
import { cable, deck } from '../../../src/engine/city/bridge-model.js';

/* What was built since 1950. Outlines from OpenStreetMap; heights and colours after photos on Wikimedia Commons */

const WHITE = [0.6, 0.585, 0.55];

const jawaharlalNehru = {
  ...{ x: 1734, z: 5400, angle: -1.5, room: [340, 300], isClear: true },
  boxes: [
    [0, -118, 230, 34, 30],
    [0, 118, 230, 34, 30],
    [-142, 0, 34, 200, 30],
    [142, 0, 34, 200, 30],
  ],
  make(b) {
    stadium(b, { field: [196, 146], outside: [318, 278], height: 28, seats: [[0.5, 0.14, 0.03], [0.62, 0.6, 0.55], [0.03, 0.2, 0.08]], roof: { colour: [0.86, 0.87, 0.87], reach: 0.62, rise: 12 } }); // prettier-ignore
  },
};
const arunJaitley = {
  ...{ x: 2581, z: -709, angle: 0.1, room: [210, 200], isClear: true },
  boxes: [[-92, 0, 26, 150, 24], [92, 0, 26, 150, 24]], // prettier-ignore
  make(b) {
    stadium(b, { field: [146, 140], outside: [204, 196], height: 22, seats: [[0.03, 0.1, 0.36], [0.5, 0.06, 0.05]], roof: { colour: [0.84, 0.85, 0.86], parts: [[0.04, 0.2], [0.55, 0.72]], reach: 0.6, rise: 8 } }); // prettier-ignore
    floodlights(b, [224, 214], 44);
  },
};
/** The television tower of Pitampura, 235 metres */
const tvTower = {
  ...{ x: -6490, z: -7288, angle: 0, room: [60, 60] },
  boxes: [[0, 0, 14, 14, 190]],
  make(b) {
    const concrete = [0.46, 0.44, 0.41];
    b.round([[18, 0], [18, 8], [17, 8.6], [0, 9]], [0, 0, 0], concrete, { sides: 28, wall: PIERS }); // prettier-ignore
    b.round([[7.6, 0], [5.4, 60], [4.2, 142]], [0, 8, 0], concrete, { sides: 24 }); // prettier-ignore
    b.round([[4.2, 0], [12, 7], [14, 9], [14, 12], [11, 13]], [0, 144, 0], concrete, { sides: 32 }); // prettier-ignore
    b.round([[12.4, 0], [12.4, 5]], [0, 157, 0], [0.05, 0.07, 0.09], { sides: 32, wall: CURTAIN, windows: 40 }); // prettier-ignore
    b.round([[13, 0], [13, 1.4], [8, 3], [3, 8], [2.4, 26]], [0, 162, 0], concrete, { sides: 28 }); // prettier-ignore
    for (let i = 0; i < 4; i++) b.round([[1.6 - i * 0.35, 0], [1.4 - i * 0.35, 12]], [0, 187 + i * 12, 0], i % 2 ? WHITE : [0.45, 0.04, 0.03], { sides: 8 }); // prettier-ignore
  },
};
const civicCentre = {
  ...{ x: 1115, z: -1047, angle: 0.05, room: [130, 90] },
  boxes: [
    [-22, 0, 40, 34, 101],
    [26, 0, 40, 34, 78],
  ],
  make(b) {
    const stone = [0.5, 0.42, 0.33];
    b.box([116, 12, 70], [0, 0, 0], stone, { wall: PIERS, bay: 5, storey: 6 });
    b.box([42, 89, 34], [-22, 12, 0], stone, { wall: PIERS, bay: 3.4, storey: 3.9 });
    b.box([36, 5, 28], [-22, 101, 0], stone);
    b.box([42, 66, 34], [26, 12, 0], stone, { wall: PIERS, bay: 3.4, storey: 3.9 });
    b.box([8, 80, 26], [2, 12, 0], [0.05, 0.075, 0.09], { wall: CURTAIN, bay: 3, storey: 3.9 });
  },
};
/** Over the Yamuna: one leaning mast, 154 metres high. Its road is lifted: see src/engine/city/bridges.js */
export const SIGNATURE_BRIDGE = {
  points: [[1325, -8302], [1560, -8226], [1800, -8147], [2010, -8077], [2225, -8003]], // prettier-ignore
  width: 34,
  height: 11,
  ramp: 130,
};
const signatureBridge = {
  ...{ x: 0, z: 0 },
  make(b) {
    const steel = [0.62, 0.52, 0.33],
      rows = deck(b, SIGNATURE_BRIDGE, { thick: 2.6, gap: 4, pier: { every: 46, width: 3 } }),
      foot = rows[Math.round(0.3 * (rows.length - 1))],
      { x, z, sideX, sideZ, y } = foot,
      [wayX, wayZ] = [sideZ, -sideX];
    b.moveTo(x, z, Math.atan2(wayZ, wayX));
    // two legs that bend inwards and meet at the top
    const spine = [
      [0, 0, 19],
      [-10, 38, 12],
      [-21, 84, 5],
      [-26, 112, 4],
    ]; // [along, up, aside] // prettier-ignore
    for (const side of [-1, 1])
      for (let i = 1; i < spine.length; i++) {
        const [[ax, ay, az], [bx, by, bz]] = [spine[i - 1], spine[i]],
          wide = (n) => 4.6 - n * 0.4;
        const ring = (px, py, pz, half) => [[px - half, py, pz * side - 2.2], [px + half, py, pz * side - 2.2], [px + half, py, pz * side + 2.2], [px - half, py, pz * side + 2.2]]; // prettier-ignore
        const [low, high] = [ring(ax, ay, az, wide(i - 1)), ring(bx, by, bz, wide(i))];
        for (let k = 0; k < 4; k++) b.quad([low[(k + 1) % 4], low[k], high[k], high[(k + 1) % 4]], steel);
      }
    // the glass head
    const head = (px, py, along, across) => [[px - along, py, -across], [px + along, py, -across], [px + along, py, across], [px - along, py, across]]; // prettier-ignore
    const [low, high] = [head(-26, 110, 5, 6.4), head(-20, 154, 7, 6)];
    for (let k = 0; k < 4; k++) b.quad([low[(k + 1) % 4], low[k], high[k], high[(k + 1) % 4]], [0.12, 0.16, 0.18], { wall: CURTAIN, across: 5, up: 11 }); // prettier-ignore
    b.quad([high[0], high[3], high[2], high[1]], steel);
    b.moveTo(0, 0);
    const top = (up, share) => [x + wayX * (-25 + share * 4), up, z + wayZ * (-25 + share * 4)];
    for (let i = 1; i <= 15; i++)
      for (const side of [-1, 1]) {
        const out = 22 + i * 15.2;
        cable(b, top(96 + i * 3.4, i / 15), [x + wayX * out + sideX * side * 16, y + 1, z + wayZ * out + sideZ * side * 16], [0.78, 0.77, 0.74], 0.2); // prettier-ignore
      }
    for (let i = 0; i < 4; i++)
      for (const side of [-1, 1]) {
        const back = 100 + i * 9;
        cable(b, top(116 + i * 9, 0.4), [x - wayX * back + sideX * side * 15, y + 0.6, z - wayZ * back + sideZ * side * 15], [0.78, 0.77, 0.74], 0.4); // prettier-ignore
      }
  },
};
// lawns and squares where the map has small houses that are not there
const open = (x, z, angle, wide, deep) => ({ x, z, angle, room: [wide, deep], boxes: [], make() {} });

/** New Delhi station. Its platforms lie as the shelters on OpenStreetMap */
const newDelhiStation = railYard({
  ...{ x: 378, z: -1144, angle: 1.43, long: 480, platforms: 7, beyond: 95 },
  trains: [[1, -20, 18], [4, 40, 16], [7, -60, 14], [10, 10, 20], [12, 70, 12]], // prettier-ignore
  bridges: [-120, 95],
});

export const MODERN = [
  newDelhiStation,
  open(1734, 5400, 0, 430, 400),
  jawaharlalNehru,
  arunJaitley,
  tvTower,
  civicCentre,
  signatureBridge,
];
