// The port screen: three cards, pick one of three. Cacao is the voyage's
// real pick — +12 crates for 180g, heel 14° → 20° — and the picked card wears
// the check tab. The bottom strip shows the hold as it stands right now.
import { PALETTE, FONTS, CANON } from './tokens.js';
import { noteText, noteRect } from './layout.js';
import { drawPill, drawPillLeft } from './pills.js';
import { formatGold } from './state.js';

const CARDS = [
  {
    pick: 1, name: 'CACAO', qty: '+12 crates', price: '−180g',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
  },
  {
    pick: 2, name: 'POWDER', qty: '+8 kegs', price: '−140g',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
  },
  {
    pick: 3, name: 'CREW', qty: '+6 hands', price: '−200g',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
  },
];

export function drawPortScreen(ctx, state) {
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, 'COPPERLAW REACH', 640, 66, 'center', "bold 46px Georgia, 'Times New Roman', serif");
  ctx.fillStyle = PALETTE.cream;
  noteText(ctx, 'Cheap cacao — load deep, sell far.', 640, 102, 'center', "italic 18px Georgia, 'Times New Roman', serif");
  ctx.fillStyle = PALETTE.gold;
  noteText(ctx, 'PICK 1 OF 3 — GOLD ' + formatGold(state.gold), 640, 140, 'center', "bold 22px Georgia, 'Times New Roman', serif");
  drawPill(ctx, 880, 156, 230, 36, 'ENEMY 4.5 nm', FONTS.label);
  for (const card of CARDS) {
    drawPortCard(ctx, card, state.picked === card.pick, state.bought && state.picked === card.pick);
  }
  ctx.fillStyle = PALETTE.parch;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(400, 640, 480, 58, 29);
  ctx.fill();
  ctx.stroke();
  noteRect('pill', 400, 640, 480, 58, 'hold-now');
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, 'HEEL 14° → 20°', 640, 664, 'center', FONTS.label);
  noteText(ctx, 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 690, 'center', FONTS.small);
}

export function drawPortCard(ctx, card, picked, bought) {
  const x = 145 + (card.pick - 1) * 380;
  const y = 212;
  const w = 230;
  const h = 350;
  ctx.fillStyle = PALETTE.parch;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  noteRect('port-card', x, y, w, h, card.name);
  if (picked) {
    drawPill(ctx, x + 60, y - 13, 110, 26, '✓ PICKED', FONTS.tiny, PALETTE.gold);
  }
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, card.name, x + w / 2, y + 62, 'center', "bold 30px Georgia, 'Times New Roman', serif");
  ctx.fillStyle = PALETTE.crimson;
  noteText(ctx, card.qty, x + w / 2, y + 92, 'center', FONTS.small);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, card.price, x + w / 2, y + 158, 'center', "bold 44px Georgia, 'Times New Roman', serif");
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 24, y + 188);
  ctx.lineTo(x + w - 24, y + 188);
  ctx.stroke();
  card.lines.forEach((line, index) => {
    noteText(ctx, line, x + w / 2, y + 222 + index * 30, 'center', FONTS.small);
  });
  noteText(ctx, 'Press ' + card.pick + ' · ENTER to buy', x + w / 2, y + 322, 'center', FONTS.small);
  if (bought) {
    ctx.fillStyle = PALETTE.crimson;
    noteText(ctx, 'BOUGHT', x + w / 2, y + 40, 'center', FONTS.tiny);
  }
}
