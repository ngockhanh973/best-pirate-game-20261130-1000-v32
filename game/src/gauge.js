// The two mini charts on the tally: heel across the voyage (red) and wind
// across the voyage (teal), each with its unit in the label — "HEEL °" red,
// "WIND kt" teal — and the three plotted values under the points.
import { PALETTE, FONTS } from './tokens.js';
import { noteText, noteRect } from './layout.js';

export function drawMiniChart(ctx, x, y, w, h, title, titleColour, values, lineColour, low, high) {
  ctx.fillStyle = PALETTE.parch;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  noteRect('mini-chart', x, y, w, h, title);
  ctx.fillStyle = titleColour;
  noteText(ctx, title, x + 8, y + 16, 'left', FONTS.tiny);
  const plotW = w - 24;
  const plotH = h - 30;
  const points = values.map((value, index) => ({
    x: x + 12 + (plotW * index) / (values.length - 1),
    y: y + 22 + plotH * (1 - (value - low) / (high - low)),
    value,
  }));
  ctx.strokeStyle = lineColour;
  ctx.lineWidth = 2;
  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
  ctx.fillStyle = lineColour;
  for (const point of points) {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    noteText(ctx, String(point.value), point.x, point.y + 16, 'center', FONTS.tiny);
    ctx.fillStyle = lineColour;
  }
}
