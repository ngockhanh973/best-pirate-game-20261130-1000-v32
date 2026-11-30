// Scene labels: the port names over the sea, the ship's name under its hull,
// the red hull-loss marks, and the small "−29" beside the rings. Each one is
// placed with measured air to its nearest neighbour (see measure.py).
import { PALETTE, FONTS, SHIP_NAME } from './tokens.js';
import { noteText } from './layout.js';

export function drawSailLabels(ctx) {
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, 'GULLREST', 455, 128, 'left', FONTS.label);
  noteText(ctx, SHIP_NAME, 335, 540, 'center', FONTS.label);
}

export function drawBattleLabels(ctx) {
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, 'GULLREST', 455, 128, 'left', FONTS.label);
  noteText(ctx, SHIP_NAME, 335, 540, 'center', FONTS.label);
  ctx.fillStyle = PALETTE.crimson;
  noteText(ctx, '−69', 88, 352, 'left', "bold 20px Georgia, 'Times New Roman', serif");
  noteText(ctx, '−29', 472, 482, 'left', "bold 20px Georgia, 'Times New Roman', serif");
}

export function drawShipNameSmall(ctx, x, y) {
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, SHIP_NAME, x, y, 'center', FONTS.label);
}
