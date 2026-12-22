---
name: pr-followup
description: Drive an open pull request until it is ready to merge, looping over conflicts, failing CI and review comments. Use right after opening a PR, or when asked to follow, babysit or finish one.
---

Drive one open PR to **ready**, unattended: push fixes and post replies without asking. Merging belongs to the user.

A PR is **ready** when, on its current head commit:

- no check is failing or pending;
- `mergeable` is `MERGEABLE`;
- every review comment is handled, as the `address-review` skill defines it.

A missing human approval does not hold back ready: it is what you hand over.

## Loop

Start each pass with a fresh snapshot, because every push invalidates the previous one:

```sh
gh pr view <pr> --json url,state,isDraft,mergeable,reviewDecision,reviewRequests,baseRefName,headRefName,headRefOid
gh pr checks <pr> --json name,bucket,link
```

`mergeable: UNKNOWN` means GitHub is still computing: ask again. Right after a push, an empty check list means the checks have not registered yet, unless the repo has no CI.

Then do the first of these that applies, and start a new pass:

1. **The PR is merged or closed**: stop and report.
2. **It conflicts with its base**: fetch, rebase the branch onto `origin/<base>` with the `resolve-conflicts` skill, then `git push --force-with-lease`. This comes first because GitHub skips `pull_request` workflows on a conflicting PR. It is the only case that rewrites history; every other fix is a new commit.
3. **A check failed**: use the `fix-ci` skill, without waiting for the other checks.
4. **A review comment is unhandled**: use the `address-review` skill.
5. **A check is pending, or a bot is still in `reviewRequests`**: wait. Use your harness's own PR watcher if it has one, otherwise `gh pr checks <pr> --watch --fail-fast`. Bots often comment on each push, so the next pass reads the comments again.
6. **Nothing left**: the PR is ready. Report.

If a push is rejected, someone else pushed: fetch, integrate their commits, and start a new pass.

## Stop before ready

Stop and report when only the user can unblock the PR:

- the same check still fails after three fixes;
- a conflict or a review comment needs a decision from them;
- a check needs a secret, a permission or a quota.

Finish everything else in the loop first, so that they come back to one list of questions.

## Report

- The PR's URL, and **ready** or **blocked on** what.
- What you pushed, one line per commit.
- The threads you contested, which stay open for the reviewer.
- What remains for a human: approval, leaving draft, the merge.
