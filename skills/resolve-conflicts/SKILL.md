---
name: resolve-conflicts
description: Resolve merge, rebase or cherry-pick conflicts without losing work from either side. Use when git reports conflicts, or when a branch must be merged with or rebased onto one that conflicts.
---

Every conflict has two **intents**. The resolution keeps both; you are done when you can show it.

## Back up

Create `backup/<branch>-<YYYYMMDD-HHMM>` before anything else. If you start the operation, start it from a clean tree and point the backup at `HEAD`. If it is already under way, point it at the tip from before: `HEAD` in a merge, `ORIG_HEAD` in a rebase.

When someone has already resolved part of it, save that work too. `git stash` refuses to run mid-conflict, so write it to a tree and note the hash:

```sh
index="$(git rev-parse --absolute-git-dir)/index"
cp "$index" "$index.snapshot" && export GIT_INDEX_FILE="$index.snapshot"
git add -A && git write-tree
rm "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
```

## Resolve

List the conflicts with `git diff --name-only --diff-filter=U`. Then add the files git reported as `using previous resolution`: with `rerere.autoupdate`, git replays an old resolution and stages it, so the file leaves the list without anyone having looked at it. Review those like the others.

For each file:

1. **Generated files** (lockfiles, build output, snapshots): take the base's version and regenerate with the project's own command.
2. **Structural conflicts**: try `mergiraf solve --keep-backup=false <file>`, which merges by syntax, and read its result. Without that flag it leaves `.orig` files that `git add` picks up.
3. **The rest**: see the common ancestor with `git checkout --conflict=zdiff3 -- <file>` (it discards what was already resolved in that file). Find each side's intent in `git log --merge --left-right -p -- <file>`, then in the PR or ticket behind those commits. Write the version that serves both.

In a rebase the sides are swapped: `ours` is the branch you rebase onto, `theirs` is your own commit.

When the two intents contradict each other, so that keeping one breaks the other, ask the user. Show both versions, what each was for, and the one you recommend. Resolve everything else first, so they get all the questions at once.

Continue with `GIT_EDITOR=true git rebase --continue` (or `git commit --no-edit` for a merge), and repeat for each commit that conflicts.

## Prove nothing was lost

- `git diff --check` finds no leftover marker.
- **Rebase**: `git range-diff <new-base> <backup> HEAD`. **Merge**: `git show --remerge-diff HEAD`. Account for every line dropped from either side: either it survives in another form, or you can say why it had to go.
- The repo's type check, build and tests pass. Files that merged without a conflict can still disagree: a function renamed on one side, called under its old name on the other.

If a check fails, compare with the backup to know whether the merge caused it.

## Report

Give the files resolved and how, any judgement call worth a second look, and the backup's name with the command that deletes it. Leave the backup in place, and leave the push to the user or to the skill that called you.
