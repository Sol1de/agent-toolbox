---
name: commit-split
description: Split the uncommitted changes into coherent commits. Use when asked to commit, or about to, while the working tree mixes several concerns.
---

Turn the working tree into a series of **atomic** commits: one reason to change each, and each one leaves the project working. Commit without asking; do not push.

## Snapshot

Record the exact state to arrive at, untracked files included, without touching the real index:

```sh
index="$(git rev-parse --absolute-git-dir)/index"
cp "$index" "$index.snapshot" && export GIT_INDEX_FILE="$index.snapshot"
git add -A && git write-tree     # note this hash: <snapshot>
rm "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
```

If anything goes wrong, `git restore --source=<snapshot> --worktree -- .` brings the files back.

## Group

Read the whole diff and every untracked file, then assign each **hunk** to a commit:

- A behaviour goes with its tests, its types and its docs.
- Refactoring, formatting and dependency bumps are separate from behaviour.
- What others depend on goes first, so that each commit builds.
- What the user had already staged is a hint that it belongs together.

One commit is a valid answer when there is one concern. Leave out secrets, local config and debugging leftovers, and tell the user.

Done when every hunk belongs to exactly one commit or is deliberately left out.

## Commit

Unstage everything with `git reset -q`, then for each group:

- **Whole files**: `git add <paths>`.
- **Part of a file**: `git add -p` is interactive, so stage a patch instead. Save `git diff -U0 -- <file>`, keep only this group's hunks, and run `git apply --cached --unidiff-zero --recount <patch>`. Take a new diff for the next group, since line numbers move.

Check `git diff --cached`, then commit. The message is `type(scope): description`, in English, in the imperative, unless the repo documents another convention. Add a body only when the reason is not in the diff.

If a hook fails, fix what it reports in that same commit.

## Verify

`git diff --stat <snapshot> HEAD` shows only what you left out and what hooks reformatted. Anything else was lost or altered: repair it before you report.

Show the list of commits (`git log --oneline`), and what was left out.
