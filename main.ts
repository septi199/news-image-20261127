// news-image-20261127 — entry program.
//
// Publishes the bundled front-page image for Friday 27 November 2026
// (~/workspace/news-image-20261127, "THE WORLD" front page) to the
// grader's output directory as entry.png.
//
// Deterministic by design: no network, no randomness, no arguments,
// no image processing at run time. The same bundled bytes are copied
// out on every run, so the two grading runs produce identical output.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_FILE = "entry.png";
const DEFAULT_OUTPUT_DIR = "/output";

interface EntryPaths {
  source: string;
  destination: string;
}

function repoDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
}

function resolveEntryPaths(): EntryPaths {
  const outDir = resolveOutputDir();
  return {
    source: join(repoDir(), OUTPUT_FILE),
    destination: join(outDir, OUTPUT_FILE),
  };
}

function ensureOutputDir(destination: string): void {
  mkdirSync(dirname(destination), { recursive: true });
}

function copyEntry(source: string, destination: string): void {
  copyFileSync(source, destination);
}

// Byte-for-byte check: refuse to report success on a short or
// corrupted copy, since the grader runs this twice and the two
// outputs must agree exactly. Returns the verified byte count.
function verifyCopy(source: string, destination: string): number {
  const sent = readFileSync(source);
  const landed = readFileSync(destination);
  if (!sent.equals(landed)) {
    throw new Error("entry.png copy mismatch: output differs from bundled image");
  }
  return landed.length;
}

function main(): void {
  const { source, destination } = resolveEntryPaths();
  ensureOutputDir(destination);
  copyEntry(source, destination);
  const bytes = verifyCopy(source, destination);
  console.log(`wrote ${destination} (${bytes} bytes)`);
}

main();
