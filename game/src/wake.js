// The wake: pale dashes trailing the stern and a soft bow ripple, kept well
// clear of the red "−69" hull-loss mark so the two never touch.
import { PALETTE } from './tokens.js';

export function drawWake(ctx, sternX, sternY) {
  ctx.strokeStyle = 'rgba(246, 238, 214, 0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const dashes = [
    [sternX - 10, sternY + 18, 46],
    [sternX - 40, sternY + 34, 60],
    [sternX + 30, sternY + 30, 40],
  ];
  for (const [dx, dy, len] of dashes) {
    ctx.beginPath();
    ctx.moveTo(dx, dy);
    ctx.lineTo(dx + len, dy);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(246, 238, 214, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sternX + 380, sternY - 6);
  ctx.lineTo(sternX + 430, sternY - 6);
  ctx.stroke();
}
