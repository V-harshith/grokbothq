// Runs after `next build` (output: "export"). Tidies out/ for Cloudflare static assets and fails the
// build if the result would not fit the Workers free plan's asset limits.
//
// 1. Removes the React Server Component payload files (*.txt) that the export writes next to every
//    page. Links are plain anchors (src/components/link.tsx), so nothing requests them, and keeping
//    them would double the file count.
// 2. Checks the file count (free plan: 20,000 files per deploy) and the largest file (25 MiB).
import { readdirSync, readFileSync, statSync, rmSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const MAX_FILES = 20_000;
const MAX_BYTES = 25 * 1024 * 1024;

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, files);
    else files.push(p);
  }
  return files;
}

// An RSC payload starts with a hex row id and a colon ("0:", "1:I[...]"), or a bare colon
// (":HL[...]"). Real text files
// (robots.txt, llms.txt, the IndexNow key file) do not.
const isRscPayload = (file) => {
  if (!file.endsWith(".txt")) return false;
  const head = readFileSync(file, { encoding: "utf8" }).slice(0, 24);
  return /^[0-9a-f]*:/.test(head);
};

// Remove directories left empty once their payloads are gone.
const pruneEmpty = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) pruneEmpty(p);
  }
  if (dir !== OUT && readdirSync(dir).length === 0) rmSync(dir, { recursive: true });
};

let removed = 0;
for (const file of walk(OUT)) {
  if (isRscPayload(file)) {
    rmSync(file);
    removed += 1;
  }
}

const files = walk(OUT);
let largest = { file: "", size: 0 };
for (const f of files) {
  const { size } = statSync(f);
  if (size > largest.size) largest = { file: relative(OUT, f), size };
}

console.log(`postbuild: removed ${removed} RSC payload files`);
pruneEmpty(OUT);
console.log(`postbuild: ${files.length} files in out/, largest ${largest.file} (${(largest.size / 1024 / 1024).toFixed(2)} MiB)`);

if (files.length > MAX_FILES) {
  console.error(`postbuild: ${files.length} files is over the ${MAX_FILES}-file limit for static assets on the free plan`);
  process.exit(1);
}
if (largest.size > MAX_BYTES) {
  console.error(`postbuild: ${largest.file} is over the 25 MiB per-file limit`);
  process.exit(1);
}
