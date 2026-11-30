// The low dusk moon: a cream disc in a gold ring, with a soft halo that
// lights the plum band without washing out the panels beneath it.
import { PALETTE, SCREEN } from './tokens.js';

export const MOON = { x: 505, y: 52, radius: 42 };

export function drawMoon(ctx) {
  const halo = ctx.createRadialGradient(MOON.x, MOON.y, 10, MOON.x, MOON.y, 95);
  halo.addColorStop(0, 'rgba(251, 243, 217, 0.45)');
  halo.addColorStop(1, 'rgba(251, 243, 217, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(MOON.x, MOON.y, 95, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(MOON.x, MOON.y, MOON.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(MOON.x, MOON.y, MOON.radius + 3, 0, Math.PI * 2);
  ctx.stroke();
  // Two faint maria so the disc reads as a moon, not a plain coin.
  ctx.fillStyle = 'rgba(201, 138, 43, 0.25)';
  ctx.beginPath();
  ctx.arc(MOON.x - 14, MOON.y - 8, 9, 0, Math.PI * 2);
  ctx.arc(MOON.x + 12, MOON.y + 12, 7, 0, Math.PI * 2);
  ctx.fill();
}

export function moonTop() {
  return MOON.y - MOON.radius - 3;
}

// The same moon, placed anywhere a screen needs it (port screen top-left,
// tally peeking over the panel) — same disc, same gold ring.
export function drawMoonAt(ctx, x, y, radius) {
  const halo = ctx.createRadialGradient(x, y, 8, x, y, radius * 2.2);
  halo.addColorStop(0, 'rgba(251, 243, 217, 0.45)');
  halo.addColorStop(1, 'rgba(251, 243, 217, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, radius + 3, 0, Math.PI * 2);
  ctx.stroke();
}
