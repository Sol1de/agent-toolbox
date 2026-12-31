# Issue tracker: Kaneo

Issues and specs for this repo are **tasks** in Kaneo, reached through the `kaneo` MCP server. If its tools are missing, stop and tell the user.

- **Workspace**: `<workspace name>` (`<workspace-id>`)
- **Project**: `<project name>` (`<project-id>`)
- **Ticket names**: `<KEY>-<number>`, also found in task URLs

## Tasks

- **Identity**: tools take a task's `id`. `get_task_by_ticket_id` turns a ticket name into one.
- **Closed** means the task sits in a column with `isFinal: true` (`list_project_columns`). Every other column is open.
- **Publish**: create the task in the first column, with `no-priority` unless told otherwise.
- **Fetch**: read the task, its comments and its relations, which are three separate calls.
- **Close**: comment the reason, then move the task to the final column. Do it yourself once the work is merged, since merging a PR leaves the task open.

## Relations

`create_task_relation` runs from source to target:

| `relationType` | Source | Target |
|---|---|---|
| `subtask` | parent | child |
| `blocks` | blocker | blocked task |

A task is **unblocked** when all its blockers are closed.

## Labels

A label exists once as a workspace **definition** (`taskId: null`), and once more as a **copy** on each task that carries it.

- **Find**: labels appear only in `list_tasks`, which cannot filter on them. Read every page and filter the results yourself.
- **Apply**: attach the definition, found by name in `list_workspace_labels`. Attaching a copy would strip it from the task that holds it. If the definition is missing, create it without a `taskId`.
- **Remove**: detach the copy, whose `id` is in that task's own `labels`.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## Wayfinding operations

Used by `/wayfinder`.

- **Map**: a task labelled `wayfinder:map`, holding the Notes / Decisions-so-far / Fog body.
- **Child ticket**: a subtask of the map, labelled `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`).
- **Frontier**: the map's children that are open, unassigned and unblocked; the lowest number wins. The map's relations list the children, and each child's own relations list its blockers.
- **Claim**: assign the task to the `whoami` user, the session's first write.
- **Resolve**: comment the answer, close the task, then add a context pointer (gist + link) under the map's `## Decisions so far`. An update replaces the whole description, so start from a fresh read of it.
