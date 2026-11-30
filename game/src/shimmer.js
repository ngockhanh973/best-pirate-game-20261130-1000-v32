// Shimmer: a faint gold path under the moon and a few glints on the water,
// the depth cue that keeps the sea from reading as one flat teal sheet.
import { PALETTE } from './tokens.js';

export function drawShimmer(ctx, moonX) {
  const path = ctx.createLinearGradient(0, 110, 0, 800);
  path.addColorStop(0, 'rgba(232, 179, 75, 0.16)');
  path.addColorStop(1, 'rgba(232, 179, 75, 0)');
  ctx.fillStyle = path;
  ctx.beginPath();
  ctx.moveTo(moonX - 26, 112);
  ctx.lineTo(moonX + 26, 112);
  ctx.lineTo(moonX + 90, 800);
  ctx.lineTo(moonX - 90, 800);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(232, 179, 75, 0.35)';
  for (const [gx, gy, gw] of [[470, 300, 26], [520, 420, 18], [450, 560, 30], [540, 690, 20]]) {
    ctx.fillRect(gx, gy, gw, 2);
  }
}
