# agent-toolbox

Mes skills, outils CLI et serveurs MCP pour Claude Code et Codex, sur Linux, macOS et Windows.

## Installation

```sh
./install.sh               # tout
./install.sh skills        # ou seulement : tools, skills, mcp
```

Sous Windows, lancer dans **Git Bash** (pas WSL, qui installerait tout dans Linux).
Claude Code et Codex doivent être installés pour l'étape `mcp`.

Un skill déjà présent sous le même nom n'est pas écrasé : supprimer l'ancienne copie puis relancer.

## Arborescence

| Chemin | Contenu |
|---|---|
| `skills/<nom>/SKILL.md` | un skill par dossier, à plat (créés ou importés) |
| `skills/upstream.tsv` | origine des skills importés |
| `tools.toml` | outils CLI (mise) |
| `mcp.json` | serveurs MCP, sans tokens |
| `scripts/` | installation, vérification, suivi des sources |

## Flow

Prévu, à cocher au fil des créations et imports.

| Étape | Skills |
|---|---|
| Cadrage | grill-me, grill-with-docs, grilling, to-spec, to-tickets, to-questionnaire, wayfinder, research, prototype, triage |
| Conception | codebase-design, domain-modeling, improve-codebase-architecture, map-codebase |
| Code | implement, implement-spec, tdd, diagnosing-bugs, lib-docs, ponytail, modern-web-guidance |
| Qualité | code-review (à renommer), ponytail-audit, security-audit |
| Livraison | commit-split, resolve-conflicts, pr, pr-followup, fix-ci, address-review, release-notes, sync-docs |
| Design | impeccable, logo-design, visual-explainer |
| Méta | handoff, retro, teach, wait-what, writing-for-agents, wizard, ask-matt, setup-matt-pocock-skills, unslop, caveman |

## Importer un skill

1. Copier son dossier dans `skills/<nom>/`, avec sa `LICENSE`.
2. Ajouter une ligne dans `skills/upstream.tsv` (champs séparés par des tabulations) :
   `nom  url-du-dépôt  chemin-dans-le-dépôt  commit`
3. `node scripts/check.ts`

`node scripts/upstream-diff.ts [nom]` montre ce qui a changé à la source depuis l'import.
