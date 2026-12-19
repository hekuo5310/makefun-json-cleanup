// First Wins, Sorted — entry for u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "// Keep the first record per id, sort by ascending numeric id, keep all fields.\nconst fs = require('fs');\nconst rows = JSON.parse(fs.readFileSync(0, 'utf8') || '[]');\nconst first = new Map();\nfor (const row of rows) if (!first.has(row.id)) first.set(row.id, row);\nconst out = [...first.values()].sort((a, b) => a.id - b.id);\nprocess.stdout.write(JSON.stringify(out));";
const cap = 1000;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
