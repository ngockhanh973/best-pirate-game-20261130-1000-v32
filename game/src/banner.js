// Banners and pills of the battle shot: the BEFORE pill (clean, no streak
// through its words), the red DUMP banner, the AFTER pill, and the STRUCK
// prize pill in the footer. The DUMP banner sits left of the red arc's path.
import { PALETTE, FONTS } from './tokens.js';
import { noteText, noteRect } from './layout.js';
import { drawPill } from './pills.js';

export function drawBeforePill(ctx) {
  drawPill(ctx, 15, 168, 200, 36, 'BEFORE — HEEL 20° · WIDE', FONTS.small);
}

export function drawDumpBanner(ctx) {
  const x = 235;
  const y = 138;
  const w = 270;
  const h = 44;
  ctx.fillStyle = PALETTE.crimson;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  noteRect('banner', x, y, w, h, 'dump');
  ctx.fillStyle = '#FFFFFF';
  noteText(ctx, 'DUMP CARGO TO LEVEL GUNS', x + w / 2, y + 19, 'center', FONTS.tiny);
  noteText(ctx, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', x + w / 2, y + 37, 'center', FONTS.tiny);
}

export function drawAfterPill(ctx) {
  drawPill(ctx, 180, 566, 320, 34, 'AFTER DUMP — HEEL 9° · ON TARGET', FONTS.label);
}

export function drawEnemyHullPill(ctx, state) {
  drawPill(ctx, 516, 566, 200, 34, 'ENEMY HULL ' + state.enemyHull + '%', FONTS.label);
}

export function drawStruckPill(ctx) {
  drawPill(ctx, 852, 748, 408, 36, 'STRUCK — PRIZE +1,400g', FONTS.label);
}

export function drawMissPill(ctx) {
  drawPill(ctx, 170, 132, 330, 36, 'ARC BENDS WITH HEEL — MISS', FONTS.label);
}

export function drawEnemyDistancePill(ctx, text, x, y) {
  drawPill(ctx, x, y, 190, 36, text, FONTS.label);
}
