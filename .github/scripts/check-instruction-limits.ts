// Enforces .claude/instruction-limits.json: fails naming every file over the per-file limit.
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

process.chdir(join(import.meta.dirname, '../..'));

interface Limits {
  maxLinesPerFile: number;
  globs: string[];
}

const limits = JSON.parse(readFileSync('.claude/instruction-limits.json', 'utf8')) as Limits;
const files = globSync(limits.globs, { exclude: ['**/node_modules/**', '.claude/worktrees/**'] }).sort();
if (files.length === 0) {
  console.error('No instruction file matched the configured globs.');
  process.exit(1);
}

let failed = false;
for (const file of files) {
  const lines = readFileSync(file, 'utf8').trimEnd().split('\n').length;
  const over = lines > limits.maxLinesPerFile;
  failed ||= over;
  console.log(`${over ? 'FAIL' : 'ok  '} ${String(lines).padStart(4)}  ${file}`);
}

console.log(`limit: ${String(limits.maxLinesPerFile)} lines per file`);
process.exit(failed ? 1 : 0);
