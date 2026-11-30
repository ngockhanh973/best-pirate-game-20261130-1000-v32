// The rings and the two cannon arcs. The gold AFTER arc is the one bold note
// of this entry: thick, and curved with a sagitta of ~95px — far past the 50px
// floor — so it reads as a true arc from high above down onto the rings. The
// red BEFORE arc stays high and separate, ending exactly on the red X.
import { PALETTE, RINGS } from './tokens.js';
import { quadLength, quadSagitta } from './geometry.js';

export const MISS_X = { x: 568, y: 138, radius: 13 };
// Gold arc: muzzle → rings centre, control high above the chord.
export const GOLD_ARC = {
  start: { x: 400, y: 468 },
  control: { x: 520, y: 215 },
  end: { x: RINGS.centreX, y: RINGS.centreY },
};
// Red arc: muzzle → the X, control kept left of the X so the arc meets the X
// from below-left, clear of the straight X → rings-centre corridor.
export const RED_ARC = {
  start: { x: 505, y: 425 },
  control: { x: 540, y: 210 },
  end: { x: MISS_X.x, y: MISS_X.y },
};

export function goldArcStats() {
  return {
    length: quadLength(GOLD_ARC.start, GOLD_ARC.control, GOLD_ARC.end),
    sagitta: quadSagitta(GOLD_ARC.start, GOLD_ARC.control, GOLD_ARC.end),
    peakY: 314,
  };
}

export function drawRings(ctx) {
  ctx.strokeStyle = 'rgba(246, 238, 214, 0.85)';
  ctx.lineWidth = 2;
  for (const radius of RINGS.radii) {
    ctx.beginPath();
    ctx.arc(RINGS.centreX, RINGS.centreY, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath();
  ctx.arc(RINGS.centreX, RINGS.centreY, 6, 0, Math.PI * 2);
  ctx.fill();
}

export function drawMissX(ctx) {
  ctx.fillStyle = PALETTE.parch;
  ctx.beginPath();
  ctx.arc(MISS_X.x, MISS_X.y, MISS_X.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(MISS_X.x - 6, MISS_X.y - 6);
  ctx.lineTo(MISS_X.x + 6, MISS_X.y + 6);
  ctx.moveTo(MISS_X.x + 6, MISS_X.y - 6);
  ctx.lineTo(MISS_X.x - 6, MISS_X.y + 6);
  ctx.stroke();
}

export function drawRedArc(ctx) {
  ctx.strokeStyle = PALETTE.crimson;
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 9]);
  ctx.beginPath();
  ctx.moveTo(RED_ARC.start.x, RED_ARC.start.y);
  ctx.quadraticCurveTo(RED_ARC.control.x, RED_ARC.control.y, RED_ARC.end.x, RED_ARC.end.y);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function drawGoldArc(ctx) {
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(232, 179, 75, 0.8)';
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.moveTo(GOLD_ARC.start.x, GOLD_ARC.start.y);
  ctx.quadraticCurveTo(GOLD_ARC.control.x, GOLD_ARC.control.y, GOLD_ARC.end.x, GOLD_ARC.end.y);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(GOLD_ARC.end.x, GOLD_ARC.end.y, 7, 0, Math.PI * 2);
  ctx.fill();
}
