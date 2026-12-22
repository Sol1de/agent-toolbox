// Usage: node scripts/upstream-diff.ts [skill...]
// Shows what changed upstream since the imported commit. Modifies nothing.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readUpstream } from './upstream.ts';

const only = process.argv.slice(2);
const rows = readUpstream().filter((row) => !only.length || only.includes(row.skill));
if (!rows.length) console.log('no imported skill to compare');

for (const { skill, repo, path: sub, commit } of rows) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'upstream-'));
  const git = (...args: string[]) => execFileSync('git', args, { stdio: 'inherit' });
  try {
    console.log(`\n=== ${skill} (${repo})`);
    git('clone', '--quiet', '--filter=blob:none', '--no-checkout', '--', repo, tmp);
    git('-C', tmp, '--no-pager', 'diff', commit, 'HEAD', '--', sub);
  } catch {
    console.error(`failed: ${skill}`);
    process.exitCode = 1;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
