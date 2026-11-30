// Velvet Meridian entrypoint (Node 22, standard library only). The game is
// the static files under game/ plus the four screenshots/ renders; this file
// hands them in. It copies both trees to the output directory and writes
// /output/dossier.json with the vendored make.fun library, refusing loudly
// (and listing every refusal) when a gate cap is over.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Plain recursive copy (directories, files, nothing else): the game tree is
// small, and an explicit walk keeps symlinks and surprises out of the entry.
function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const source = join(from, entry.name);
    const target = join(to, entry.name);
    if (entry.isDirectory()) copyTree(source, target);
    else if (entry.isFile()) copyFileSync(source, target);
  }
}

mkdirSync(out, { recursive: true });
copyTree(join(here, 'game'), join(out, 'game'));
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  copyTree(join(here, 'screenshots'), join(out, 'screenshots'));
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the rest refuse
// an entry the scorer would refuse (more than 4 screenshots or one over
// 256 KiB; game/ over its file, byte or path caps).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// ---- dossier refusals, in full: what buildDossier would stop at, all at once ----

function refusalReport(dir: string): string[] {
  const found: string[] = [];
  const shotsDir = join(dir, 'screenshots');
  const shots = existsSync(shotsDir) ? readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort() : [];
  if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
  if (shots.length > 4) found.push(`dossier cap: screenshots/ has ${shots.length} files (max 4)`);
  for (const name of shots) {
    const size = lstatSync(join(shotsDir, name)).size;
    if (size > DOSSIER_MAX_BYTES) found.push(`dossier cap: screenshots/${name} is ${size} bytes (max ${DOSSIER_MAX_BYTES})`);
    const head = readFileSync(join(shotsDir, name)).subarray(0, 8);
    const isPng = head[0] === 0x89 && head[1] === 0x50;
    const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    if (!isPng && !isJpeg) found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG`);
  }
  let entries = 0;
  let totalBytes = 0;
  const walk = (tree: string, rel: string): void => {
    for (const entry of readdirSync(tree, { withFileTypes: true })) {
      const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
      entries += 1;
      if (Buffer.byteLength(path) > GAME_PATH_MAX_BYTES) found.push(`dossier cap: game/${path} path over ${GAME_PATH_MAX_BYTES} bytes`);
      if (entry.isDirectory()) walk(join(tree, entry.name), path);
      else if (entry.isFile()) totalBytes += lstatSync(join(tree, entry.name)).size;
    }
  };
  const gameDir = join(dir, 'game');
  if (!existsSync(join(gameDir, 'index.html'))) found.push('dossier: game/index.html is missing');
  else if (lstatSync(join(gameDir, 'index.html')).size > INDEX_HTML_MAX_BYTES) {
    found.push(`dossier cap: game/index.html over ${INDEX_HTML_MAX_BYTES} bytes`);
  }
  if (existsSync(gameDir)) walk(gameDir, '');
  if (entries > caps.game_max_files) found.push(`dossier cap: game/ has ${entries} entries (max ${caps.game_max_files})`);
  if (totalBytes > caps.game_max_bytes) found.push(`dossier cap: game/ is ${totalBytes} bytes (max ${caps.game_max_bytes})`);
  return found;
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  const found = refusalReport(out);
  console.error(`main.ts: no dossier.json written: buildDossier refuses this entry (${found.length} reason${found.length === 1 ? '' : 's'}):`);
  for (const line of found) console.error(`  ${line}`);
  console.error(`(buildDossier stopped at the first it met: ${err.message})`);
  process.exitCode = 1;
}
