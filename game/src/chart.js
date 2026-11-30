// The chart of the six ports. Every label is clamped inside the box with at
// least 8px of air to the frame — the v31 bug was MARROW's "M" touching the
// left frame in shot 4, so no label here is ever allowed to reach a frame.
import { PALETTE, FONTS, PORT_NAMES } from './tokens.js';
import { noteText, noteRect } from './layout.js';
import { clampNumber } from './geometry.js';

const PORT_POINTS = {
  COPPERLAW: { x: 900, y: 668 },
  MARROW: { x: 905, y: 600 },
  GULLREST: { x: 985, y: 565 },
  SALTPIRE: { x: 1185, y: 565 },
  WRECKBELL: { x: 1065, y: 668 },
  BLACKTIDE: { x: 1185, y: 668 },
};

const PORT_POINTS_TALLY = {
  COPPERLAW: { x: 178, y: 400 },
  MARROW: { x: 218, y: 345 },
  GULLREST: { x: 292, y: 305 },
  SALTPIRE: { x: 558, y: 305 },
  WRECKBELL: { x: 378, y: 400 },
  BLACKTIDE: { x: 508, y: 400 },
};

const ROUTE_TOP = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'];
const ROUTE_BOTTOM = ['COPPERLAW', 'WRECKBELL', 'BLACKTIDE'];
const LABEL_ABOVE = new Set(['MARROW', 'GULLREST', 'SALTPIRE']);

export function drawChart(ctx, box, tally) {
  const points = tally ? PORT_POINTS_TALLY : PORT_POINTS;
  ctx.fillStyle = PALETTE.seaDeep;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  noteRect('chart-box', box.x, box.y, box.w, box.h, 'chart');
  ctx.fillStyle = PALETTE.gold;
  noteText(ctx, 'CHART — 6 PORTS', box.x + 16, box.y + 28, 'left', "bold 18px Georgia, 'Times New Roman', serif");
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  for (const route of [ROUTE_TOP, ROUTE_BOTTOM]) {
    ctx.beginPath();
    route.forEach((name, index) => {
      const point = points[name];
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.stroke();
  }
  for (const name of PORT_NAMES) {
    const point = points[name];
    ctx.fillStyle = name === 'SALTPIRE' ? PALETTE.moon : PALETTE.gold;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
    ctx.fill();
    const labelY = LABEL_ABOVE.has(name) ? point.y - 14 : point.y + 24;
    drawPortLabel(ctx, box, name, point.x, labelY);
  }
}

// Centre the label on its dot, then clamp it fully inside the box frame.
export function drawPortLabel(ctx, box, name, centreX, y) {
  ctx.font = FONTS.label;
  const width = ctx.measureText(name).width;
  const minCentre = box.x + 8 + width / 2;
  const maxCentre = box.x + box.w - 8 - width / 2;
  const safeCentre = clampNumber(centreX, minCentre, maxCentre);
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, name, safeCentre, y, 'center', FONTS.label);
}
