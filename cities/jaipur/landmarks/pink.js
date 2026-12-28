import { grown, level, rim } from '../../../src/engine/city/airport-parts.js';
import { ARCADE, NICHES } from '../../../src/engine/city/landmark-builder.js';
import { chhatri } from '../../../src/engine/city/landmark-parts.js';
import * as part from '../../../src/engine/city/monument-parts.js';
import { paintedPanels } from '../../../src/engine/city/palace-parts.js';

/* The colours and the gates of the pink city */

export const PINK = [0.47, 0.215, 0.16],
  DEEP = [0.36, 0.145, 0.105],
  CREAM = [0.62, 0.52, 0.35],
  WHITE = [0.66, 0.6, 0.53],
  STONE = [0.42, 0.33, 0.25],
  DARK = [0.05, 0.04, 0.035],
  TILT = 0.23; // of the streets of Jai Singh's city

/** Ground without the houses of the map */
export const open = (x, z, angle, wide, deep, more = {}) => ({ x, z, angle, room: [wide, deep], boxes: [], make() {}, ...more });

/** A gate of the city wall: arches between towers, painted in white lines, with shields along the top and pavilions on the towers */
export const cityGate = ({
  x,
  z,
  angle = TILT,
  arches = 1,
  arch = 6.6,
  wings = 9,
  high = 12.5,
  room = [60, 24],
  tall = 3.4,
}) => ({
  ...{ x, z, angle, room },
  boxes: [[0, 0, arches * (arch + 4.4) + wings * 2, 7, high]],
  make(b) {
    const each = arch + 4.4,
      wide = arches * each;
    for (const turn of [0, Math.PI]) {
      b.moveTo(x, z, angle + turn);
      for (let i = 0; i < arches; i++) {
        const px = (i + 0.5) * each - wide / 2;
        part.portal(b, { wide: each, high, thick: 7, deep: 3.4, open: arch, spring: 5, rise: 3.2, at: [px, 0, 0], colour: PINK, trim: WHITE, frame: 0.22, isOpen: true }); // prettier-ignore
        for (const side of [-1, 1]) paintedPanels(b, [px + side * (arch / 2 + 1.1) - 0.95, 0.4, 3.5], 1.9, 8.6, WHITE, { columns: 1, rows: 3 }); // prettier-ignore
        paintedPanels(b, [px - each / 2 + 0.3, 9.4, 3.5], each - 0.6, 2.6, WHITE, { columns: Math.round(each / 1.5), rows: 1 });
      }
      for (const side of [-1, 1]) {
        const px = side * (wide / 2 + wings / 2);
        b.box([wings, high * 0.86, 5], [px, 0, 0], PINK);
        b.moveTo(x, z, angle + turn);
        paintedPanels(b, [px - wings / 2 + 0.2, 0.5, 2.5], wings - 0.4, high * 0.8, WHITE, { columns: Math.max(2, Math.round(wings / 2.6)), rows: 3 }); // prettier-ignore
        part.merlons(b, [[px - wings / 2, 2.4], [px + wings / 2, 2.4]], high * 0.86, PINK, { high: 1.7, every: 1.5, isLine: true }); // prettier-ignore
      }
      part.merlons(b, [[-wide / 2, 3.4], [wide / 2, 3.4]], high, PINK, { high: 1.9, every: 1.5, isLine: true }); // prettier-ignore
      b.box([wide + 0.4, 0.28, 0.3], [0, high - 0.5, 3.55], WHITE);
    }
    b.moveTo(x, z, angle);
    // the towers between and beside the arches
    for (let i = 0; i <= arches; i++) {
      const px = i * each - wide / 2;
      b.box([2.6, high + tall, 8.2], [px, 0, 0], PINK, { wall: NICHES, bay: 1.4, storey: 3 });
      b.box([3, 0.4, 8.6], [px, high + tall, 0], WHITE);
      if (i % 2 == 0 || arches < 3) chhatri(b, 1.55, 5, [px, high + tall + 0.4, 0], PINK, { columns: 8 });
    }
  },
});

/** Two or three storeys of the palace around a yard: arches below, windows above, wide eaves, white lines */
export const wing = (
  b,
  outline,
  high,
  { storeys = 2, colour = PINK, trim = WHITE, wall = ARCADE, bay = 3.4, roof = [0.47, 0.35, 0.27] } = {},
) => {
  const each = high / storeys;
  for (let i = 0; i < storeys; i++) {
    b.walls(outline, i * each, each, colour, { wall: i ? NICHES : wall, bay: i ? bay / 2 : bay, storey: each }, false);
    rim(b, outline, (i + 1) * each - 0.4, [[0, 0], [0.8, -0.25], [0.8, -0.1], [0, 0.3]], trim); // prettier-ignore
  }
  level(b, grown(outline, -0.2), high, roof);
  part.merlons(b, outline, high - 0.1, colour, { high: 1.2, every: 1.3 });
};
