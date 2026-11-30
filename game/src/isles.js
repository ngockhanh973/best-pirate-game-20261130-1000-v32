// The charted isles: flat parchment ellipses with three soundings each.
// Their labels sit above them with clear air, never overlapping the ellipse.
import { PALETTE, FONTS } from './tokens.js';
import { noteText } from './layout.js';

export const ISLES = [
  { x: 110, y: 258, rx: 105, ry: 16, label: 'MARROW CAY', labelY: 178 },
  { x: 110, y: 612, rx: 105, ry: 16, label: 'COPPERLAW REACH', labelY: 528 },
  { x: 310, y: 616, rx: 85, ry: 12, label: '', labelY: 0 },
];

export function drawIsles(ctx, which) {
  for (const isle of ISLES) {
    if (which === 'sail' && isle.x === 310) continue;
    if (which === 'battle' && isle.label === '') {
      // The third isle only appears on the battle chart, under the AFTER pill.
    }
    ctx.fillStyle = PALETTE.parch;
    ctx.beginPath();
    ctx.ellipse(isle.x, isle.y, isle.rx, isle.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    for (const dotX of [isle.x - 48, isle.x, isle.x + 48]) {
      ctx.beginPath();
      ctx.arc(dotX, isle.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = PALETTE.goldDeep;
    ctx.beginPath();
    ctx.arc(isle.x, isle.y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    if (isle.label) {
      // On the battle shot the BEFORE pill sits where MARROW CAY's label
      // normally goes, so the label drops below its isle instead.
      const labelY = which === 'battle' && isle.label === 'MARROW CAY' ? 292 : isle.labelY;
      ctx.fillStyle = PALETTE.cream;
      noteText(ctx, isle.label, isle.x - isle.rx + 4, labelY, 'left', FONTS.label);
    }
  }
}
