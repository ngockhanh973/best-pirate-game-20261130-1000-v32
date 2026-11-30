// The enemy on the horizon: a sloop with two red sails — dark red and bright
// red, split by the mast — so the two cloths read as separate clusters.
import { PALETTE, FONTS, ENEMY_NAME } from './tokens.js';
import { noteText } from './layout.js';

export const SLOOP = { x: 830, y: 132, hullY: 228, labelY: 278 };

export function drawSloop(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Dark red sail, left of the mast.
  ctx.fillStyle = PALETTE.redDark;
  ctx.beginPath();
  ctx.moveTo(18, 96);
  ctx.lineTo(128, 96);
  ctx.lineTo(128, 6);
  ctx.closePath();
  ctx.fill();
  // Bright red sail, right of the mast.
  ctx.fillStyle = PALETTE.redBright;
  ctx.beginPath();
  ctx.moveTo(136, 96);
  ctx.lineTo(224, 96);
  ctx.lineTo(136, 18);
  ctx.closePath();
  ctx.fill();
  // Mast between the two cloths.
  ctx.strokeStyle = '#3A2110';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(132, 96);
  ctx.lineTo(132, 0);
  ctx.stroke();
  // Hull, low and long.
  ctx.fillStyle = '#7A2418';
  ctx.beginPath();
  ctx.moveTo(0, 96);
  ctx.lineTo(240, 96);
  ctx.lineTo(224, 122);
  ctx.lineTo(16, 122);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawSloopLabel(ctx, x, y) {
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, ENEMY_NAME, x, y, 'center', FONTS.label);
}
