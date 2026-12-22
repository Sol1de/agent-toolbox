---
name: fix-ci
description: Diagnose failing CI checks on a pull request or branch, fix the cause and push. Use when CI is red, a check or workflow fails, or another skill hands over failing checks.
---

Turn the red checks green by fixing their **cause**. Commit and push without asking.

Work on the PR's branch (`gh pr checkout <pr>`). If the working tree holds unrelated changes, use a separate `git worktree`.

## Collect

List the failures with `gh pr checks <pr> --json name,bucket,link,workflow` (buckets `fail` and `cancel`), or `gh run list --commit <sha>` for a branch without a PR.

- **GitHub Actions**: the run and job ids are in `link`. Read `gh run view <run-id> --log-failed`. While the run is still going, that command has no logs yet: read the job's with `gh api repos/{owner}/{repo}/actions/jobs/<job-id>/logs`.
- **Other services**: follow `link`, and read the comment their bot left on the PR.

Done when you can quote the first real error of every failing check. Later errors are often its consequences, so group the checks that share a cause.

## Classify each cause

| Cause | Evidence | Action |
|---|---|---|
| The branch | the base branch passes the same check | fix it |
| The base branch | its latest run fails the same way (`gh run list --branch <base> --workflow <name>`) | fix it in its own commit, so it can be cherry-picked, and say so |
| Flaky or infrastructure | network, runner or timeout error unrelated to the diff | `gh run rerun <run-id> --failed`, once; a second failure is a real one |
| Access | missing secret, permission or quota | report it: only the user can fix it |

## Reproduce and fix

Run the exact command from the workflow file, and see it fail the same way. If it cannot run locally, say so and work from the log. When the cause resists a first look, use the `diagnosing-bugs` skill.

Treat the check as right until you have shown otherwise: fix the code and keep the tests, rules, thresholds and pinned versions as they are. When the PR changes a behaviour on purpose, update the test that describes the old one and explain it in the commit message. Skipping, ignoring or loosening a check is the user's decision: ask.

## Push

Rerun the command until it passes, then make one new commit per cause, on top of the branch: `type(scope): description`, in English, unless the repo documents another convention. Push.

If `pr-followup` called you, return to it now. Otherwise wait for the checks on the new head commit and go back to step 1 for any that still fail. Done when all are green, or when the same check has failed after three fixes: then stop, and report what each attempt ruled out.
