---
name: lib-docs
description: Read a library's documentation for the version installed in the project. Use before writing code against a third-party API the repo does not already use the same way, when upgrading a library, or when an error suggests an API was renamed, removed or deprecated.
---

Your memory of a library mixes its versions. Write against the **installed** one.

## Pin the version

Take it from the lockfile or the installed package (`node_modules/<pkg>/package.json`, `composer show <pkg>`, `uv pip show <pkg>`, `cargo tree -p <pkg>`). The manifest only gives a range. For an upgrade, note both versions.

If the library is not installed yet, use the latest stable version compatible with the project, and say which.

## Read the docs

Use the context7 MCP server: `resolve-library-id` to find the library, then `query-docs` with that id, the installed version and one precise question. Ask about the library only: project code, names and secrets stay out of the query.

context7 answers with the closest version it has, so look at which one that is. Go to the installed package when the version differs, the answer is missing, or context7 is unavailable: its type definitions, README, changelog and source are exact by construction. Then the official docs for that version.

For an upgrade, also read the migration guide and the changelog between the two versions.

## Confirm

Check every function, option and import you are about to use against the installed package's types or source. When it disagrees with the docs, the package wins.

Done when each one has been seen in the installed version. Then write the code, and mention the version only if it changed what you wrote.
