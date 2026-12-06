// ECHO CHAIN — hand-in program.
//
// Copies the playable game and its screenshots into the grader's output
// directory, then writes the dossier the gate scorer compares byte for byte.
// Node 22, standard library only; nothing here touches the network.
//
// Run from the repository root: `node main.ts`.
// Outside the grader, MAKEFUN_OUTPUT_DIR picks the output directory;
// inside the grader the default /output is used.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// The house caps for this bounty (best-game-01's gate): the dossier text
// holds at most 160 KiB, at most four screenshots of at most 256 KiB each,
// game/ at most 993 entries and 48 MiB, paths at most 1,000 UTF-8 bytes.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// The two folders the entry hands in, copied whole from the repository.
const HAND_IN_FOLDERS = ['game', 'screenshots'] as const;

// The repository root is the folder this file lives in.
function repoRoot(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// Drop a previous copy of one handed-in folder (or dossier) from the
// output directory, so a stale file can never leak into the hand-in.
function dropOld(out: string, name: string): void {
  const target = join(out, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}

function stageFolder(root: string, out: string, name: string): void {
  const from = join(root, name);
  const to = join(out, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ in the repository at ${from}`);
  cpSync(from, to, { recursive: true });
}

function handIn(): void {
  const root = repoRoot();
  const out = outputDir();
  mkdirSync(out, { recursive: true });
  for (const folder of HAND_IN_FOLDERS) {
    dropOld(out, folder);
    stageFolder(root, out, folder);
  }
  dropOld(out, 'dossier.json');
  const dossier = buildDossier(out, DOSSIER_CAPS);
  const dossierPath = join(out, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  console.log(`handed in ${HAND_IN_FOLDERS.join(' + ')} and dossier.json (${dossier.length} bytes) to ${out}`);
}

try {
  handIn();
} catch (err) {
  console.error(`main.ts: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
