## Context

The source branch `master` at `97d687b` contains the UI, its example pages and a tracked `build/ui-bundle.zip`.
The upstream-oriented README describes Gulp while the separate Antora playbook renders documentation from `docs/`.
This is the first OpenSpec change in this checkout.

## Goals / Non-Goals

Make the nine reviewed skills available in a fresh clone and explain which checks to run for each kind of change.
Leave dependency upgrades, repairs to existing scripts, site publication and automated skill updates outside this change.

## Decisions

### Reuse the pilot revision

Use [the shared source](https://github.com/apache/causeway-agent-skills/commit/55d9a3a451f65ca50c9bae48f88ee7e0e3ee1c59) already adopted by the applications.
Set `tool` to that checkout's absolute `scripts/sync.sh` path and work from the Antora root.

```sh
revision=55d9a3a451f65ca50c9bae48f88ee7e0e3ee1c59
"$tool" --revision "$revision"
"$tool" --revision "$revision" --apply
"$tool" --revision "$revision"
```

Expect 17 managed files plus the lock, with no harness flag or links.
Inspect conflicts before applying and keep project instructions outside the inventory.
The source checkout is only needed for maintenance.

### Separate verification by scope

- For agent instructions and planning documents, check links, examples, formatting and OpenSpec validation without installing UI dependencies.
- For UI edits, consult `.nvmrc` (Node 10), `package.json`, the lockfile and `gulpfile.js`.
  Explain dependency setup, `gulp lint`, `gulp preview:build` and interactive `gulp preview`.
  Reserve `gulp bundle` for intentional packaging because it writes the tracked ZIP.
- For documentation, distinguish the Antora playbook from the Gulp preview.
  Explain that `preview.sh` clears `target/site`, invokes Antora with `site.yml` and starts `serve`.
  Check prerequisites including the bundle, supplemental files and PlantUML extension before attempting a local render.
  Inspect example-check diagnostics against `docs/examples.csv` because the final directory change in `docs/check_examples.sh` can mask an earlier failure.

### Verify isolation

Use empty trusted profiles in a disposable clone and inspect Codex `skills/list` and Pi `get_commands` for exactly nine local OpenSpec names and paths.
Compare hashes and Git modes with the lock and repeat the pinned application.
Check that only agent guidance, the shared distribution and OpenSpec files differ from the base.

## Risks / Trade-offs

The legacy UI toolchain may be unavailable or incompatible with the Node runtime used by the OpenSpec CLI.
Keep their setup separate and report unexecuted checks explicitly.
The adoption can be reverted independently without regenerating the bundle.
