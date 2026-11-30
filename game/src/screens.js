// The four screens, painted in draw order: sky and sea first, then the ships
// and arcs, then the panels, the help line and the footer last — so no panel
// ever hides a ship and no ship ever hides a label it must not cover.
import { drawSky } from './sky.js';
import { drawMoon, drawMoonAt } from './moon.js';
import { drawSea } from './sea.js';
import { drawShimmer } from './shimmer.js';
import { drawWake } from './wake.js';
import { drawIsles } from './isles.js';
import { drawShip } from './ship.js';
import { drawSloop, drawSloopLabel, SLOOP } from './sloop.js';
import { drawRings, drawMissX, drawRedArc, drawGoldArc } from './arcs.js';
import { drawChart } from './chart.js';
import { drawCompass } from './compass.js';
import { drawGoldPanel, drawHelmPanel, footerIdentity } from './panels.js';
import { drawPill, drawPillLeft } from './pills.js';
import { drawBallast } from './ballast.js';
import { drawCrates, drawDumpHint } from './crates.js';
import { drawBeforePill, drawDumpBanner, drawAfterPill, drawEnemyHullPill, drawStruckPill, drawMissPill, drawEnemyDistancePill } from './banner.js';
import { drawSailLabels, drawBattleLabels, drawShipNameSmall } from './labels.js';
import { drawPortScreen } from './pick.js';
import { drawTally } from './tally.js';
import { drawHelp } from './help.js';
import { FONTS } from './tokens.js';

export function drawFooter(ctx, state, struck) {
  drawPillLeft(ctx, 20, 756, 360, 36, footerIdentity(), FONTS.small);
  drawBallast(ctx, 396, 756, 430, 36, state);
  if (struck) drawStruckPill(ctx);
}

function drawSeaScene(ctx, state) {
  drawSky(ctx);
  drawMoon(ctx);
  drawSea(ctx);
  drawShimmer(ctx, 505);
}

export function drawSail(ctx, state) {
  drawSeaScene(ctx, state);
  drawWake(ctx, 150, 490);
  drawIsles(ctx, 'sail');
  drawShip(ctx, state.heel);
  drawRings(ctx);
  drawRedArc(ctx);
  drawMissX(ctx);
  drawMissPill(ctx);
  drawSloop(ctx, SLOOP.x, SLOOP.y, 1);
  drawSloopLabel(ctx, 950, SLOOP.labelY);
  drawSailLabels(ctx);
  drawEnemyDistancePill(ctx, 'ENEMY 2.1 nm', 545, 548);
  drawCompass(ctx, state.wind);
  drawChart(ctx, { x: 852, y: 498, w: 408, h: 212 }, false);
  drawGoldPanel(ctx, state);
  drawHelmPanel(ctx, state);
  drawHelp(ctx);
  drawFooter(ctx, state, false);
}

export function drawPort(ctx, state) {
  drawSky(ctx);
  drawMoonAt(ctx, 70, 58, 40);
  drawSea(ctx);
  drawPortScreen(ctx, state);
  ctx.save();
  ctx.translate(230, 655);
  ctx.scale(0.45, 0.45);
  ctx.translate(-360, -448);
  drawShip(ctx, state.heel);
  ctx.restore();
  drawShipNameSmall(ctx, 230, 700);
  drawSloop(ctx, 880, 560, 0.9);
  drawSloopLabel(ctx, 988, 690);
  drawPill(ctx, 918, 702, 140, 34, 'SAIL ON');
  drawHelp(ctx);
  drawFooter(ctx, state, false);
}

export function drawBattle(ctx, state) {
  drawSeaScene(ctx, state);
  drawWake(ctx, 150, 490);
  drawIsles(ctx, 'battle');
  drawShip(ctx, state.heel);
  drawRings(ctx);
  drawRedArc(ctx);
  drawMissX(ctx);
  drawGoldArc(ctx);
  drawBeforePill(ctx);
  drawDumpBanner(ctx);
  drawAfterPill(ctx);
  drawEnemyHullPill(ctx, state);
  drawCrates(ctx);
  drawDumpHint(ctx);
  drawPill(ctx, 460, 640, 140, 36, '−29 ×2');
  drawBattleLabels(ctx);
  drawSloop(ctx, SLOOP.x, SLOOP.y, 1);
  drawSloopLabel(ctx, 950, SLOOP.labelY);
  drawCompass(ctx, state.wind);
  drawChart(ctx, { x: 852, y: 498, w: 408, h: 212 }, false);
  drawGoldPanel(ctx, state);
  drawHelmPanel(ctx, state);
  drawHelp(ctx);
  drawFooter(ctx, state, true);
}

export function drawTallyScreen(ctx, state) {
  drawSky(ctx);
  drawSea(ctx);
  drawMoonAt(ctx, 640, 26, 30);
  drawTally(ctx, state);
  drawHelp(ctx);
  drawFooter(ctx, state, false);
}
