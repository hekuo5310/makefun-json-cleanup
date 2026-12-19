// JSON Cleanup Sprint: the judged text is a Node program (code alone is
// weighed: correctness first, then efficiency, then clarity).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One pass with a Map keeps the first record per id in O(n); the numeric
// comparator handles negative ids; every other field rides along untouched.
// Verified locally on duplicates, negatives and the empty array.
const entry = [
  "// Keep the first record per id, sort by ascending numeric id, keep all fields.",
  "const fs = require('fs');",
  "const rows = JSON.parse(fs.readFileSync(0, 'utf8') || '[]');",
  'const first = new Map();',
  'for (const row of rows) if (!first.has(row.id)) first.set(row.id, row);',
  'const out = [...first.values()].sort((a, b) => a.id - b.id);',
  'process.stdout.write(JSON.stringify(out));',
].join('\n');

const cap = 1000;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
