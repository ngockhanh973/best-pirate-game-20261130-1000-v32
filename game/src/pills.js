// Pills: the rounded parchment chips used for the footer, the MISS and
// ENEMY markers, and the struck-prize note. Text sits at least 12px from the
// pill's left edge, and the pill is always drawn before its text.
import { PALETTE, FONTS } from './tokens.js';
import { noteText, noteRect } from './layout.js';

export function drawPill(ctx, x, y, w, h, text, font = FONTS.label, fill = PALETTE.parch) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  noteRect('pill', x, y, w, h, text);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, text, x + w / 2, y + h / 2 + 6, 'center', font);
  return { x, y, w, h };
}

export function drawPillLeft(ctx, x, y, w, h, text, font = FONTS.label, fill = PALETTE.parch) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  noteRect('pill', x, y, w, h, text);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, text, x + 18, y + h / 2 + 6, 'left', font);
  return { x, y, w, h };
}
