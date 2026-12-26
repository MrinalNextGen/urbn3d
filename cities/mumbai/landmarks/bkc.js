import { grown, level, rim, sheet } from '../../../src/engine/city/airport-parts.js';
import { CURTAIN, HALL, METAL, PIERS } from '../../../src/engine/city/landmark-builder.js';
import { oval, rectangle, strut } from '../../../src/engine/city/landmark-parts.js';
import { office, officeBlocks } from '../../../src/engine/city/offices.js';
import OFFICES from '../offices.json';

/* Bandra Kurla Complex: banks, the diamond exchange, halls. Outlines from OpenStreetMap, looks after photos on Wikimedia Commons */

const GRANITE = [0.3, 0.292, 0.28],
  BLUE = [0.03, 0.085, 0.2],
  SILVER = [0.42, 0.43, 0.44],
  WHITE = [0.47, 0.46, 0.44];
const at = (outline, x, z) => outline.map(([px, pz]) => [px + x, pz + z]);

/** A drum of blue glass that rises out of stepped granite */
const financialCentre = (b, outline, high) => {
  b.walls(outline, 0, 20, GRANITE, { wall: PIERS, bay: 3.2, storey: 20 }, [0.32, 0.31, 0.29]);
  rim(b, outline, 19.4, [[0, 0], [0.7, 0.1], [0.7, 1.4], [0, 1.6]], GRANITE); // prettier-ignore
  const drum = oval(76, 52, 56);
  b.walls(drum, 18, high - 18, BLUE, { wall: CURTAIN, bay: 1.8, storey: 3.6 }, false);
  rim(b, drum, high - 2.4, [[0, 0], [0.9, 0.2], [1.4, 2.4], [0.6, 3.2], [-1.6, 3.2]], SILVER); // prettier-ignore
  level(b, grown(drum, -1), high + 0.6, [0.4, 0.4, 0.39]);
  b.box([20, 3.6, 12], [0, high + 0.6, 0], SILVER);
  for (const side of [-1, 1]) {
    // corner blocks with small windows, and steps of a window grid between them
    b.box([24, 15, 20], [side * 32, 20, 20], GRANITE, { wall: PIERS, bay: 3, storey: 15 }, [0.32, 0.31, 0.29]);
    b.box([20, 11, 18], [side * 34, 20, -20], GRANITE, { wall: PIERS, bay: 3, storey: 15 }, [0.32, 0.31, 0.29]);
    for (let i = 0; i < 4; i++) {
      const step = [34 - i * 8, 3.4, 5];
      b.box(step, [0, 20 + i * 3.4, side * (26.6 - i * 0.25)], BLUE, { wall: CURTAIN, bay: 2.8, storey: 3.4 });
      b.box([step[0] + 0.8, 0.7, 5.8], [0, 23 + i * 3.4, side * (26.6 - i * 0.25)], WHITE);
    } // prettier-ignore
  }
};
/** Two blocks of blue glass, a slab beside them, and a bridge that hangs between */
const bankTowers = (b, outline, high) => {
  const glass = { wall: CURTAIN, bay: 1.7, storey: 3.7 },
    grid = (block, top) => {
      b.walls(block, 5, top - 5, BLUE, glass, [0.34, 0.35, 0.36]);
      rim(b, block, top - 0.5, [[0, 0], [0.5, 0.1], [0.5, 1.4], [-0.4, 1.4], [-0.4, 0.5]], SILVER); // prettier-ignore
    };
  b.walls(outline, 0, 5, [0.2, 0.19, 0.17], { wall: HALL, bay: 5, storey: 5 }, [0.38, 0.37, 0.35]);
  grid(at(rectangle(34, 44), -37, 2), high - 6);
  grid(at(rectangle(14, 50), -12.6, 0), high + 6);
  // the right block, its front is a bow
  grid([[20, -21], [54, -17], [57, 0], [54, 17], [20, 23]], high - 9); // prettier-ignore
  for (const up of [16, 27]) rim(b, at(rectangle(34, 44), -37, 2), up, [[0, 0], [0.4, 0], [0.4, 0.8], [0, 0.8]], SILVER); // prettier-ignore
  const bow = (i) => 27 + 5 * (2 * (i / 10) - 1) ** 2;
  for (let i = 0; i < 10; i++) {
    const [a, c] = [i, i + 1].map((k) => -5.6 + (k / 10) * 25.6);
    for (const [z, isFront] of [
      [12, true],
      [-12, false],
    ]) {
      // prettier-ignore
      const pane = [[a, bow(i), z], [c, bow(i + 1), z], [c, 38, z], [a, 38, z]]; // prettier-ignore
      b.quad(isFront ? pane : [pane[1], pane[0], pane[3], pane[2]], BLUE, { ...glass, across: 1.4, up: 3 });
      strut(b, [a, bow(i), z], [c, bow(i + 1), z], 0.5, 0.5, SILVER, 6);
    }
    b.quad(
      [
        [c, bow(i + 1), -12],
        [c, bow(i + 1), 12],
        [a, bow(i), 12],
        [a, bow(i), -12],
      ],
      SILVER,
    );
  }
  b.box([25.6, 1.2, 25], [7.2, 38, 0], SILVER);
};
/** Slabs around yards, ribbons of windows, dark cores with the stairs */
const diamondBourse = (b, outline, high) => {
  office(b, outline, high, 'ribbon', { lobby: 5 });
  outline.forEach(([x, z], i) => {
    if (i % 7 == 3)
      b.box([9, high + 6, 9], [x * 0.93, 0, z * 0.93], [0.17, 0.175, 0.185], { wall: PIERS, bay: 4.5, storey: 3.9 });
  });
};
/** A tower with a great egg of glass in its front */
const capital = (b, outline, high) => {
  office(b, outline, high, 'silver', { seed: 5 });
  const [wide, tall, deep, y, z] = [27, 23, 12, 34, 20];
  const rows = Array.from({ length: 11 }, (_, j) => {
    const lat = ((j / 10) * 2 - 1) * 1.5;
    return Array.from({ length: 28 }, (_, i) => {
      const turn = (-i / 28) * 2 * Math.PI;
      return [6 + Math.cos(turn) * Math.cos(lat) * wide, y + Math.sin(lat) * tall, z + Math.sin(turn) * Math.cos(lat) * deep];
    });
  });
  sheet(b, rows, [0.1, 0.15, 0.18], { wall: CURTAIN, isRing: true, uvs: (j, i) => [i * 1.5, j * 1.5] });
  // the white frame around it
  for (let i = 0; i < 28; i++) {
    const p = (k) => [6 + Math.cos((k / 28) * 6.2832) * (wide + 0.6), y + Math.sin((k / 28) * 6.2832) * (tall + 0.6), 22];
    strut(b, p(i), p(i + 1), 1, 1, WHITE, 6);
  }
};
/** A low hall in white lattice, and the theatre with its folded front */
const conventionCentre = (b, outline, high) => {
  b.walls(outline, 0, 7, [0.3, 0.27, 0.22], { wall: HALL, bay: 6, storey: 7 }, false);
  b.walls(grown(outline, 1.2), 7, high - 7, WHITE, { wall: PIERS, bay: 4, storey: high }, false);
  rim(b, outline, 6.4, [[0, 0], [5, 0.3], [5, 1], [0, 1.2]], WHITE); // prettier-ignore
  rim(b, grown(outline, 1.2), high - 0.6, [[0, 0], [1, 0], [1, 1.8], [-0.6, 1.8]], SILVER); // prettier-ignore
  level(b, grown(outline, 0.8), high, [0.4, 0.4, 0.4], { wall: METAL });
};
const residences = (b, outline, high, place) => {
  const long = Math.max(...outline.map(([x]) => x)),
    deep = Math.max(...outline.map(([, z]) => z)),
    count = Math.max(1, Math.round((long * 2) / 72));
  office(b, outline, 16, 'ribbon', { seed: 8 });
  for (let i = 0; i < count; i++) {
    place(-long + ((i + 0.5) * long * 2) / count);
    office(b, rectangle((long * 2) / count - 20, Math.min(30, deep * 2 - 6)), high - i * 6, 'silver', {
      seed: 9 + i,
      from: 16,
      lobby: 0,
    });
  }
  place();
};

const STYLES = {
  'IL&FS': { make: financialCentre },
  'ICICI Bank': { make: bankTowers },
  'Bharat Diamond Bourse': { make: diamondBourse },
  'The Capital': { make: capital },
  'Jio World Convention Centre': { make: conventionCentre },
  'Nita Mukesh Ambani Cultural Centre': { make: conventionCentre },
  'Jio World Residences': { make: residences },
  'Jio World Offices': { look: 'silver' },
  'One BKC': { look: 'green' },
  'Godrej BKC': { look: 'blue' },
  'Parinee Cresenzo': { look: 'silver' },
  'National Stock Exchange': { look: 'granite' },
  'Securities Exchange Board of India': { look: 'granite' },
  'Laxmi Tower': { look: 'blue' },
  'First International Financial Center': { look: 'green' },
  'State Bank of India': { look: 'grid' },
  'US Consulate': { look: 'ribbon' },
  ...{ Trident: { look: 'grid' }, 'Signature Island': { look: 'flats' }, 'Signia Isles': { look: 'flats' } },
};

/** The station of the fast train, still a pit with cranes and a fence around it */
const FENCE = [0.05, 0.2, 0.32],
  YELLOW = [0.55, 0.36, 0.03];
const fastTrain = {
  ...{ x: -542, z: -855, angle: -0.573, room: [470, 66], isClear: false },
  boxes: [],
  make(b) {
    const pit = rectangle(452, 56);
    rim(b, pit, 0, [[0, 0], [0.12, 0], [0.12, 2.6], [-0.12, 2.6], [-0.12, 0]], FENCE); // prettier-ignore
    // walls of concrete below, and beams across
    rim(b, grown(pit, -7), 0, [[0, 0], [0, 1.4], [-1.6, 1.4], [-1.6, 0]], [0.42, 0.41, 0.39]); // prettier-ignore
    level(b, grown(pit, -8.6), 0.25, [0.16, 0.11, 0.075]);
    for (let i = 0; i < 24; i++) strut(b, [-212 + i * 18.4, 1, -20], [-212 + i * 18.4, 1, 20], 0.45, 0.45, [0.4, 0.13, 0.05], 6);
    for (const [x, z, turn, high] of [
      [-160, 24, 0.5, 46],
      [-20, -24, 2.4, 54],
      [130, 24, 4, 48],
    ]) {
      // prettier-ignore
      b.box([1.6, high, 1.6], [x, 0, z], YELLOW);
      const tip = (out) => [x + Math.cos(turn) * out, high + 1, z + Math.sin(turn) * out];
      strut(b, tip(-14), tip(46), 0.7, 0.4, YELLOW, 4);
      strut(b, [x, high, z], [x, high + 8, z], 0.7, 0.2, YELLOW, 4);
      strut(b, [x, high + 8, z], tip(34), 0.08, 0.08, YELLOW, 3);
      strut(b, [x, high + 8, z], tip(-13), 0.08, 0.08, YELLOW, 3);
      b.box([3, 2.6, 3], [tip(-12)[0], high - 2, tip(-12)[2]], [0.4, 0.39, 0.37]);
    }
    for (const x of [-190, -186, -100, 40, 46, 170]) b.box([6, 2.6, 2.4], [x, 0, 33.4], x % 4 ? [0.4, 0.08, 0.05] : [0.06, 0.16, 0.36]); // prettier-ignore
  },
};

const open = (x, z, angle, wide, deep) => ({ x, z, angle, room: [wide, deep], boxes: [], make() {} });

export const BKC = [open(-740, -90, 0.3, 380, 420), open(-340, -180, 0.1, 330, 380), ...officeBlocks(OFFICES, STYLES), fastTrain];
