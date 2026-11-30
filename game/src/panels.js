// The two parchment panels. Left: ship name, gold, hull bar, and the crew
// line — one ink colour only, so shot 1 and shot 3 read identically. Right:
// the helm — heel, speed, and wind WITH its "kt" unit on both shots.
import { PALETTE, FONTS, SHIP_NAME, IDENTITY } from './tokens.js';
import { noteText, noteRect } from './layout.js';
import { formatGold } from './state.js';

export const LEFT_PANEL = { x: 20, y: 12, w: 430, h: 118 };
export const HELM_PANEL = { x: 852, y: 12, w: 408, h: 118 };

export function drawPanelBox(ctx, box) {
  ctx.fillStyle = PALETTE.parch;
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.stroke();
  noteRect('panel', box.x, box.y, box.w, box.h, 'panel');
}

export function drawGoldPanel(ctx, state) {
  drawPanelBox(ctx, LEFT_PANEL);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, SHIP_NAME, LEFT_PANEL.x + 20, LEFT_PANEL.y + 34, 'left', FONTS.title);
  noteText(ctx, 'GOLD ' + formatGold(state.gold), LEFT_PANEL.x + 20, LEFT_PANEL.y + 68, 'left', FONTS.panel);
  noteText(ctx, 'HULL ' + state.hull + '%', LEFT_PANEL.x + 20, LEFT_PANEL.y + 96, 'left', FONTS.small);
  drawHullBar(ctx, LEFT_PANEL.x + 108, LEFT_PANEL.y + 84, 150, state.hull);
  // One ink colour for the whole crew line, on every shot.
  ctx.fillStyle = PALETTE.ink;
  noteText(
    ctx,
    'CREW ' + state.crew + ' · CACAO ' + state.cacao + ' · POWDER ' + state.powder,
    LEFT_PANEL.x + 20,
    LEFT_PANEL.y + 114,
    'left',
    FONTS.small,
  );
}

export function drawHullBar(ctx, x, y, width, hull) {
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.fillRect(x, y, width, 13);
  ctx.strokeRect(x, y, width, 13);
  ctx.fillStyle = hull > 50 ? '#2E7D74' : PALETTE.crimson;
  ctx.fillRect(x + 1, y + 1, Math.max(0, (width - 2) * hull / 100), 11);
}

export function drawHelmPanel(ctx, state) {
  drawPanelBox(ctx, HELM_PANEL);
  ctx.fillStyle = PALETTE.ink;
  noteText(ctx, 'HEEL ' + state.heel + '°', HELM_PANEL.x + 20, HELM_PANEL.y + 34, 'left', FONTS.panel);
  noteText(ctx, 'SPEED ' + state.speed.toFixed(1) + ' kn', HELM_PANEL.x + 20, HELM_PANEL.y + 66, 'left', FONTS.panel);
  // Wind always carries its unit: "WIND NW 14 kt", "WIND W 18 kt".
  noteText(ctx, 'WIND ' + state.wind + ' kt', HELM_PANEL.x + 20, HELM_PANEL.y + 98, 'left', FONTS.panel);
  noteText(
    ctx,
    'Reload ' + state.reload.toFixed(1) + 's · Kills ' + state.kills + ' · Ports ' + state.ports + '/6',
    HELM_PANEL.x + 20,
    HELM_PANEL.y + 114,
    'left',
    FONTS.small,
  );
}

export function footerIdentity() {
  return 'CHART OF THE SIX PORTS — ' + IDENTITY;
}
