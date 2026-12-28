---
name: security-check
description: Security audit of a whole codebase, with scanners and a hunt for the flaws they miss. Use when the user asks for a security audit, or to find vulnerabilities, exposed secrets or vulnerable dependencies in a repo.
---

Scanners recognise dangerous code; the **hunt** finds the control that is missing. Leave the repo unchanged: the user picks what to fix from the report.

## Map

List every **entry point**: any place where someone less trusted than the code can send it data or set it off. That covers routes, webhooks and uploads, but also open ports, roles others may assume, pull requests that trigger CI, files and links the user opens, config read from the current folder, and any text an LLM reads. For each, note who can reach it and the check that stops the others. Add the assets: credentials, personal data, money, admin rights.

Done when every file that registers an entry point is covered. This list is the checklist for the hunt.

## Scan

| Command, from the root | Finds | Reading the result |
|---|---|---|
| `semgrep scan --config p/default --metrics=off .` | dangerous code | exits 0 even with findings |
| `betterleaks fs . --redact` | secrets in files | a hit in a gitignored file is not a leak; one under `.git/` belongs to the next row |
| `betterleaks git . --redact` | secrets in history | an `incomplete scan` also exits 1 |
| `osv-scanner scan source -r .` | vulnerable dependencies | exits 128 when it finds no package, often for lack of a lockfile |
| `trivy config --disable-telemetry -f json -o <temp file> .`, if the repo has Terraform, Kubernetes, Helm, CloudFormation or Docker files | infrastructure settings | exits 0 even with findings; mostly good practices, so group by `ID` and judge each rule, whatever its severity |

For the others, exit code 1 means findings. For a manifest without a lockfile, generate one in a temporary copy (`npm install --package-lock-only --ignore-scripts`, `uv pip compile`) and scan that.

Done when each command has a result, or is noted as missing or failed.

## Hunt

Take the entry points, most exposed first, in three ways:

- **Trace** each outside value to its final use, through helpers and storage.
- **Outlier**: state the rule the repo itself follows ("invoice routes filter by owner"), then search for the code that breaks it.
- **Twins**: search the whole repo for each flaw you prove (`rg`, `ast-grep`).

| Pattern | Look at | Flaw when |
|---|---|---|
| Missing guard | routes, ports, buckets, roles, IPC | reachable by someone it was not meant for, or without the check its siblings have |
| Missing owner check | objects loaded by a received id | not limited to the caller's user or tenant |
| Trusted sender | price, role, status, identity in the input | used without computing or checking it |
| Dangerous sink | SQL, shell, path, HTML, deserializer, outbound URL | an outside value reaches it, even after storage |
| Bypassable check | prefix, regex, denylist, length test | an input passes it, then means something else at the sink |
| Unsafe memory | lengths, counts and indexes read from the input, in native code | not checked against the real size, or wraps |
| Fail open | `catch`, defaults, missing config, unset field | an error or a `null` grants access |
| Unproven origin | signatures, checksums, tokens, updates, third-party actions | not verified, or the proof comes from the same place as the data |
| Gullible automation | CI triggers, webhooks, LLM tools | untrusted text starts a privileged action |
| Excess rights | tokens, roles, service accounts, containers | more than the task needs, so one foothold spreads |
| No limit | login, one-time codes, costly calls | attempts are unlimited |
| Race | balance, coupon, one-time token, file path | the state can change between check and use |
| Surviving access | sessions, tokens, reset links | guessable, or valid after logout, password change or use |
| Leak | logs, errors, responses, image layers, file modes | it carries a secret or personal data |

Done when every entry point is checked against the patterns that apply, or listed as not read.

## Prove

Try to refute every candidate, from scanners and hunt alike: look for the middleware, framework default, constraint or caller that stops the attack. When it is cheap, run the attack on a temporary copy with dummy data; deployed systems and found secrets stay untouched.

- **Confirmed**: you can name the attacker, what they send, the path in `file:line` steps, and the damage. A check absent from the repo is missing; a secret in the history is leaked. State the condition when the attack depends on a version, a platform default or a first foothold.
- **To verify**: the repo mentions a protection it does not contain (proxy, gateway, production config). Name the fact to check.
- **Dropped**: the rest, with the reason in one line.

A vulnerable dependency is confirmed when the code reaches the vulnerable function. Otherwise, recommend the upgrade in one line.

## Report

Confirmed first, ranked by likelihood × damage, one finding per fix, with its twins inside:

> **1. High: any user can delete any invoice** (`api/invoices.py:42`)
> - **Attack**: a logged-in customer sends `DELETE /invoices/<id>` with someone else's id; the query never checks the owner.
> - **Fix**: `filter_by(id=id, owner_id=current_user.id)`, as `show()` does.

Show a secret by type and location, never its value. Its fix is to revoke it first, then clean the history.

End with what is to verify, what was dropped, the scanners that did not run, and the entry points not read.
