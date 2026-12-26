import { besideRoad, block, oval, ring } from '../../src/engine/city/outlines.js';

/* What is on the ground around the landmarks. Metres, z is south */
const PATH = 0.049, // Kartavya Path runs from India Gate up to Raisina Hill, almost due west
  HUMAYUN = [3319, 4235],
  LOTUS = [4100, 8660],
  FORT = 0.05;
/** The four sides of a square around its middle */
const cross = ([x, z], away, wide, long, angle = 0) =>
  [0, 1, 2, 3].map((side) => {
    const turn = angle + (side * Math.PI) / 2;
    return block(x - Math.sin(turn) * away, z + Math.cos(turn) * away, wide, long, turn);
  });

/** Along the axis of Bharat Mandapam, from the middle of the building to its gardens in the south-west */
const mandapam = (aside, ahead, wide, long) => block(2515 + aside * 0.811 - ahead * 0.585, 1335 + aside * 0.585 + ahead * 0.811, wide, long, 0.625); // prettier-ignore

const GATE_TAXIS = besideRoad('taxi', 1279, 1760.8, -0.471, 8.6, 12, 2.8),
  FORT_AUTOS = besideRoad('rickshaw', 1960.4, -2634, 1.7 + Math.PI, 7.4, 16, 2.1, 3.8);

export const AREAS = [
  GATE_TAXIS.ground,
  FORT_AUTOS.ground,
  // the wide lawns on both sides of Kartavya Path, walks of red gravel between them
  { kind: 'lawn', points: block(130, 1930, 1980, 105, PATH) },
  { kind: 'lawn', points: block(120, 2075, 1980, 105, PATH) },
  { kind: 'paving', points: block(140, 1984, 1960, 12, PATH) },
  { kind: 'paving', points: block(140, 2021, 1960, 12, PATH) },
  { kind: 'lawn', points: oval(1251, 2058, 240) },
  { kind: 'paving', points: oval(1251, 2058, 148) },
  { kind: 'lawn', points: oval(1420, 2066, 190, 260) },
  { kind: 'paving', points: block(1330, 2062, 120, 26, PATH) },
  { kind: 'paving', points: block(1372, 2064, 60, 60, PATH) },
  // the forecourt of the President and the square between the ministries
  { kind: 'sand', points: block(-1530, 1905, 150, 176, 0.05) },
  { kind: 'lawn', points: block(-1506, 1842, 150, 48, PATH), hasKerb: true },
  { kind: 'lawn', points: block(-1512, 1972, 150, 48, PATH), hasKerb: true },
  { kind: 'paving', points: block(-1067, 1933, 300, 74, PATH) },
  { kind: 'paving', points: block(-1056, 1862, 74, 50, 0.04) },
  { kind: 'paving', points: block(-1066, 2004, 74, 44, 0.04) },
  { kind: 'lawn', points: oval(-831, 1588, 224) },
  { kind: 'paving', points: oval(-831, 1588, 190) },
  { kind: 'paving', points: block(-661, 1602, 150, 160, 0.04) },
  { kind: 'lawn', points: block(2220, 1070, 170, 40, 0.05) },
  // the blocks of shops stand on paving; Central Park with its round walks
  { kind: 'paving', points: oval(293, -143, 640, 640, 60) },
  { kind: 'asphalt', points: oval(293, -143, 412, 412, 60) },
  { kind: 'paving', points: oval(293, -143, 362, 362, 60) },
  { kind: 'asphalt', points: oval(293, -143, 320, 320, 60) },
  { kind: 'lawn', points: oval(293, -143, 262, 262, 48), hasKerb: true },
  { kind: 'paving', points: oval(293, -143, 188, 188, 40) },
  { kind: 'lawn', points: oval(293, -143, 172, 172, 40), hasKerb: true },
  ...[0.4, 1.45, 2.5, 3.55, 4.6, 5.65].map((turn) => ({ kind: 'paving', points: block(293 + Math.cos(turn) * 78, -143 + Math.sin(turn) * 78, 84, 5, turn) })), // prettier-ignore
  { kind: 'paving', points: oval(293, -143, 82) },
  { kind: 'flowers', points: oval(293, -143, 34), hasKerb: true },
  // before the Red Fort: the square where the Prime Minister speaks, lawns, and the dry moat along the wall
  { kind: 'lawn', points: block(2040, -2600, 130, 560, 0.05) },
  { kind: 'paving', points: block(2066, -2706, 54, 160, FORT) },
  { kind: 'paving', points: block(1990, -2703, 110, 26, FORT) },
  { kind: 'earth', points: block(2119, -2520, 20, 280, -0.065) },
  { kind: 'earth', points: block(2135, -2890, 20, 290, -0.075) },
  { kind: 'paving', points: block(2118, -2706, 54, 78, FORT) },
  // inside: the avenue from the gate to the hall of the people, and the Life-giving Garden with its canals
  { kind: 'paving', points: block(2320, -2700, 90, 26, FORT) },
  { kind: 'paving', points: block(2436, -2690, 130, 13, FORT) },
  { kind: 'lawn', points: block(2436, -2728, 104, 56, FORT) },
  { kind: 'lawn', points: block(2436, -2652, 104, 56, FORT) },
  { kind: 'lawn', points: block(2568, -2684, 72, 130, FORT) },
  { kind: 'paving', points: block(2622, -2690, 40, 290, FORT) },
  { kind: 'lawn', points: block(2566, -2912, 116, 178, FORT), hasKerb: true },
  { kind: 'paving', points: block(2566, -2912, 9, 176, FORT) },
  { kind: 'paving', points: block(2566, -2912, 114, 9, FORT) },
  { kind: 'paving', points: block(2566, -2912, 64, 64, FORT) },
  // around the mosque people sell and pray
  { kind: 'paving', points: block(1650, -2127, 184, 152, -0.03) },
  { kind: 'lawn', points: block(1732, -2089, 60, 44, -0.03), hasKerb: true },
  { kind: 'lawn', points: block(1732, -2167, 60, 44, -0.03), hasKerb: true },
  // Char Bagh: a garden in four parts, and four again
  { kind: 'lawn', points: block(3322, 4256, 344, 372) },
  { kind: 'paving', points: block(...HUMAYUN, 122, 122, -0.02) },
  ...[-112, -58, 3, 59, 117].flatMap((away) => [
    { kind: 'paving', points: block(3319 + away, 4256, 7, 368, 0) },
    { kind: 'paving', points: block(3322, 4235 + away, 342, 7, 0) },
  ]),
  { kind: 'paving', points: block(3220, 4245, 150, 12, -0.02) },
  { kind: 'lawn', points: block(-596, 4684, 280, 280, -0.05) },
  ...cross([-596, 4684], 84, 20, 116, -0.05).map((points) => ({ kind: 'paving', points })),
  { kind: 'paving', points: block(-596, 4684, 76, 76, -0.05) },
  { kind: 'lawn', points: oval(...LOTUS, 338, 338, 40) },
  { kind: 'paving', points: oval(...LOTUS, 150, 150, 40) },
  { kind: 'paving', points: block(4100, 8780, 14, 110) },
  { kind: 'lawn', points: block(-3056, 11862, 246, 250) },
  { kind: 'paving', points: block(-3082, 11832, 62, 66, 0.1) },
  { kind: 'paving', points: block(-3050, 11872, 50, 62) },
  { kind: 'paving', points: block(-3010, 11915, 90, 9, 0.3) },
  { kind: 'lawn', points: block(5930, 2104, 320, 320, 1.045) },
  { kind: 'paving', points: block(5930, 2104, 236, 212, 1.045) },
  { kind: 'paving', points: block(5815, 2170, 90, 34, -0.526) },
  { kind: 'paving', points: block(-770, 550, 160, 150, 0.57) },
  // Pragati Maidan: paving around the halls, lawns and pools before the convention centre
  { kind: 'paving', points: [[2392, 1215], [2640, 1215], [2770, 1385], [2830, 1600], [2790, 1720], [2520, 1700], [2470, 1610], [2384, 1545]] }, // prettier-ignore
  ...[-1, 1].flatMap((side) => [
    { kind: 'lawn', points: mandapam(side * 37, 114, 40, 44), hasKerb: true },
    { kind: 'lawn', points: mandapam(side * 37, 162, 40, 40), hasKerb: true },
    { kind: 'lawn', points: mandapam(side * 98, 60, 30, 90), hasKerb: true },
  ]),
  { kind: 'lawn', points: block(2620, 1600, 170, 90, 0.5), hasKerb: true },
  { kind: 'water', points: mandapam(0, 104, 20, 26), hasKerb: true },
  { kind: 'water', points: mandapam(0, 133, 15, 24), hasKerb: true },
  { kind: 'water', points: mandapam(0, 160, 11, 22), hasKerb: true },
  { kind: 'water', points: [[2402, 1622], [2379, 1634], [2366, 1654], [2371, 1701], [2363, 1734], [2373, 1740], [2393, 1707], [2411, 1690], [2448, 1682], [2465, 1652], [2425, 1625]], hasKerb: true }, // prettier-ignore
];
export const PARKED = [
  ...GATE_TAXIS.vehicles,
  ...FORT_AUTOS.vehicles,
  ...ring('car', 293, -143, 137, 16, 6, 0.45), // outside the inner circle of Connaught Place
];
