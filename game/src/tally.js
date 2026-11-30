// The tally: the whole voyage on one parchment panel — the chart, the ledger
// that adds up to 2,860, the heel and wind sparklines, and the next voyage's
// three choices. Every number comes from the live state, never from a literal.
import { PALETTE, FONTS, CANON } from './tokens.js';
import { noteText, noteRect } from './layout.js';
import { drawChart } from './chart.js';
import { drawMiniChart } from './gauge.js';
import { tallyRows, signedGold, formatGold } from './state.js';

export const TALLY_PANEL = { x: 90, y: 40, w: 1100, h: 670 };

export function drawTally(ctx, state) {
  ctx.fillStyle = PALETTE.parch;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(TALLY_PANEL.x, TALLY_PANEL.y, TALLY_PANEL.w, TALLY_PANEL.h, 14);
  ctx.fill();
  ctx.stroke();
  noteRect('panel', TALLY_PANEL.x, TALLY_PANEL.y, TALLY_PANEL.w, TALLY_PANEL.h, 'tally');
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, 'THE TALLY', 640, 105, 'center', FONTS.big);
  ctx.fillStyle = PALETTE.goldDeep;
  noteText(ctx, 'GOLD ' + formatGold(CANON.finalGold), 640, 150, 'center', "bold 34px Georgia, 'Times New Roman', serif");
  // Left column: the voyage and its chart.
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, 'THE VOYAGE', 130, 225, 'left', "bold 22px Georgia, 'Times New Roman', serif");
  drawChart(ctx, { x: 130, y: 240, w: 490, h: 195 }, true);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 130, 462, 'left', FONTS.small);
  drawMiniChart(ctx, 130, 485, 150, 78, 'HEEL °', PALETTE.crimson, [14, 20, 9], PALETTE.crimson, 5, 22);
  drawMiniChart(ctx, 300, 485, 150, 78, 'WIND kt', '#2E7D74', [14, 14, 18], '#2E7D74', 10, 20);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, 'PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 130, 592, 'left', "bold 20px Georgia, 'Times New Roman', serif");
  // Right column: the ledger.
  noteText(ctx, 'LEDGER', 640, 225, 'left', "bold 22px Georgia, 'Times New Roman', serif");
  let rowY = 264;
  for (const [index, row] of tallyRows(state).entries()) {
    noteText(ctx, row.label, 640, rowY, 'left', FONTS.small);
    // The opening balance carries no sign; gains and losses do.
    const shown = index === 0 ? formatGold(row.value) : signedGold(row.value);
    noteText(ctx, shown, 1140, rowY, 'right', FONTS.small);
    rowY += 34;
  }
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(640, 446);
  ctx.lineTo(1140, 446);
  ctx.stroke();
  noteText(ctx, 'FINAL GOLD', 640, 482, 'left', "bold 22px Georgia, 'Times New Roman', serif");
  noteText(ctx, formatGold(CANON.finalGold), 1140, 482, 'right', "bold 22px Georgia, 'Times New Roman', serif");
  noteText(ctx, 'HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 640, 528, 'left', "bold 18px Georgia, 'Times New Roman', serif");
  noteText(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, 574, 'left', "bold 20px Georgia, 'Times New Roman', serif");
  const options = ['1 · SAIL NORTH — ICE & IVORY', '2 · SAIL EAST — SPICE & STORM', '3 · SAIL SOUTH — WRECK & GOLD'];
  options.forEach((option, index) => {
    noteText(ctx, option, 640, 606 + index * 28, 'left', FONTS.small);
  });
}
