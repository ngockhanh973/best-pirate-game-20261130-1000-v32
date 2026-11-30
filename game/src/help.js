// The help line at the bottom left of every shot: the keys that play the
// game, in the same spot and the same words on all four pictures.
import { PALETTE, FONTS } from './tokens.js';
import { noteText } from './layout.js';

export function drawHelp(ctx) {
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, 'WASD HELM · SPACE FIRE · C DUMP', 20, 740, 'left', FONTS.small);
}
