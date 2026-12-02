// Entry program for the make.fun bounty "Quote-Tweet HanifF's Post: X Engagement Race".
// The entry itself is the quote-tweet on X; this program only hands its address to the gate.
// It reads POST.json from the repository root, checks that it names one X post, and writes
// the same bytes to the output directory. No network, no clock, no randomness: two runs
// over the same POST.json always produce identical output.
//
// Local run, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(botDir, 'POST.json');
const raw = readFileSync(postPath);

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch {
  console.error('POST.json is not valid JSON');
  process.exit(1);
}

const url =
  parsed !== null && typeof parsed === 'object' && 'url' in parsed
    ? (parsed as { url: unknown }).url
    : undefined;

const postAddress =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/\d+([?#].*)?$/;

if (typeof url !== 'string' || !postAddress.test(url)) {
  console.error('POST.json must name one X post address, like https://x.com/<handle>/status/<id>');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POST.json'), raw);
