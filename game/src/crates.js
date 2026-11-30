// The dumped crates: six brown boxes with crossed lids, in a row under the
// AFTER pill, and the WRECKBELL hint line beneath them with clear air above it.
import { PALETTE, FONTS } from './tokens.js';
import { noteText, noteRect } from './layout.js';

export const CRATES = { x: 185, y: 640, size: 34, gap: 8, count: 6 };

export function drawCrates(ctx) {
  for (let index = 0; index < CRATES.count; index += 1) {
    const cx = CRATES.x + index * (CRATES.size + CRATES.gap);
    ctx.fillStyle = '#7A4A21';
    ctx.strokeStyle = '#3A2110';
    ctx.lineWidth = 2;
    ctx.fillRect(cx, CRATES.y, CRATES.size, CRATES.size);
    ctx.strokeRect(cx, CRATES.y, CRATES.size, CRATES.size);
    ctx.strokeStyle = '#3A2110';
    ctx.beginPath();
    ctx.moveTo(cx + 5, CRATES.y + 5);
    ctx.lineTo(cx + CRATES.size - 5, CRATES.y + CRATES.size - 5);
    ctx.moveTo(cx + CRATES.size - 5, CRATES.y + 5);
    ctx.lineTo(cx + 5, CRATES.y + CRATES.size - 5);
    ctx.stroke();
  }
  noteRect('crates', CRATES.x, CRATES.y, CRATES.count * CRATES.size + 5 * CRATES.gap, CRATES.size, 'crates');
}

export function drawDumpHint(ctx) {
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, 'WRECKBELL SOUND — 6 CRATES OVERBOARD', 140, 708, 'left', FONTS.label);
}
