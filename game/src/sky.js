// Dusk sky: plum overhead melting to ember at the horizon, with a thin star
// field that only lives in the plum band so the sea stays readable.
import { PALETTE, SCREEN } from './tokens.js';

const STARS = [
  [60, 22], [150, 48], [240, 18], [330, 42], [640, 30], [720, 55], [830, 20],
  [940, 44], [1080, 26], [1180, 52], [1240, 18], [420, 70], [760, 82], [1120, 78],
];

export function drawSky(ctx) {
  const band = ctx.createLinearGradient(0, 0, 0, SCREEN.skyHeight);
  band.addColorStop(0, PALETTE.skyTop);
  band.addColorStop(0.55, PALETTE.skyMid);
  band.addColorStop(1, PALETTE.horizon);
  ctx.fillStyle = band;
  ctx.fillRect(0, 0, SCREEN.width, SCREEN.skyHeight);
  ctx.fillStyle = 'rgba(251, 243, 217, 0.85)';
  for (const [sx, sy] of STARS) {
    ctx.beginPath();
    ctx.arc(sx, sy, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Ember glow hugging the horizon line.
  const glow = ctx.createLinearGradient(0, 82, 0, SCREEN.skyHeight);
  glow.addColorStop(0, 'rgba(224, 123, 57, 0)');
  glow.addColorStop(1, 'rgba(224, 123, 57, 0.55)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 82, SCREEN.width, 28);
}
