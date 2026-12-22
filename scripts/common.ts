// Steps shared by all systems, safe to run again.
import { execFileSync, execSync, type ExecSyncOptions } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const home = os.homedir();
const windows = process.platform === 'win32';

type Server = { command?: string; args?: string[]; url?: string };

function tools() {
  const conf = path.join(process.env.MISE_CONFIG_DIR ?? path.join(home, '.config', 'mise'), 'conf.d');
  fs.mkdirSync(conf, { recursive: true });
  // Copy, not link: a file symlink needs privileges on Windows.
  fs.copyFileSync(path.join(root, 'tools.toml'), path.join(conf, 'agent-toolbox.toml'));
  execFileSync('mise', ['install'], { stdio: 'inherit' });
}

function skills() {
  const source = path.join(root, 'skills');
  const names = fs.readdirSync(source, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  for (const dir of [path.join(home, '.claude', 'skills'), path.join(home, '.agents', 'skills')]) {
    fs.mkdirSync(dir, { recursive: true });
    // Remove our dead links (renamed or deleted skill).
    for (const name of fs.readdirSync(dir)) {
      const dest = path.join(dir, name);
      if (ownLink(dest, source) && !fs.existsSync(dest)) fs.unlinkSync(dest);
    }
    for (const name of names) {
      const dest = path.join(dir, name);
      if (ownLink(dest, source)) continue;
      if (fs.lstatSync(dest, { throwIfNoEntry: false })) {
        console.warn(`skipped, already exists: ${dest}`);
        continue;
      }
      // 'junction': no admin rights needed on Windows, ignored elsewhere.
      fs.symlinkSync(path.join(source, name), dest, 'junction');
      console.log(`linked: ${dest}`);
    }
  }
}

function ownLink(dest: string, source: string): boolean {
  if (!fs.lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink()) return false;
  return path.resolve(path.dirname(dest), fs.readlinkSync(dest)).startsWith(source + path.sep);
}

// A single string goes to the shell: on Windows, claude and codex can be .cmd files.
// The arguments come from mcp.json, which is ours.
function run(command: string, options: ExecSyncOptions = {}) {
  execSync(command, { stdio: 'inherit', ...options });
}

function succeeds(command: string): boolean {
  try {
    run(command, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

// shortcut: an already registered server is not updated, and headers/env variables are
// not passed to Codex; extend this when a server needs them.
function mcp() {
  const { mcpServers }: { mcpServers: Record<string, Server> } = JSON.parse(fs.readFileSync(path.join(root, 'mcp.json'), 'utf8'));
  const agents = ['claude', 'codex'].filter((agent) => succeeds(`${agent} --version`));
  if (!agents.length) console.warn('neither claude nor codex found: MCP not configured');
  for (const [name, server] of Object.entries(mcpServers)) {
    for (const agent of agents) {
      if (succeeds(`${agent} mcp get ${name}`)) continue;
      // A failure (abandoned OAuth login, for instance) does not stop the next ones.
      try {
        if (agent === 'claude') {
          const config = windows && server.command === 'npx'
            ? { ...server, command: 'cmd', args: ['/c', 'npx', ...(server.args ?? [])] }
            : server;
          run(`claude mcp add-json --scope user ${name} -`, {
            input: JSON.stringify(config),
            stdio: ['pipe', 'inherit', 'inherit'],
          });
        } else {
          run(`codex mcp add ${name} ${server.url ? `--url ${server.url}` : `-- ${[server.command, ...(server.args ?? [])].join(' ')}`}`);
        }
      } catch {
        console.warn(`failed: ${name} (${agent})`);
        process.exitCode = 1;
      }
    }
  }
}

const steps = { tools, skills, mcp };
const wanted = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(steps);
const unknown = wanted.filter((step) => !Object.hasOwn(steps, step));
if (unknown.length) {
  console.error(`unknown step: ${unknown.join(', ')} (available: ${Object.keys(steps).join(', ')})`);
  process.exit(1);
}
for (const step of wanted) steps[step as keyof typeof steps]();
