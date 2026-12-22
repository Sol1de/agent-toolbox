---
name: map-codebase
description: Query a map of the codebase, built and kept fresh by codegraph. Use to find what calls a symbol, what a change would break, which tests cover it, or how a flow crosses the code.
---

[codegraph](https://github.com/colbymchenry/codegraph) does the mapping: it indexes the code into a local graph. This skill keeps that index fresh and picks the right query.

## Freshen the index

Run `codegraph status` at the root of the repo:

- **Not initialized**: `codegraph init --yes --local-only`. The index lives in `.codegraph/`, and `--local-only` keeps it out of git.
- **Built by an older version**: `codegraph index`.
- **Otherwise**: `codegraph sync`. Run it again after you edit code, because a query on a stale index answers without a warning.

Each git worktree needs its own index. If `codegraph` is not installed, say so and search the code with your usual tools.

## Query

| Question | Command |
|---|---|
| How does this work, how does X reach Y? | `codegraph explore "<symbols or files>"` |
| Where is this symbol? | `codegraph query <text>` |
| Who calls it, what does it call? | `codegraph callers <symbol>`, `codegraph callees <symbol>` |
| What breaks if I change it? | `codegraph impact <symbol>` |
| Which types implement it? | `codegraph implementations <type>` |
| Which tests cover these files? | `codegraph affected <files>` |
| Are there circular imports? | `codegraph cycles` |

`explore` matches names, so give it symbols and files rather than a sentence; find them first with `query` if needed. It returns the current source of what it finds, which you can use without opening the files again.

The graph covers code the parser understands. Before you conclude that nothing uses a symbol, search for its name as text too: templates, config, strings and dynamic calls can escape it.

## Answer

Answer the question with `file:line` references. When the request was only to build or refresh the map, report the number of files indexed and any that `status` lists as skipped.
