// The helm compass: dark face, gold ring, N/E/S/W round the rim, and a
// two-tone needle that points at the wind — NW on the sail shot, W on the
// battle shot, each within ±10° of its true bearing.
import { PALETTE, FONTS } from './tokens.js';
import { noteText } from './layout.js';
import { toRadians } from './geometry.js';

export const COMPASS = { x: 1005, y: 400, radius: 65 };

export function windAngle(wind) {
  if (wind.startsWith('NW')) return -135;
  if (wind.startsWith('W')) return -180;
  if (wind.startsWith('N')) return -90;
  return -135;
}

export function drawCompass(ctx, wind) {
  const { x, y, radius } = COMPASS;
  ctx.fillStyle = '#241608';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, 'N', x, y - radius - 8, 'center', FONTS.label);
  noteText(ctx, 'E', x + radius + 12, y + 6, 'left', FONTS.label);
  noteText(ctx, 'S', x, y + radius + 22, 'center', FONTS.label);
  noteText(ctx, 'W', x - radius - 12, y + 6, 'right', FONTS.label);
  const angle = toRadians(windAngle(wind));
  const tipX = x + Math.cos(angle) * (radius - 12);
  const tipY = y + Math.sin(angle) * (radius - 12);
  const tailX = x - Math.cos(angle) * (radius - 22);
  const tailY = y - Math.sin(angle) * (radius - 22);
  // Base corners perpendicular to the needle, so the wedge reads at any bearing.
  const perpX = -Math.sin(angle) * 11;
  const perpY = Math.cos(angle) * 11;
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(x + perpX, y + perpY);
  ctx.lineTo(x - perpX, y - perpY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(x + perpX, y + perpY);
  ctx.lineTo(x - perpX, y - perpY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();
}
