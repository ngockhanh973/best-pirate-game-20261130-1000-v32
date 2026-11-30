// One voyage state, driven only by real keys. Every screenshot is a render of
// this state after a fixed key sequence — never a separately drawn scene — so
// the numbers on the pictures always agree with the numbers the game computes.
import { CANON } from './tokens.js';

export function freshState() {
  return {
    screen: 'sail', gold: CANON.startGold, cacao: CANON.startCacao,
    powder: CANON.startPowder, crew: CANON.crew, hull: CANON.hullStart,
    heel: CANON.heelStart, speed: CANON.speedStart, wind: CANON.windStart,
    windKnots: 14, reload: CANON.reloadStart, ballast: CANON.ballastStart,
    ports: CANON.portsStart, kills: 0, enemyHull: 100, picked: 1,
    bought: false, dumped: false, struck: false, message: '',
  };
}

// Buy the picked port card. Card 1 is cacao, 2 is powder, 3 is crew.
export function buyPicked(state) {
  if (state.screen !== 'port' || state.bought) return false;
  if (state.picked === 1) {
    state.gold -= CANON.portCost; state.cacao += CANON.boughtCacao;
    state.heel = CANON.heelPort; state.speed = CANON.speedPort;
  } else if (state.picked === 2) {
    state.gold -= 140; state.powder += 8; state.reload = 1.6; state.heel = 17;
  } else {
    state.gold -= 200; state.crew += 6; state.reload = 2.6; state.speed = 9.8;
  }
  state.bought = true; state.message = 'BOUGHT';
  return true;
}

// Dump six crates overboard: the ship levels, speeds up, ballast settles at 60t.
export function dumpCargo(state) {
  if (state.screen !== 'battle' || state.dumped) return false;
  state.cacao -= CANON.dumpedCrates; state.heel = CANON.heelAfter;
  state.speed = CANON.speedAfter; state.wind = CANON.windAfter;
  state.windKnots = 18; state.ballast = CANON.ballastAfter; state.dumped = true;
  return true;
}

// Fire two volleys: powder 8 → 6, prize +1,400g, one kill, enemy hull 42%.
export function fireGuns(state) {
  if (state.screen !== 'battle' || state.struck || state.powder < 2) return false;
  state.powder -= 2; state.gold += CANON.prizeGold; state.kills = CANON.killsAfter;
  state.enemyHull = CANON.enemyHullAfter; state.hull = CANON.hullAfter;
  state.reload = CANON.reloadAfter; state.ports = CANON.portsAfter; state.struck = true;
  return true;
}

// The one key handler: live play and the screenshot presets share it exactly.
export function applyKey(state, key) {
  const upper = String(key).toUpperCase();
  if (upper === 'R') { Object.assign(state, freshState()); return 'restart'; }
  if (state.screen === 'sail') {
    if (upper === 'D') state.screen = 'port';
    else if (upper === 'ARROWLEFT') state.heel = Math.max(5, state.heel - 1);
    else if (upper === 'ARROWRIGHT') state.heel = Math.min(25, state.heel + 1);
    else if (upper === 'W') state.speed = Math.min(12, +(state.speed + 0.2).toFixed(1));
    else if (upper === 'S') state.speed = Math.max(4, +(state.speed - 0.2).toFixed(1));
    return state.screen;
  }
  if (state.screen === 'port') {
    if (upper === '1' || upper === '2' || upper === '3') state.picked = Number(upper);
    else if (upper === 'ENTER') buyPicked(state);
    else if (upper === 'D') state.screen = 'battle';
    return state.screen;
  }
  if (state.screen === 'battle') {
    if (upper === 'C') dumpCargo(state);
    else if (upper === ' ' || upper === 'SPACE') fireGuns(state);
    else if (upper === 'D') state.screen = 'tally';
    else if (upper === 'A') state.heel = Math.max(5, state.heel - 1);
    return state.screen;
  }
  return state.screen;
}

// The tally the ledger shows: start − port + prize + cargo − wages.
export function tallyRows() {
  return [
    { label: 'START GOLD', value: CANON.startGold },
    { label: 'PORT: CACAO', value: -CANON.portCost },
    { label: 'PRIZE', value: CANON.prizeGold },
    { label: 'CARGO SOLD 18 crates', value: CANON.cargoGold },
    { label: 'CREW WAGES 24 hands', value: -CANON.wagesGold },
  ];
}

export function formatGold(value) {
  return Math.abs(value).toLocaleString('en-US');
}

export function signedGold(value) {
  return (value < 0 ? '−' : value > 0 ? '+' : '') + formatGold(value);
}
