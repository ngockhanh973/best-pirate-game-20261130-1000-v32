// The charted sea: deep teal with a faint chart grid and short wave dashes
// that give the water texture without fighting the ships and rings on it.
import { PALETTE, SCREEN } from './tokens.js';

const WAVES = [
  [90, 210], [210, 250], [700, 180], [820, 300], [1150, 340], [180, 420],
  [760, 470], [1180, 430], [420, 640], [700, 660], [1080, 740], [60, 700],
  [960, 180], [300, 320], [1240, 560], [40, 560], [620, 730], [900, 600],
];

export function drawSea(ctx) {
  const wash = ctx.createLinearGradient(0, SCREEN.skyHeight, 0, SCREEN.height);
  wash.addColorStop(0, PALETTE.sea);
  wash.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = wash;
  ctx.fillRect(0, SCREEN.skyHeight, SCREEN.width, SCREEN.height - SCREEN.skyHeight);
  ctx.strokeStyle = PALETTE.seaLine;
  ctx.lineWidth = 1;
  for (let gx = 80; gx < SCREEN.width; gx += 80) {
    ctx.beginPath();
    ctx.moveTo(gx, SCREEN.skyHeight);
    ctx.lineTo(gx, SCREEN.height);
    ctx.stroke();
  }
  for (let gy = 190; gy < SCREEN.height; gy += 80) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(SCREEN.width, gy);
    ctx.stroke();
  }
  ctx.strokeStyle = PALETTE.wave;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [wx, wy] of WAVES) {
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx + 42, wy);
    ctx.stroke();
  }
}
