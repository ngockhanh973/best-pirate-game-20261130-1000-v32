// Screenshot staging: each shot is one fresh voyage played forward with the
// same keys a player presses. Shot 3 is the whole point of this version — it
// plays D, 1, ENTER, D, C, SPACE, so the frame it renders is the AFTER-battle
// state: GOLD 2,460, CACAO 18, POWDER 6. Never a hand-set preset.
import { freshState, applyKey } from './state.js';

export const SHOT_KEYS = {
  1: [],
  2: ['D'],
  3: ['D', '1', 'ENTER', 'D', 'C', 'SPACE'],
  4: ['D', '1', 'ENTER', 'D', 'C', 'SPACE', 'D'],
};

export function stageShot(number) {
  const state = freshState();
  const keys = SHOT_KEYS[number] || [];
  for (const key of keys) applyKey(state, key);
  return { state, screen: state.screen };
}

export function shotStateSummary(state) {
  return {
    screen: state.screen,
    gold: state.gold,
    cacao: state.cacao,
    powder: state.powder,
    hull: state.hull,
    heel: state.heel,
    speed: state.speed,
    wind: state.wind,
    kills: state.kills,
    ports: state.ports,
    ballast: state.ballast,
    enemyHull: state.enemyHull,
    dumped: state.dumped,
    struck: state.struck,
  };
}
