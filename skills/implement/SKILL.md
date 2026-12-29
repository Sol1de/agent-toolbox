---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement the work described by the user in the spec or tickets.

If the user passes a ticket reference, fetch it (and its spec, if any) from the issue tracker and state its title before starting. If the reference is ambiguous, ask.

Use the `tdd` skill where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once done, review the uncommitted changes with two skills: `code-review` (the fixed point is `HEAD`, and the spec is the one you worked from), then `ponytail-review`. Fix what they raise; where the two contradict each other, `code-review` wins. Then run the full test suite again.

Then use the `sync-docs` skill. Leave everything uncommitted.
