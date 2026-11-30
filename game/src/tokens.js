// VELVETDUSK — the dusk identity for this entry: plum sky, deep teal sea,
// parchment panels, one gold cannon arc as the single bold note. Everything on
// screen reads its words and numbers from these constants, never from literals
// scattered through the drawing modules.
export const IDENTITY = 'VELVETDUSK';
export const SHIP_NAME = 'VELVET MERIDIAN';
export const ENEMY_NAME = 'CRIMSON SLOOP';
export const PORT_NAMES = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'WRECKBELL', 'BLACKTIDE'];
export const ISLE_NAMES = ['MARROW CAY', 'COPPERLAW REACH'];

export const PALETTE = {
  seaDeep: '#0B3233',
  sea: '#0E3F3E',
  seaLine: 'rgba(246, 238, 214, 0.07)',
  wave: '#2E7D74',
  skyTop: '#2E1838',
  skyMid: '#7A2E4B',
  horizon: '#E07B39',
  parch: '#F2E2B6',
  parchDeep: '#E3C98F',
  ink: '#2A1A12',
  inkSoft: '#5A3A22',
  gold: '#E8B34B',
  goldDeep: '#C98A2B',
  crimson: '#C0392B',
  redDark: '#8E1F1A',
  redBright: '#E2574C',
  sail: '#F6EED6',
  cream: '#F6EED6',
  moon: '#FBF3D9',
};

export const FONTS = {
  title: "bold 30px Georgia, 'Times New Roman', serif",
  big: "bold 54px Georgia, 'Times New Roman', serif",
  panel: "bold 26px Georgia, 'Times New Roman', serif",
  label: "bold 17px Georgia, 'Times New Roman', serif",
  small: "15px Georgia, 'Times New Roman', serif",
  tiny: "bold 13px Georgia, 'Times New Roman', serif",
};

// The voyage canon. Gold 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860
// (+640 −240). Prize = 100 hull × 14g. Cargo = 18×35 + 2×5 = 640.
// Wages = 24×10 = 240. Never print a profit line anywhere.
export const CANON = {
  startGold: 1240,
  portCost: 180,
  afterPortGold: 1060,
  prizeGold: 1400,
  afterBattleGold: 2460,
  cargoGold: 640,
  wagesGold: 240,
  finalGold: 2860,
  startCacao: 12,
  boughtCacao: 12,
  dumpedCrates: 6,
  afterBattleCacao: 18,
  startPowder: 8,
  afterBattlePowder: 6,
  crew: 24,
  hullStart: 100,
  hullAfter: 31,
  heelStart: 14,
  heelPort: 20,
  heelAfter: 9,
  speedStart: 9.2,
  speedPort: 7.8,
  speedAfter: 8.4,
  windStart: 'NW 14',
  windAfter: 'W 18',
  reloadStart: 3.6,
  reloadAfter: 4.1,
  ballastStart: 44,
  ballastAfter: 60,
  ballastMax: 120,
  enemyHullAfter: 42,
  portsStart: 1,
  portsAfter: 2,
  killsAfter: 1,
};

export const SCREEN = { width: 1280, height: 800, skyHeight: 110 };
export const RINGS = { centreX: 640, centreY: 360, radii: [55, 108, 162] };
