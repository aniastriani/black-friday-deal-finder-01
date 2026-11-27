// FridayFinds hand-in: copies the deal-finder site and its screenshots into the
// grader's output directory and writes the dossier the judge reads.
//
// The site itself is plain static files under app/ (no build step, no network
// at run time), and the screenshots under screenshots/ are real renders of
// that site taken in a desktop browser and at phone size. Nothing is fetched,
// generated or read from outside this repository while this program runs, so
// two runs write the same bytes. The dossier is written by the kit's vendored
// library, untouched, because the scorer rebuilds it with its own copy and
// compares the two byte for byte.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer enforces on what this program hands in: at most four
// screenshots of 256 KiB each, app/ within 993 files and 16 MiB, and the
// dossier's source text capped at 160 KiB. Staying inside them here means the
// gate sees exactly what this program wrote.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn() {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
  const shots = join(outDir, 'screenshots');
  mkdirSync(shots, { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), shots, { recursive: true });
  }
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, DOSSIER_OPTIONS));
}

handIn();
