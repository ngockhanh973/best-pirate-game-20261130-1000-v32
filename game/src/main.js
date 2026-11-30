// Entry point: one canvas, one state, four screens. A `?shot=N` URL stages
// that shot's key sequence and paints it; live keys play the same state, so a
// screenshot can never disagree with the game. `?probe=A,B,C` runs keys and
// reports the resulting state into #probe for the measuring script.
import { SCREEN } from './tokens.js';
import { freshState, applyKey } from './state.js';
import { stageShot, shotStateSummary } from './shots.js';
import { clearLayout, layoutLog } from './layout.js';
import { drawSail, drawPort, drawBattle, drawTallyScreen } from './screens.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = SCREEN.width;
canvas.height = SCREEN.height;

let liveState = freshState();

export function drawScreen(state) {
  clearLayout();
  if (state.screen === 'port') drawPort(ctx, state);
  else if (state.screen === 'battle') drawBattle(ctx, state);
  else if (state.screen === 'tally') drawTallyScreen(ctx, state);
  else drawSail(ctx, state);
  document.getElementById('layout').textContent = JSON.stringify(layoutLog);
  return shotStateSummary(state);
}

const params = new URLSearchParams(window.location.search);
const probe = params.get('probe');
if (probe) {
  for (const key of probe.split(',')) applyKey(liveState, key === 'SPACE' ? ' ' : key);
  const summary = drawScreen(liveState);
  document.getElementById('probe').textContent = JSON.stringify(summary);
} else if (params.get('shot')) {
  liveState = stageShot(Number(params.get('shot'))).state;
  drawScreen(liveState);
} else {
  drawScreen(liveState);
}

window.addEventListener('keydown', (event) => {
  if ([' ', 'ArrowLeft', 'ArrowRight'].includes(event.key)) event.preventDefault();
  applyKey(liveState, event.key);
  drawScreen(liveState);
});
canvas.addEventListener('click', () => canvas.focus());
