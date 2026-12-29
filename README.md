# agent-toolbox

My skills, CLI tools and MCP servers for any coding agent, on Linux, macOS and Windows.

The installer currently wires up Claude Code and Codex. Skills are also linked in `~/.agents/skills`, a location shared by other agents.

## Installation

```sh
./install.sh               # everything
./install.sh skills        # or only: tools, skills, mcp
```

On Windows, run it in **Git Bash** (not WSL, which would install everything inside Linux).
Claude Code and Codex must be installed for the `mcp` step.

`make` is a shortcut for daily use (`make` alone lists the commands). On a fresh machine, use `./install.sh`: `make` may be missing, notably in Git Bash.

A skill that already exists under the same name is not overwritten: delete the old copy, then run again.

## Layout

| Path | Content |
|---|---|
| `skills/<name>/SKILL.md` | one skill per folder, flat (written or imported) |
| `skills/upstream.tsv` | origin of the imported skills |
| `tools.toml` | CLI tools (mise) |
| `mcp.json` | MCP servers, without tokens |
| `scripts/` | installation, checks, upstream tracking |

## Flow

The third-party skills are imported; the custom ones are pr-followup, fix-ci, address-review, lib-docs, release-notes, commit-split, resolve-conflicts, sync-docs, map-codebase and security-check. `pr-followup` runs fix-ci, address-review and resolve-conflicts, and pushes and replies on the PR without asking. `implement` leaves its changes uncommitted; `implement-spec` commits, opens a PR and drives it with `pr-followup`. Not sure where to start? `which-skill` points to the right one.

| Stage | Skills |
|---|---|
| Scoping | grill-me, grill-with-docs, grilling, to-spec, to-tickets, to-questionnaire, wayfinder, research, prototype, triage |
| Design of the code | codebase-design, domain-modeling, improve-codebase-architecture, map-codebase |
| Coding | implement, implement-spec, tdd, diagnosing-bugs, lib-docs, ponytail, modern-web-guidance |
| Quality | code-review, ponytail-audit, ponytail-review, thermo-nuclear-code-quality-review, security-check |
| Delivery | commit-split, resolve-conflicts, pr, pr-followup, fix-ci, address-review, release-notes, sync-docs |
| Visual design | impeccable, logo-design, visual-explainer |
| Meta | handoff, retro, teach, wait-what, writing-for-agents, wizard, which-skill, setup-matt-pocock-skills, unslop, caveman |

## Importing a skill

1. Copy its folder into `skills/<name>/`.
2. Add a line to `skills/upstream.tsv` (tab-separated fields):
   `name  repository-url  path-in-repository  commit`
3. `make check`

`make upstream-diff SKILL=name` shows what changed upstream since the import.
