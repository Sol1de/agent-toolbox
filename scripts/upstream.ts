import fs from 'node:fs';
import path from 'node:path';

const file = path.join(import.meta.dirname, '..', 'skills', 'upstream.tsv');

export type Upstream = { skill: string; repo: string; path: string; commit: string };

export function readUpstream(): Upstream[] {
  return fs.readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.trim() && !line.startsWith('#'))
    .map((line) => {
      const [skill, repo, sub, commit, ...rest] = line.split('\t');
      if (!commit || rest.length || !/^[0-9a-f]{7,40}$/.test(commit)) {
        throw new Error(`upstream.tsv, ligne invalide : ${line}`);
      }
      return { skill, repo, path: sub, commit };
    });
}
