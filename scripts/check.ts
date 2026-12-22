// Checks the skills, mcp.json and upstream.tsv.
import fs from 'node:fs';
import path from 'node:path';
import { readUpstream } from './upstream.ts';

const root = path.join(import.meta.dirname, '..');
const skills = path.join(root, 'skills');
const errors: string[] = [];

for (const entry of fs.readdirSync(skills, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const file = path.join(skills, entry.name, 'SKILL.md');
  if (!fs.existsSync(file)) {
    errors.push(`${entry.name}: missing SKILL.md`);
    continue;
  }
  const header = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const name = header.match(/^name:\s*["']?([^"'\r\n]+)/m)?.[1].trim();
  if (name !== entry.name) errors.push(`${entry.name}: "name" must match the folder name`);
  if (!/^description:\s*\S/m.test(header)) errors.push(`${entry.name}: missing "description"`);
}

const { mcpServers }: { mcpServers: Record<string, { url?: string; command?: string }> } =
  JSON.parse(fs.readFileSync(path.join(root, 'mcp.json'), 'utf8'));
for (const [name, server] of Object.entries(mcpServers)) {
  if (!server.url && !server.command) errors.push(`mcp.json, ${name}: "url" or "command" required`);
}

for (const { skill } of readUpstream()) {
  const dir = path.join(skills, skill);
  if (!fs.existsSync(dir)) errors.push(`upstream.tsv: missing skill: ${skill}`);
  else if (!fs.readdirSync(dir).some((f) => f.startsWith('LICENSE'))) errors.push(`${skill}: missing LICENSE`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('ok');
