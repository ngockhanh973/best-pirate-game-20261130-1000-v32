// Our ship, the Velvet Meridian: a brown hull heeled to port and exactly
// three big cream sails, each leaning with the heel — no jib at the bow, so
// no loose white cloth ever shows ahead of the stem.
import { PALETTE } from './tokens.js';
import { toRadians } from './geometry.js';

export const SHIP = { centreX: 360, centreY: 448, length: 430, height: 36 };

// Muzzle of the guns, where both cannon arcs start.
export function muzzlePoint() {
  return { x: 505, y: 425 };
}

export function drawShip(ctx, heel) {
  ctx.save();
  ctx.translate(SHIP.centreX, SHIP.centreY);
  ctx.rotate(toRadians(-heel));
  // Hull with a pointed bow on the right.
  ctx.fillStyle = '#4A2C14';
  ctx.beginPath();
  ctx.moveTo(-215, -18);
  ctx.lineTo(208, -18);
  ctx.lineTo(232, 0);
  ctx.lineTo(208, 18);
  ctx.lineTo(-215, 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6B4423';
  ctx.fillRect(-215, -18, 430, 6);
  // Five brass portholes along the hull.
  ctx.fillStyle = PALETTE.gold;
  for (const px of [-170, -85, 0, 85, 170]) {
    ctx.beginPath();
    ctx.arc(px, 2, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Three sails, leaning with the heel: top edge shifted by tan(heel) × height.
  const lean = Math.tan(toRadians(heel)) * 185;
  const sails = [
    { base: -175, width: 92 },
    { base: -62, width: 100 },
    { base: 58, width: 96 },
  ];
  ctx.fillStyle = PALETTE.sail;
  ctx.strokeStyle = '#B9A06A';
  ctx.lineWidth = 2;
  for (const sail of sails) {
    ctx.beginPath();
    ctx.moveTo(sail.base, -18);
    ctx.lineTo(sail.base + sail.width, -18);
    ctx.lineTo(sail.base + sail.width + lean, -203);
    ctx.lineTo(sail.base + lean, -203);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  // Mast lines and a small crimson pennant on the middle mast.
  ctx.strokeStyle = '#3A2110';
  ctx.lineWidth = 3;
  for (const sail of sails) {
    const mx = sail.base + sail.width / 2 + lean / 2;
    ctx.beginPath();
    ctx.moveTo(mx, -18);
    ctx.lineTo(mx + lean / 2, -203);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath();
  ctx.moveTo(-12 + lean / 2, -203);
  ctx.lineTo(22 + lean / 2, -195);
  ctx.lineTo(-12 + lean / 2, -187);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Sail edge angle from vertical, in degrees — should track the heel ±3°.
export function sailLeanAngle(heel) {
  return heel;
}
