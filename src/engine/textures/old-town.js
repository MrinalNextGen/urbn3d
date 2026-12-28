import { CELL, PLAIN, WALL } from './painter.js';

/* Walls of old quarters, 4 bays wide and 4 storeys high: look.quarter of a city says which one its houses have, see src/engine/city/look.js */

const fill = ({ box }, colour) => box(0, 0, 512, 512, colour);
/** Half round, pointed, or with small bows, from its left foot to the right one. top: how high the bend is */
const arch = (x, y, width, height, top, kind) => (pen) => {
  const steps = 24,
    middle = x + width / 2;
  pen.moveTo(x, y + height);
  for (let i = 0; i <= steps; i++) {
    const angle = Math.PI * (1 - i / steps),
      up = kind == 'round' ? Math.sin(angle) : 1 - Math.abs(Math.cos(angle)) ** 1.8,
      bow = kind == 'cusped' ? 1 - 0.14 * Math.abs(Math.sin((i / steps) * Math.PI * 5)) : 1;
    pen.lineTo(middle + (Math.cos(angle) * bow * width) / 2, y + top - up * top * (0.86 + 0.14 * bow));
  }
  pen.lineTo(x + width, y + height);
};

/** The havelis of Jaipur: every edge drawn in white, latticed windows under arches with small bows, bays that stand out on brackets */
const haveli = (p) => {
  const white = '#f3e7da',
    line = (draw, width = 3) => p.line(draw, width, white, PLAIN),
    frame = (x, y, width, height) => (pen) => pen.rect(x, y, width, height);
  fill(p, '#e0d6cc');
  p.grit(1100, 0.05);
  p.stains(50, 0.2);
  p.eachCell((x, y, column, row) => {
    const isBay = (column + row) % 2 == 0,
      left = x + (isBay ? 30 : 38),
      width = isBay ? 68 : 52;
    line(frame(x + 9, y + 22, 110, 96), 2);
    if (isBay) {
      // a bay with a curved roof
      p.shade(x + 16, y + 34, 100, 88, 0.3, 0.12);
      p.box(x + 18, y + 38, 92, 74, '#e9dfd4');
      p.shape((pen) => pen.ellipse(x + 64, y + 40, 50, 17, 0, Math.PI, 0), '#d3c5b8');
      line((pen) => pen.ellipse(x + 64, y + 40, 50, 17, 0, Math.PI, 0), 3);
      p.box(x + 12, y + 38, 104, 5, white, PLAIN);
      p.shade(x + 18, y + 43, 92, 9, 0.4, 0);
    }
    const openings = isBay ? [left, left + 24, left + 48] : [left];
    for (const at of openings) {
      const wide = isBay ? 20 : width;
      p.shape(arch(at, y + 50, wide, 46, isBay ? 14 : 22, 'cusped'), row % 2 ? '#27433c' : '#2c2622', 26);
      p.pattern(at + 1, y + 58, wide - 2, 36, 6, '#cdb9a4aa');
      line(arch(at, y + 50, wide, 46, isBay ? 14 : 22, 'cusped'), 2.5);
    }
    p.box(x + 14, y + 98, 100, 5, white, PLAIN);
    p.shade(x + 14, y + 103, 100, 10, 0.34, 0);
    // a pattern of flowers below
    for (let i = 0; i < 5; i++) line((pen) => pen.ellipse(x + 26 + i * 19, y + 112, 6, 4, 0, 0, 7), 1.4);
  });
  p.eachStorey((y) => {
    p.box(0, y, 512, 6, white, PLAIN);
    p.box(0, y + 6, 512, 6, '#cfc0b3');
    p.shade(0, y + 12, 512, 12, 0.42, 0);
    for (let x = 6; x < 512; x += 16) p.box(x, y + 7, 4, 9, '#d9ccbf');
  });
};
/** The pols of Ahmedabad: fronts of carved dark wood, columns and brackets, balconies, painted plaster between them */
const woodenHouse = (p) => {
  const [wood, light, dark] = ['#6b452b', '#8a5f3d', '#3a2417'];
  fill(p, '#ded6c8');
  p.grit(1200, 0.07);
  p.stains(70, 0.26);
  p.eachCell((x, y, column, row) => {
    const isOpen = row % 2 == 1 && column % 4 < 2;
    if (isOpen) {
      // a balcony in shade
      p.box(x, y + 18, 128, 106, '#5a4b3e');
      p.shade(x, y + 18, 128, 106, 0.6, 0.35);
      p.glass(x + 40, y + 44, 44, 78, { frame: wood, colour: '#2a2420', curtains: 0.1 });
      p.box(x, y + 92, 128, 6, light, PLAIN);
      for (let bar = x + 3; bar < x + 128; bar += 9) p.box(bar, y + 96, 4, 26, wood, PLAIN);
    } else {
      p.box(x + 28, y + 34, 72, 74, wood, PLAIN);
      p.box(x + 33, y + 39, 62, 64, dark, PLAIN);
      for (const [at, shutter] of [
        [x + 35, column % 2 ? '#3f6b63' : '#7b5233'],
        [x + 66, column % 2 ? '#4a7a70' : '#865b39'],
      ]) {
        p.box(at, y + 41, 27, 60, shutter, PLAIN);
        for (let slat = y + 45; slat < y + 68; slat += 4) p.shade(at + 4, slat, 19, 2, 0.5, 0.3);
        p.box(at + 5, y + 74, 17, 22, light, PLAIN);
      }
      p.box(x + 22, y + 27, 84, 7, light, PLAIN);
      p.shade(x + 22, y + 34, 84, 9, 0.45, 0);
      p.box(x + 24, y + 108, 80, 5, light, PLAIN);
    }
    // a column with its bracket at each bay
    p.box(x - 6, y + 14, 12, 114, wood, PLAIN);
    p.shade(x + 6, y + 14, 10, 110, 0.35, 0, true);
    p.box(x - 9, y + 116, 18, 8, light, PLAIN);
    for (const [out, down] of [
      [20, 14],
      [15, 21],
      [10, 28],
    ])
      p.box(x - out, y + 12 + (down - 14), out * 2, 7, down == 21 ? light : wood, PLAIN);
  });
  p.eachStorey((y) => {
    p.box(0, y, 512, 13, wood, PLAIN);
    p.box(0, y + 2, 512, 2, light, PLAIN);
    for (let x = 3; x < 512; x += 11) p.box(x, y + 6, 6, 5, light, PLAIN);
    p.shade(0, y + 13, 512, 14, 0.5, 0);
  });
};
/** North Kolkata: stained lime plaster, high windows with green shutters under a half round light, verandas with cast iron */
const colonialHouse = (p) => {
  const greens = ['#35614c', '#3f6e58', '#2e5546'];
  fill(p, '#dcd3c2');
  p.grit(1900, 0.09);
  p.stains(170, 0.42);
  for (let i = 0; i < 12; i++) p.patch(p.random() * 512, p.random() * 512, 16 + p.random() * 40, 10 + p.random() * 26, p.random() * 3, `rgba(86,78,64,${0.08 + p.random() * 0.12})`); // prettier-ignore
  p.eachCell((x, y, column, row) => {
    const isVeranda = row % 2 == 1 && column > 1,
      green = greens[(column + row) % 3];
    if (isVeranda) p.shade(x, y + 14, 128, 110, 0.55, 0.3);
    p.box(x + 34, y + 44, 60, 78, '#e9e3d6');
    if (!isVeranda) {
      p.shape(arch(x + 34, y + 22, 60, 30, 26, 'round'), '#e9e3d6');
      p.shape(arch(x + 40, y + 28, 48, 20, 20, 'round'), '#3c4a4a', 26);
      for (const angle of [0.6, 1.2, 1.8, 2.4]) p.line((pen) => (pen.moveTo(x + 64, y + 47), pen.lineTo(x + 64 + Math.cos(angle) * 23, y + 47 - Math.sin(angle) * 19)), 2, '#d9d2c2', PLAIN); // prettier-ignore
    }
    const isAjar = p.random() < 0.3;
    p.box(x + 40, y + 50, 48, 70, '#23211e', isAjar ? 20 : PLAIN);
    for (const at of [x + 40, x + 65]) {
      const wide = isAjar && at > x + 50 ? 10 : 23;
      p.box(at, y + 50, wide, 70, green, PLAIN);
      for (let slat = y + 54; slat < y + 116; slat += 5) p.shade(at + 2, slat, wide - 4, 2.4, 0.5, 0.2);
      p.box(at, y + 84, wide, 3, green, PLAIN);
    }
    if (isVeranda) {
      for (const at of [x, x + 122]) p.box(at, y + 12, 6, 114, '#e9e3d6');
      p.railing(x + 5, y + 88, 118, 36);
      for (let at = x + 12; at < x + 120; at += 18) p.line((pen) => pen.ellipse(at, y + 106, 7, 11, 0, 0, 7), 1.6, '#26282a', PLAIN); // prettier-ignore
    } else p.sill(x + 32, y + 121, 64);
  });
  p.eachStorey((y) => {
    p.box(0, y, 512, 9, '#e6dfd0');
    p.box(0, y + 11, 512, 3, '#c9bfac');
    p.shade(0, y + 14, 512, 12, 0.4, 0);
  });
};
export const OLD_WALLS = { haveli: [53, haveli], wood: [59, woodenHouse], colonial: [61, colonialHouse] };

/** What stands before the shops of an old quarter. p: the painter, the corner of a bay, its words */
export const OLD_SHOPS = {
  // a white board with dark letters everywhere, as the city wants it, under an arch with small bows
  haveli: { frame: '#e3d5c8', kind: WALL, board: '#f6f1e9', ink: '#5a1d14' },
  wood: { frame: '#6b452b', kind: PLAIN, board: null, ink: null },
  colonial: { frame: '#cfc6b2', kind: WALL, board: null, ink: null },
};
export const trimShop = (p, style, x, y) => {
  const { frame, kind } = OLD_SHOPS[style];
  if (style == 'haveli') {
    // the wall around the arch: two corners filled up
    for (const side of [0, 1])
      p.shape(
        (pen) => {
          const at = (share) => x + (side ? 122 - share * 60 : 6 + share * 60);
          pen.moveTo(at(0), y + 40);
          pen.lineTo(at(1), y + 40);
          for (let i = 1; i <= 12; i++) {
            const angle = (i / 12) * (Math.PI / 2),
              bow = 1 - 0.12 * Math.abs(Math.sin((i / 12) * Math.PI * 2.5));
            pen.lineTo(at(1 - Math.sin(angle) * bow), y + 40 + (1 - Math.cos(angle) ** 0.8) * 30);
          }
          pen.lineTo(at(0), y + 70);
        },
        frame,
        kind,
      );
    p.box(x, y + 36, CELL, 4, '#f3e7da', PLAIN);
  }
  p.box(x - 7, y + 38, 14, 90, frame, kind);
  p.shade(x + 7, y + 40, 8, 86, 0.4, 0, true);
  if (style == 'wood') for (const out of [18, 12]) p.box(x - out, y + 38 + (18 - out), out * 2, 6, '#8a5f3d', PLAIN);
};
