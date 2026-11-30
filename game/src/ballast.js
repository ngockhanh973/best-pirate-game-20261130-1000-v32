// The ballast pill in the footer: tonnage, heel with its degree mark, a fill
// bar with at least 5px of air between the bar and the text, and the live
// percentage — the same live numbers on all four shots.
import { PALETTE, FONTS } from './tokens.js';
import { noteText, noteRect } from './layout.js';

export function drawBallast(ctx, x, y, w, h, state) {
  ctx.fillStyle = PALETTE.parch;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  noteRect('pill', x, y, w, h, 'ballast');
  const percent = Math.round((state.ballast / 120) * 100);
  const label = 'BALLAST ' + state.ballast + 't / 120t · HEEL ' + state.heel + '°';
  ctx.fillStyle = PALETTE.ink;
  const box = noteText(ctx, label, x + 18, y + h / 2 + 6, 'left', FONTS.label);
  const barX = box.x + box.w + 8;
  const barW = 78;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.fillRect(barX, y + 11, barW, 14);
  ctx.strokeRect(barX, y + 11, barW, 14);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(barX + 1, y + 12, Math.max(0, (barW - 2) * percent / 100), 12);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, percent + '%', barX + barW + 10, y + h / 2 + 6, 'left', FONTS.label);
  return { x, y, w, h, percent };
}
