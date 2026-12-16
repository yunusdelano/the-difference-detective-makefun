// Hand-in program for The Difference Detective (make.fun spot-the-difference bounty).
//
// The grader runs this file with Node 22, standard library only, in a fresh
// container: the repository is read-only, /output is writable, there is no
// network, and the run must finish well inside 10 seconds. It runs twice and
// both runs must produce byte-identical output, so nothing here may depend on
// the clock, randomness, or filesystem iteration order.
//
// What it does, in order:
//   1. Copies game/ (the static game) into <output>/game.
//   2. Copies screenshots/ (the cover first, by name) into <output>/screenshots.
//   3. Builds <output>/dossier.json with buildDossier from the kit's vendored
//      library, under the same caps the gate scorer applies.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The gate's caps, from the kit RULES: the dossier text is capped at
// 163,840 bytes (160 KiB); screenshots are at most 4 files of 256 KiB each;
// game/ holds at most 993 entries and 48 MiB, with paths up to 1,000 bytes.
// Only text_max_bytes shapes the dossier bytes; the rest make buildDossier
// refuse locally exactly what the scorer would refuse after submission.
const gateCaps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1_000,
};

function handIn(): void {
  mkdirSync(outputDir, { recursive: true });

  // Clear only the three things this program owns, so a local re-run into the
  // same directory cannot leave stale files behind; the grader's /output
  // starts empty either way.
  for (const owned of ['game', 'screenshots', 'dossier.json']) {
    rmSync(join(outputDir, owned), { recursive: true, force: true });
  }

  const gameSource = join(repoRoot, 'game');
  if (!existsSync(join(gameSource, 'index.html'))) {
    throw new Error(`game/index.html is missing under ${repoRoot}; nothing to hand in`);
  }
  cpSync(gameSource, join(outputDir, 'game'), { recursive: true });

  const shotsSource = join(repoRoot, 'screenshots');
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  if (existsSync(shotsSource)) {
    cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
  }

  // buildDossier reads the copied tree back from the output directory, so the
  // dossier describes exactly the bytes being handed in.
  const dossier = buildDossier(outputDir, gateCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`handed in game/, screenshots/ and dossier.json (${dossier.length} bytes) to ${outputDir}`);
}

try {
  handIn();
} catch (err) {
  if (err instanceof DossierError) {
    // A cap refusal: name it plainly and fail, rather than hand in an entry
    // the gate would mark invalid.
    console.error(`dossier refused (${err.limit ?? 'rule'}): ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
