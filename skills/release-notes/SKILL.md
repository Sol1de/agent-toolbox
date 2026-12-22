---
name: release-notes
description: Write a changelog, release notes or a progress update from what was actually shipped.
disable-model-invocation: true
---

Write one document, in English, in the conversation, ready to paste. Publish nothing and change no file.

## Choose the document

| Document | Reader | Content |
|---|---|---|
| **Changelog** | developers | [Keep a Changelog](https://keepachangelog.com) sections (Added, Changed, Deprecated, Removed, Fixed, Security), one line per change, with its PR |
| **Release notes** | users | what they can now do or no longer suffer from, most useful first, in the product's words; internal work is left out |
| **Progress update** | team and management | a two-sentence summary, then Shipped, In progress, Blocked, by topic rather than by commit |

Take it from the request; ask if it fits none or several.

## Set the range

Use the range the user gave. Otherwise start from the latest tag, GitHub release or `CHANGELOG.md` entry; for a progress update, from seven days ago. State the range at the top of your reply, outside the document.

**Shipped** means present on the branch that goes to production, which is not always the default one: check the deploy workflow. What is merged elsewhere (`develop`, `preprod`) is in progress.

## Collect

1. **Commits**: `git fetch`, then `git log <start>..origin/<production-branch>`. This list is the evidence; everything below explains it. If the repo has a `cliff.toml`, `git cliff --unreleased` gives a first sort.
2. **Pull requests**: `gh api repos/{owner}/{repo}/commits/<sha>/pulls` finds the PR behind a commit, including when it arrived through a release PR.
3. **Tickets** cited in commits, branches and PRs, read in the project's issue tracker. They give the reason and the user's words. A ticket marked done with no shipped commit is not shipped.

For a progress update, add the open PRs and the tickets in progress. Something is blocked only if a ticket or a PR says so.

Drop what was reverted within the range. Done when every commit is either in the document or deliberately left out as noise or internal work.

## Write

- Merge the commits that make up one change into one line.
- Describe the effect, not the implementation: "Invoices over 1,000 lines no longer time out", not "Add pagination to InvoiceRepository".
- Put breaking changes first, with what the reader must do.
- Announce a security fix without the details that would let someone exploit it.
- Write only what the sources support.

After the document, list what you could not settle: a commit whose purpose is unclear, a source you could not reach.
