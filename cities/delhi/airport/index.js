import { makeMast, sheet } from '../../../src/engine/city/airport-parts.js';
import { deck } from '../../../src/engine/city/bridge-model.js';
import { COFFERS, CURTAIN, GLOW } from '../../../src/engine/city/landmark-builder.js';
import { strut } from '../../../src/engine/city/landmark-parts.js';
import { PLANES } from './map.js';
import { BRIDGES, RAMPS } from './roads.js';
import { makeTerminals1And2 } from './terminal-1.js';
import { makeTerminal3 } from './terminal-3.js';

/** Indira Gandhi International Airport: its three terminals, in metres of the map, and the two control towers */
export { BRIDGES as AIRPORT_ROADS };

const CONCRETE = [0.44, 0.43, 0.4],
  CREAM = [0.66, 0.61, 0.5],
  GLASS = [0.05, 0.1, 0.12],
  STEEL = [0.5, 0.51, 0.52],
  BRICK = [0.4, 0.16, 0.09];
/** A square with soft corners at a height */
const square = (x, z, size, y, turn = 0.35) =>
  Array.from({ length: 32 }, (_, i) => {
    const angle = (i / 32) * 2 * Math.PI,
      [c, s] = [Math.cos(angle), Math.sin(angle)],
      radius = size / (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** 0.2;
    return [x + radius * Math.cos(angle + turn), y, z - radius * Math.sin(angle + turn)];
  });
/** The new one of 2019: 102 metres, with scales on two sides of its shaft and a crown of glass. By HOK */
const makeControlTower = (b, x, z) => {
  b.box([58, 11, 34], [x - 26, 0, z + 22], BRICK, { wall: CURTAIN, bay: 4, storey: 3.7 });
  sheet(b, [square(x, z, 5.4, 0), square(x, z, 5, 40), square(x, z, 4.9, 74)], CONCRETE, { isRing: true });
  for (const side of [0, 1]) {
    const turn = 0.35 + side * Math.PI;
    const row = (y, size) =>
      Array.from({ length: 9 }, (_, i) => {
        const angle = turn + (i / 8 - 0.5) * 2.1;
        return [x + size * Math.cos(angle), y, z - size * Math.sin(angle)];
      });
    const rows = [0, 12, 24, 36, 48, 60, 72, 78].map((y, i) => row(y, i == 7 ? 6 : 6.4));
    sheet(b, rows, CREAM, { wall: COFFERS, uvs: (j, i) => [i / 2, j * 1.5] });
  }
  for (let y = 6; y < 72; y += 5.5) b.box([12.4, 0.5, 3], [x, y, z], STEEL);
  sheet(b, [square(x, z, 4.9, 74), square(x, z, 7, 80), square(x, z, 9.2, 91)], GLASS, { wall: GLOW, isRing: true, uvs: (j, i) => [i, j * 2] }); // prettier-ignore
  sheet(b, [square(x, z, 9.7, 91), square(x, z, 9.9, 92.2), square(x, z, 8.4, 92.4)], CONCRETE, { isRing: true });
  sheet(b, [square(x, z, 7.6, 92.2), square(x, z, 8.8, 96.6)], GLASS, { wall: GLOW, isRing: true, uvs: (j, i) => [i, j] });
  sheet(b, [square(x, z, 9.3, 96.6), square(x, z, 9.3, 97.6), square(x, z, 0.1, 98.4)], CONCRETE, { isRing: true });
  strut(b, [x, 98, z], [x, 102, z], 0.16, 0.06, STEEL, 5);
};
/** And the older one, in rings of red and white */
const makeOldTower = (b, x, z) => {
  b.round([[4.4, 0], [3.8, 38]], [x, 0, z], CONCRETE, { sides: 18 }); // prettier-ignore
  [[7, 38], [7.4, 42.5], [7.8, 47]].forEach(([size, y], i) => {
    b.round([[size - 1, 0], [size, 0.6], [size, 1.8]], [x, y, z], i % 2 ? CREAM : BRICK, { sides: 18 }); // prettier-ignore
    b.round([[size - 0.6, 1.8], [size - 0.2, 4.5]], [x, y, z], GLASS, { sides: 18, wall: GLOW }); // prettier-ignore
  }); // prettier-ignore
  b.round([[7.9, 0], [7.9, 0.9], [2, 2], [0, 2.1]], [x, 51.5, z], BRICK, { sides: 18 }); // prettier-ignore
  strut(b, [x, 53, z], [x, 60, z], 0.3, 0.1, BRICK, 5);
};
const MASTS = [
  [-13320, 7760], [-13200, 7980], [-13130, 8130], [-13180, 8260], [-13320, 8350], [-13480, 8440], [-13390, 8640], [-13230, 8560],
  [-13120, 8650], [-13260, 8760], [-13130, 8930], [-12990, 8870], [-12860, 8800], [-12700, 8850], [-12620, 8990], [-12530, 9100], [-12400, 8960], [-12490, 8790],
  [-13060, 7780], [-12980, 7900], [-12690, 7900], [-12580, 7870], [-12470, 7930], [-12455, 8080],
  [-10010, 7240], [-9880, 7270], [-9750, 7300], [-9640, 7330], [-10010, 7430], [-9880, 7460], [-9750, 7490], [-9660, 7540], [-10170, 7240], [-10200, 7400], [-10460, 7180], [-10500, 7380],
]; // prettier-ignore
const makeGrounds = (b) => {
  makeControlTower(b, -12156, 8351);
  makeOldTower(b, -11974, 8122);
  for (const [x, z] of MASTS) makeMast(b, x, z);
  for (const ramp of RAMPS) deck(b, ramp, { colour: [0.46, 0.45, 0.42], thick: 1.5, pier: { every: 30, width: 2 } });
};

/** Their shadows on the ground are those of boxes. from and to: the ends of the middle of a long hall */
const along = ([ax, az], [bx, bz], wide, height) => [(ax + bx) / 2, (az + bz) / 2, Math.hypot(bx - ax, bz - az), wide, Math.atan2(bz - az, bx - ax), height]; // prettier-ignore
export const AIRPORT_BOXES = [
  [-12959, 8493, 313, 262, Math.atan2(270, 158), 21],
  along([-13495, 8584], [-13040, 8322], 46, 14),
  along([-13035, 8330], [-13010, 8090], 44, 14),
  along([-13015, 8088], [-13247, 7674], 44, 14),
  along([-13280, 8900], [-12850, 8676], 46, 14),
  along([-12870, 8670], [-12625, 8738], 44, 14),
  along([-12620, 8735], [-12392, 9138], 44, 14),
  along([-12650, 8492], [-12480, 8538], 100, 17),
  [-12630, 8005, 170, 70, Math.atan2(-88, 196), 14],
  [-12580, 8060, 60, 110, 0.12, 14],
  along([-9429, 7262], [-9407, 7480], 104, 22),
  along([-9400, 7500], [-9520, 7665], 120, 22),
  along([-9480, 7440], [-9640, 7410], 70, 22),
  along([-9620, 7414], [-10035, 7313], 48, 22),
];
/** Houses of the map whose middle lies outside their own walls: both piers and the way to the station, and one beside the southern pier */
export const AIRPORT_ROOMS = [[-13246, 8139], [-12834, 8899], [-12705, 8445], [-12662, 8677]].map(([x, z]) => [x - 5, x + 5, z - 5, z + 5]); // prettier-ignore
export const AIRPORT_ROOFS = [along([-12750, 8552], [-12910, 8280], 42, 25)];
export const AIRPORT = {
  buildings: [makeTerminal3, makeTerminals1And2, makeGrounds],
  planes: PLANES,
  lamps: MASTS.map(([x, z]) => [x, 25, z]),
};
