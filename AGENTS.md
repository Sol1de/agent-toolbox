# AGENTS.md

This file provides guidance to AI coding agents working in this repository.

`agent-toolbox` is a personal set of skills, CLI tools and MCP servers for any coding agent, installed machine-wide on Linux, macOS and Windows. `README.md` has the layout, the planned skills and the import procedure.

**Everything in this repository is written in English**, whatever language the conversation is in.

**Stay agent-neutral**: skills and docs must not depend on one agent's features. The installer currently wires up only Claude Code and Codex; that is its present coverage, not the scope of the project.

## Commands

```sh
make                           # list the commands
make install                   # or one step: make tools | skills | mcp
make check                     # the only check: skills, mcp.json, upstream.tsv
make upstream-diff SKILL=name  # upstream changes since import, read-only (no SKILL: all)
```

There is no build step, test suite or linter.

`install.sh` changes the user's real machine: global mise config, `~/.claude/skills`, `~/.agents/skills`, and the Claude and Codex MCP config. To try the skills step safely, use a throwaway home (not on Windows, which ignores `HOME`):

```sh
HOME=$(mktemp -d) node scripts/common.ts skills
```

## Architecture

`install.sh` detects the system, sources `scripts/os/<system>.sh` (only installs mise and a C compiler), then runs `scripts/common.ts`, which holds all the shared logic. OS-specific code belongs in `scripts/os/`, everything else in `common.ts`.

The three install steps each have one source:

| Step | Source | Effect |
|---|---|---|
| `tools` | `tools.toml` | copied to `~/.config/mise/conf.d/`, so run the step again after editing |
| `skills` | `skills/*/` | each folder linked (junction on Windows) into both agents' skill folders, never overwriting what exists |
| `mcp` | `mcp.json` | registered with `claude` and `codex`; already registered names are left unchanged |

`mcp.json` is deliberately not named `.mcp.json`, which Claude Code would load as this project's own config. It holds no tokens.

## Skills

- Flat: `skills/<name>/SKILL.md`, with frontmatter `name` equal to the folder name and a `description`. Categories live only in the README table.
- Imported skills are vendored and then edited freely. Each needs its `LICENSE` file and a tab-separated line in `skills/upstream.tsv`, so upstream changes can be compared and merged by hand.
- A skill's own scripts stay inside its folder and must run on all three systems.

## Constraints on code

- Scripts are TypeScript run directly by Node 24: no compile step and no dependencies. Use only erasable syntax (no `enum` or `namespace`) and `.ts` extensions in imports.
- Windows runs `install.sh` under Git Bash, not WSL. `.gitattributes` keeps text files in LF (`.cmd` in CRLF).
