// TrueDeal — a Black Friday deal finder, entered in make.fun's
// black-friday-deal-finder-01 bounty (Node 22, standard library only).
//
// The site itself is the app/ folder beside this file: plain static files a
// browser opens at app/index.html. Nothing it runs, styles or shows loads over
// the network; every deal it lists lives in app/deals.js, and each deal links
// out to its store with a plain <a href>.
//
// This program hands the site in: it copies app/ and screenshots/ to /output
// and writes /output/dossier.json with the vendored make.fun library
// (vendor/makefun-frontend.ts, byte for byte the kit's copy — the scorer
// rebuilds the dossier with its own copy and compares).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// The caps mirror the scorer's own (reference/gate.json): at most 4
// screenshots of at most 256 KiB each, at most 993 files and directories in
// app/ and 16 MiB of app files, and a 160 KiB cap on the dossier's text.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
