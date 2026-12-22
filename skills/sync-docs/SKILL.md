---
name: sync-docs
description: Bring the repo's docs back in line with the code (README, docs folder, agent instructions, installation and troubleshooting). Use after changing a command, option, environment variable, dependency, path or behaviour that the docs describe, or when asked to update the docs.
---

Find what the change made **false** in the docs, and make it true. The scope is the files versioned in this repo.

## List the changed facts

Read the diff: the uncommitted changes plus the commits since the default branch, or the range the user gave. List each fact a reader could rely on that changed: command, flag, environment variable, port, version, path, public API, default value, error message, setup step. Note the old form and the new one.

No such fact means the docs still hold: say so and stop.

## Find the stale passages

Search every doc for the **old** form of each fact: `README*`, `docs/`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `.env.example`, comments in config files. Then read the installation and troubleshooting sections in full, because a missing step has no old form to search for.

Dated records keep their content: changelogs, ADRs, specs and meeting notes say what was true then.

Done when each fact has its list of passages, or a confirmed "documented nowhere".

## Edit

- Correct the passage where it stands, in the document's own language and tone.
- Remove what describes something that no longer exists.
- Document a new fact only where its siblings are already documented: a new variable goes into the existing table of variables.
- A failure met while setting up or running the project, and its fix, goes in the existing troubleshooting section: symptom, cause, fix.
- Creating a new document is the user's call: suggest it.

## Verify

- Run each documented command you touched when it is safe to; otherwise check it against its definition (`package.json`, `Makefile`, `--help`).
- Check links and anchors: `lychee --offline --include-fragments=full <files>`.
- Search for each old form again. Done when only dated records still contain it.

Leave the edits uncommitted, next to the code change they belong to. Report each file changed and why, and the commands you could not run.
